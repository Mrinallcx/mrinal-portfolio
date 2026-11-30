const USERNAME = "Mrinallcx";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVELS = [
  "bg-[#e8f2ff]",
  "bg-[#b9d6ff]",
  "bg-[#6aabfe]",
  "bg-[#016DFD]",
  "bg-[#0147a8]",
];

type Contribution = {
  date: string;
  count: number;
  level: number;
};

function utcDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function formatDay(iso: string) {
  const date = utcDate(iso);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function toWeeks(days: Contribution[]) {
  const pad = days.length > 0 ? utcDate(days[0].date).getUTCDay() : 0;
  const cells: Array<Contribution | null> = [
    ...Array.from({ length: pad }, () => null),
    ...days,
  ];
  const weeks: Array<Array<Contribution | null>> = [];
  for (let index = 0; index < cells.length; index += 7) {
    const week = cells.slice(index, index + 7);
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}

function attr(tag: string, name: string) {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
}

async function loadContributions() {
  try {
    const response = await fetch(
      `https://github.com/users/${USERNAME}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "User-Agent": "Mozilla/5.0",
        },
        next: { revalidate: 60 * 60 * 6 },
      },
    );
    if (!response.ok) return null;
    const html = await response.text();
    const counts = new Map<string, number>();

    for (const match of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g)) {
      const id = attr(match[1], "for");
      const count = match[2].match(/(\d[\d,]*)\s+contribution/);
      counts.set(
        id,
        /No contributions/i.test(match[2]) || !count
          ? 0
          : Number(count[1].replaceAll(",", "")),
      );
    }

    const days: Contribution[] = [];
    for (const match of html.matchAll(/<td\b([^>]*)>/g)) {
      const date = attr(match[1], "data-date");
      const level = attr(match[1], "data-level");
      if (!date || level === "") continue;
      days.push({
        date,
        level: Number(level),
        count: counts.get(attr(match[1], "id")) ?? 0,
      });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));
    if (days.length === 0) return null;
    return {
      total: days.reduce((sum, day) => sum + day.count, 0),
      days,
    };
  } catch {
    return null;
  }
}

export default async function GitHubActivity() {
  const activity = await loadContributions();
  const weeks = activity ? toWeeks(activity.days) : [];
  let labeledMonth = -1;
  const monthLabels = weeks.map((week) => {
    const firstOfMonth = week.find((day) => {
      return day !== null && utcDate(day.date).getUTCDate() === 1;
    });
    if (!firstOfMonth) return "";
    const month = utcDate(firstOfMonth.date).getUTCMonth();
    if (month === labeledMonth) return "";
    labeledMonth = month;
    return MONTHS[month];
  });

  return (
    <section className="mx-auto flex w-full max-w-[600px] flex-col gap-4 px-3 py-12 md:px-0">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
          GitHub
        </h2>
        {activity ? (
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            {activity.total.toLocaleString("en-US")} in the last year
          </p>
        ) : null}
      </div>

      {activity ? (
        <div>
          <div
            className="mb-1 grid w-full grid-flow-col gap-[2px]"
            style={{ gridAutoColumns: "minmax(0, 1fr)" }}
          >
            {monthLabels.map((label, index) => (
              <span
                key={weeks[index][0]?.date ?? `month-${index}`}
                className="overflow-visible whitespace-nowrap font-sans text-[10px] leading-none text-muted"
              >
                {label}
              </span>
            ))}
          </div>
          <div
            className="grid w-full grid-flow-col grid-rows-7 gap-[2px]"
            style={{ gridAutoColumns: "minmax(0, 1fr)" }}
            aria-label={`${activity.total} GitHub contributions in the last year`}
          >
            {weeks.flat().map((day, index) =>
              day ? (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDay(day.date)}`}
                  className={`aspect-square w-full rounded-[2px] ${LEVELS[Math.min(day.level, 4)]}`}
                />
              ) : (
                <span key={`empty-${index}`} className="aspect-square w-full" />
              ),
            )}
          </div>
          <div className="mt-3 flex items-center justify-end gap-1 font-sans text-[12px] leading-none text-muted">
            <span>Less</span>
            {LEVELS.map((level) => (
              <span
                key={level}
                className={`h-[11px] w-[11px] rounded-[2px] ${level}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
