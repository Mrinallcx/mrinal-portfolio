/** Hobby / travel data — inactive while hobby routes are disabled. */
export const TRIPS = [
  "Kedarnath",
  "Tungnath",
  "Auli",
  "Rishikesh",
  "Jaisalmer",
] as const;

export type TripId = (typeof TRIPS)[number];

export type TravelPhoto = {
  src: string;
  trip: TripId;
  caption: string;
  ratio: number;
};

export const TRAVEL_PHOTOS: TravelPhoto[] = [
  {
    src: "",
    trip: "Kedarnath",
    caption: "The temple at first light, after the climb.",
    ratio: 1.3,
  },
  {
    src: "",
    trip: "Tungnath",
    caption: "Chandrashila summit — clouds below, not above.",
    ratio: 0.75,
  },
  { src: "", trip: "Auli", caption: "Snow, finally.", ratio: 1.4 },
  {
    src: "",
    trip: "Kedarnath",
    caption: "Mandakini valley on the way up.",
    ratio: 0.8,
  },
  {
    src: "",
    trip: "Rishikesh",
    caption: "Evening aarti on the ghats.",
    ratio: 1.2,
  },
  { src: "", trip: "Tungnath", caption: "Chopta meadows.", ratio: 1.1 },
  {
    src: "",
    trip: "Kedarnath",
    caption: "Chai stop, somewhere around 3,000 m.",
    ratio: 1.0,
  },
  { src: "", trip: "Auli", caption: "Ropeway views.", ratio: 0.8 },
  {
    src: "",
    trip: "Rishikesh",
    caption: "Ram Jhula in the morning.",
    ratio: 1.3,
  },
  {
    src: "/hobby/jaisalmer/1.webp",
    trip: "Jaisalmer",
    caption: "Golden city — first light on the fort.",
    ratio: 1.0,
  },
  {
    src: "/hobby/jaisalmer/2.webp",
    trip: "Jaisalmer",
    caption: "Sam dunes at sunset. Sand in everything.",
    ratio: 1.1,
  },
  {
    src: "/hobby/jaisalmer/3.webp",
    trip: "Jaisalmer",
    caption: "The golden fort, golden hour.",
    ratio: 0.85,
  },
  {
    src: "/hobby/jaisalmer/4.webp",
    trip: "Jaisalmer",
    caption: "Patwon ki Haveli.",
    ratio: 1.2,
  },
  {
    src: "/hobby/jaisalmer/5.webp",
    trip: "Jaisalmer",
    caption: "Old city lanes in sandstone.",
    ratio: 1.0,
  },
  {
    src: "/hobby/jaisalmer/6.webp",
    trip: "Jaisalmer",
    caption: "Desert camp — night on the dunes.",
    ratio: 1.15,
  },
  {
    src: "/hobby/jaisalmer/7.webp",
    trip: "Jaisalmer",
    caption: "Camel trail, Thar desert.",
    ratio: 1.0,
  },
  {
    src: "/hobby/jaisalmer/8.webp",
    trip: "Jaisalmer",
    caption: "Sun going down over the sand.",
    ratio: 0.9,
  },
  {
    src: "/hobby/jaisalmer/9.webp",
    trip: "Jaisalmer",
    caption: "Jaisalmer Fort — up close.",
    ratio: 1.05,
  },
];

/** Cover image for the Jaisalmer side-quest card on /hobby */
export const JAISALMER_SIDE_QUEST_COVER = "/hobby/jaisalmer/3.webp";

export const TRIP_PLACEHOLDER_COLORS: Record<
  TripId,
  [string, string, string]
> = {
  Kedarnath: ["#5B7FA6", "#7C98B8", "#3E5E82"],
  Tungnath: ["#5F8A6B", "#7FA58A", "#466C52"],
  Auli: ["#9FB7CC", "#8FA9C0", "#7E9BB4"],
  Rishikesh: ["#4E8C8A", "#6FA7A3", "#3C6E6C"],
  Jaisalmer: ["#C98B4E", "#DDA66B", "#A86E37"],
};

export type DistrictTile = {
  num: string;
  name: string;
  gridColumn: number;
  gridRow: number;
  variant?: "fav" | "next";
  /** Gallery filter when set; omitted = all trips */
  trip?: TripId;
};

export const UTTARAKHAND_DISTRICTS: DistrictTile[] = [
  { num: "01", name: "Uttarkashi", gridColumn: 2, gridRow: 1 },
  { num: "02 · FAV", name: "Chamoli", gridColumn: 3, gridRow: 1, variant: "fav", trip: "Auli" },
  { num: "03", name: "Dehradun", gridColumn: 1, gridRow: 2 },
  { num: "04", name: "Tehri Garhwal", gridColumn: 2, gridRow: 2 },
  {
    num: "05 · FAV",
    name: "Rudraprayag",
    gridColumn: 3,
    gridRow: 2,
    variant: "fav",
    trip: "Kedarnath",
  },
  { num: "06", name: "Bageshwar", gridColumn: 4, gridRow: 2 },
  { num: "07", name: "Pithoragarh", gridColumn: 5, gridRow: 2 },
  { num: "08", name: "Haridwar", gridColumn: 1, gridRow: 3 },
  {
    num: "09",
    name: "Pauri Garhwal",
    gridColumn: 2,
    gridRow: 3,
    trip: "Rishikesh",
  },
  { num: "10", name: "Almora", gridColumn: 3, gridRow: 3 },
  {
    num: "11 · NEXT",
    name: "Champawat",
    gridColumn: 4,
    gridRow: 3,
    variant: "next",
  },
  { num: "12", name: "Nainital", gridColumn: 3, gridRow: 4 },
  { num: "13", name: "Udham Singh Nagar", gridColumn: 4, gridRow: 4 },
];

export const TRAVEL_CHIP_LINKS: { label: string; trip?: TripId }[] = [
  { label: "Kedarnath", trip: "Kedarnath" },
  { label: "Tungnath", trip: "Tungnath" },
  { label: "Valley of Flowers" },
  { label: "Auli", trip: "Auli" },
  { label: "Rishikesh", trip: "Rishikesh" },
  { label: "Munsiyari" },
];

export function galleryHref(trip?: TripId) {
  return trip ? `/hobby/gallery?trip=${encodeURIComponent(trip)}` : "/hobby/gallery";
}

export function visitedDistrictCount(districts: DistrictTile[]) {
  return districts.filter((d) => d.variant !== "next").length;
}