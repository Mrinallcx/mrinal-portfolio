import Link from "next/link";
import { CaseStudyFigure } from "@/components/case-study/CaseStudyFigure";
import {
  CaseStudyBody,
  CaseStudyH2,
  CaseStudyH3,
  CaseStudyHr,
  CaseStudyLead,
  CaseStudyList,
  CaseStudySection,
  CaseStudyTable,
  CaseStudyTldrCard,
} from "@/components/case-study/CaseStudyTypography";

const MERCHANT_IMAGE_BASE = "/case-studies/payagent-merchant";

const TLDR = [
  {
    label: "Role",
    value:
      "Product designer and builder: API design, dashboard, docs and error messages",
  },
  { label: "Team", value: "Me and our CEO" },
  {
    label: "Users",
    value:
      "Developers building agents (most users), 50 to 100 businesses, and the agents themselves",
  },
  {
    label: "Platform",
    value: "Merchant API, agent dashboard, WDK npm package, ChatGPT connection",
  },
  {
    label: "Setup time",
    value: "10 to 15 minutes for a solo developer to get an agent paying",
  },
  {
    label: "Impact",
    value:
      "100+ business agents; $3.5M in agent payments; 5,000 to 7,000 over-limit payments stopped before money moved",
  },
];

export const PAYAGENT_MERCHANT_TOC = [
  { id: "why-different", label: "Why this is a different product" },
  {
    id: "three-users",
    label: "Three users, and one of them isn't human",
  },
  { id: "key-decisions", label: "Key decisions" },
  { id: "developer-journey", label: "The developer journey" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
] as const;

export function PayAgentMerchantCaseStudyBody() {
  return (
    <>
      <header className="mb-10 flex flex-col gap-4">
        <p className="font-sans text-[14px] text-muted">8 min read</p>
        <h1 className="font-serif text-[36px] font-normal leading-[120%] text-[#016DFD] md:text-[40px]">
          PayAgent Merchant &amp; AI Agent API: Designing Payments Where the
          Payer Is Software
        </h1>
        <CaseStudyLead>
          AI agents have moved $3.5M across 126,000+ transactions on payment
          rails I designed, and every payment ran inside rules its owner set.
        </CaseStudyLead>
      </header>

      <CaseStudyTldrCard rows={TLDR} />

      <CaseStudyBody>
        <em>
          This is a deep dive into one part of{" "}
          <a
            href="https://payagent.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#016DFD] not-italic no-underline hover:underline"
          >
            PayAgent
          </a>
          . The{" "}
          <Link
            href="/works/payagent"
            className="text-[#016DFD] not-italic no-underline hover:underline"
          >
            main PayAgent case study
          </Link>{" "}
          covers payments between people.
        </em>
      </CaseStudyBody>

      <CaseStudySection>
        <CaseStudyH2 id="why-different">
          Why this is a different product
        </CaseStudyH2>
        <CaseStudyLead>
          Payments were built for people. AI agents now need to pay too, and
          nothing was built for them.
        </CaseStudyLead>
        <CaseStudyBody>
          Agents call paid APIs, pay other agents and buy things for their owners.
          But an agent can&apos;t use your bank card inside a chat assistant, and
          no business will hand an agent a wallet with no limits.
        </CaseStudyBody>
        <CaseStudyBody>
          That makes this a different market from PayAgent&apos;s payment links:
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>A different buyer:</strong> developers and businesses building
            agents, not members of a crypto community.
          </li>
          <li>
            <strong>A different payer:</strong> software that pays thousands of
            times, often in tiny amounts, with no person watching each payment.
          </li>
          <li>
            <strong>A different risk:</strong> a mistake isn&apos;t one wrong
            transfer. A badly set-up agent could repeat it a thousand times in a
            minute.
          </li>
        </CaseStudyList>
        <CaseStudyBody>
          The design question changed from &quot;how do we stop a person making a
          mistake?&quot; to{" "}
          <strong>
            &quot;how do we let software spend money that a person can still
            trust?&quot;
          </strong>
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="three-users">
          Three users, and one of them isn&apos;t human
        </CaseStudyH2>
        <CaseStudyLead>
          Every decision had to work for three users at once: the owner, the
          developer and the agent.
        </CaseStudyLead>
        <CaseStudyTable
          headers={["User", "What they need", "What I designed"]}
          rows={[
            [
              "Owner (a business or person)",
              "Let agents spend without losing control",
              "A mandate for each agent, payments blocked until one is set, an approval queue and an audit trail",
            ],
            [
              "Developer",
              "Get an agent paying fast, and know exactly why something failed",
              "A 6-step recommended flow, the WDK package, a preflight check, clear error codes, webhooks and docs",
            ],
            [
              "Agent (software)",
              "Rules it can read: a clear yes, no or wait",
              "Three answers to every payment: allowed, denied or approval required",
            ],
          ]}
        />
        <CaseStudyBody>
          <strong>The agent is a real user.</strong>
          {" "}
          It can&apos;t read a tooltip or ask support. Every answer the API gives
          has to be as clear to software as a good screen is to a person.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="key-decisions">Key decisions</CaseStudyH2>

        <CaseStudyH3>1. Fail closed: no policy, no payments</CaseStudyH3>
        <CaseStudyBody>
          A new agent can&apos;t create a link or pay until its owner activates a
          spending policy.
        </CaseStudyBody>
        <CaseStudyBody>
          <em>
            Tradeoff: one more setup step before the first payment. I kept it
            because an agent that can spend by default is one no business would
            connect.
          </em>
        </CaseStudyBody>
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="01-agent-policy.png"
          alt="Agent policy screen with spend limits, networks, tokens, permissions and a human approval toggle"
          caption="The mandate, on one screen: spend limits in USD, allowed networks and tokens, what the agent may do, and an optional approval threshold."
        />

        <CaseStudyH3>2. Three answers, not yes or no</CaseStudyH3>
        <CaseStudyBody>
          Every payment is allowed, denied or sent for approval. Hard limits deny.
          An optional threshold pauses larger payments for the owner.
        </CaseStudyBody>
        <CaseStudyBody>
          <em>
            Why: &quot;approve everything&quot; makes agents useless, because they
            pay tiny amounts all the time. &quot;Approve nothing&quot; makes them
            unsafe. The middle answer lets small payments flow and big ones wait.
          </em>
        </CaseStudyBody>

        <CaseStudyH3>3. Approving doesn&apos;t move money</CaseStudyH3>
        <CaseStudyBody>
          When an owner approves, the payment is unlocked, but the agent still
          signs and sends it from its own wallet. PayAgent never holds private
          keys.
        </CaseStudyBody>
        <CaseStudyBody>
          <em>
            Tradeoff: the agent has to retry after approval. In return, there is
            no central wallet to hack, and the owner keeps the keys.
          </em>
        </CaseStudyBody>
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="02-webhooks.png"
          alt="Webhooks setup with events for payment links, agent payments and compliance approvals"
          caption="Webhooks tell the agent when an approval is resolved, so it can retry without constantly checking."
        />

        <CaseStudyH3>4. Error messages are product copy</CaseStudyH3>
        <CaseStudyBody>
          Every denial names the exact rule that stopped it: daily cap exceeded,
          network not allowed, no active policy. A preflight check catches
          problems before any money moves. I wrote the docs and every error
          message myself, then used AI to polish the grammar.
        </CaseStudyBody>
        <CaseStudyBody>
          <em>
            Why: for a developer, the error message is the interface. A clear one
            turns a support ticket into a quick fix the developer makes alone.
          </em>
        </CaseStudyBody>
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="03-compliance-error-codes.png"
          alt="API error codes such as NO_ACTIVE_POLICY, DAILY_CAP_EXCEEDED and APPROVAL_REQUIRED, each with a plain meaning"
          caption="Each code names one rule in plain words, so the developer knows exactly what to change."
        />

        <CaseStudyH3>5. Limits that protect the platform</CaseStudyH3>
        <CaseStudyBody>
          One API key per workspace and a maximum of 10 agents. Rotating the key
          cancels the old one immediately. A daily cap of $10,000 or more must be
          confirmed on purpose.
        </CaseStudyBody>
        <CaseStudyBody>
          <em>
            Why: these limits are for security and to prevent abuse, not for
            pricing. They keep a leaked key or a runaway script from doing much
            damage.
          </em>
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="developer-journey">The developer journey</CaseStudyH2>
        <CaseStudyLead>
          I designed the setup as one recommended path, so a developer never has
          to guess the next step.
        </CaseStudyLead>
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="04-diagram-developer-journey.png"
          alt="Diagram of the 6-step developer journey: install WDK, register agent, add its wallet, activate a policy, create links or pay, send and report"
          caption="Developer journey, 6 steps."
          variant="diagram"
        />
        <CaseStudyBody>
          Step 4 is the gate: the agent can&apos;t pay until its owner sets and
          activates a policy. Every other step is one API call or one package
          install.
        </CaseStudyBody>
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="05-api-reference.png"
          alt="API reference showing the 6-step recommended flow, authentication and the main endpoints"
          caption="The same path, written into the API reference: the recommended flow first, then one endpoint per step."
        />
        <CaseStudyFigure
          imageBase={MERCHANT_IMAGE_BASE}
          file="06-registered-agents.png"
          alt="Registered agents table with status and compliance columns, and the WDK install command"
          caption={`Registered agents show their compliance state next to their status. A new agent stays "Blocked" until step 4.`}
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="impact">Impact</CaseStudyH2>
        <CaseStudyLead>
          Developers get an agent paying in 10 to 15 minutes, and owners stay in
          control of every payment it makes.
        </CaseStudyLead>
        <CaseStudyTable
          headers={["Measure", "Result"]}
          rows={[
            ["Agent payment volume", "About $3.5M on-chain"],
            ["Agent transactions", "126,000+"],
            ["Business agents registered", "100+"],
            [
              "Businesses",
              "50 to 100, alongside a larger group of individual developers",
            ],
            [
              "Over-limit payments stopped",
              "About 5,000 to 7,000, each before any money moved",
            ],
            [
              "Time to a first agent payment",
              "10 to 15 minutes for a solo developer",
            ],
          ]}
        />
        <CaseStudyList>
          <li>
            <strong>Developers rarely get stuck.</strong>
            {" "}
            Most questions are &quot;what if&quot; questions about edge cases, not
            broken setups. The clear errors and preflight check do most of the
            support work.
          </li>
          <li>
            <strong>Businesses take longer, but not because of the product.</strong>
            {" "}
            Integration takes about the same time. The extra time goes on paperwork
            and conversations.
          </li>
          <li>
            <strong>Anyone can check the numbers</strong>
            {" "}
            on the{" "}
            <a
              href="https://www.payagent.co/leaderboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#016DFD] no-underline hover:underline"
            >
              public leaderboard
            </a>
            .
          </li>
        </CaseStudyList>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="reflection">Reflection</CaseStudyH2>
        <CaseStudyLead>
          Developer experience is user experience.
        </CaseStudyLead>
        <CaseStudyBody>
          For a developer, the docs, the error messages and the order of the
          setup steps <em>are</em> the interface. I designed them with the same care
          as any screen.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Designing trust for software is different.</strong>
          {" "}
          People trust what they can see and understand. Owners trust agents only
          through rules they set themselves and can check later. So the
          product&apos;s job is to make those rules easy to set, impossible to skip,
          and visible afterwards.
        </CaseStudyBody>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          What I&apos;d do differently
        </p>
        <CaseStudyList>
          <li>
            <strong>Measure the developer journey from the start.</strong>
            {" "}
            I know setup takes 10 to 15 minutes from watching developers, not from
            data. Tracking each step would show exactly where time goes.
          </li>
          <li>
            <strong>Collect developer feedback on purpose.</strong>
            {" "}
            Today it arrives through conversations. A short survey after the first
            payment would turn it into evidence.
          </li>
        </CaseStudyList>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          What&apos;s next
        </p>
        <CaseStudyBody>
          More networks, and agent payments in more places where agents already
          work.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudyHr />

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.payagent.co/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-[#016DFD] px-6 font-sans text-[16px] font-medium text-white shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28)] transition-opacity hover:opacity-90"
          >
            Read the developer docs
          </a>
          <Link
            href="/works/payagent"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
          >
            Read the main PayAgent case study
          </Link>
          <a
            href="https://calendar.app.google/yo656rcmToXAbMru6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
          >
            Book a call with me
          </a>
        </div>
      </div>
    </>
  );
}