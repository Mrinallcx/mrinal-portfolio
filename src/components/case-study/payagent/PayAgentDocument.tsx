import Link from "next/link";
import { PayAgentCaseStudyFooter } from "@/components/case-study/PayAgentCaseStudyFooter";
import {
  CaseStudyFigure,
  CaseStudyFigurePair,
} from "@/components/case-study/CaseStudyFigure";
import {
  CaseStudyBody,
  CaseStudyH2,
  CaseStudyHr,
  CaseStudyLead,
  CaseStudyList,
  CaseStudyOrderedList,
  CaseStudySection,
  CaseStudyTable,
  CaseStudyTldrCard,
} from "@/components/case-study/CaseStudyTypography";

const TLDR = [
  {
    label: "Role",
    value:
      "Product designer and full-stack builder (design, frontend, backend)",
  },
  {
    label: "Team",
    value: "Me and our CEO (product direction, brainstorming)",
  },
  {
    label: "Timeline",
    value: "V1 shipped January 2026 after 15 days; V6 live today",
  },
  {
    label: "Platform",
    value: "Web app, merchant API, AI agent API, chat assistant plugins",
  },
  { label: "Tools", value: "Cursor (AI coding), MongoDB, Miro, Hotjar" },
  {
    label: "Impact",
    value:
      "2,000 users and 5,000 payment links in V1; 10,000+ registered users now; $3.5M in agent payments across 126,000+ transactions, plus $100K in payments between people",
  },
];

export const PAYAGENT_TOC = [
  { id: "context", label: "Context" },
  { id: "the-problem", label: "The problem" },
  { id: "my-role", label: "My role" },
  { id: "constraints", label: "Constraints" },
  { id: "research", label: "Research" },
  { id: "key-insights", label: "Key insights" },
  { id: "how-might-we", label: "How might we" },
  { id: "how-it-evolved", label: "How it evolved" },
  { id: "moment-1", label: "Moment 1" },
  { id: "moment-2", label: "Moment 2" },
  { id: "moment-3", label: "Moment 3" },
  { id: "what-we-dropped", label: "What we dropped" },
  { id: "iteration", label: "Iteration" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
] as const;

export function PayAgentCaseStudyBody() {
  return (
    <>
      <header className="mb-10 flex flex-col gap-4">
        <p className="font-sans text-[14px] text-muted">8 min read</p>
        <h1 className="font-serif text-[36px] font-normal leading-[120%] text-[#016DFD] md:text-[40px]">
          PayAgent: From Copy-Paste Addresses to Payments for Humans and AI
          Agents
        </h1>
        <CaseStudyLead>
          I replaced copy-pasting wallet addresses with a 3-step payment link,
          then grew it into payment rails for AI agents: 10,000+ users and $3.6M
          in payments, most of it by AI agents, in 11 months, designed and built
          by me end to end.
        </CaseStudyLead>
      </header>

      <CaseStudyFigure
        file="01-hero-dashboard.png"
        alt="PayAgent dashboard showing links, payments, rewards and quick actions"
        caption="The PayAgent dashboard."
        wide
      />
      <p className="mb-10 w-full font-sans text-[16px]">
        <a
          href="https://payagent.co"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#016DFD] no-underline hover:underline"
        >
          Try the live product
        </a>
      </p>

      <CaseStudyTldrCard rows={TLDR} />

      <CaseStudySection>
        <CaseStudyH2 id="context">Context</CaseStudyH2>
        <CaseStudyLead>
          PayAgent is a crypto payment product from LCX Liberty Labs Inc. (LCX
          AI Labs).
        </CaseStudyLead>
        <CaseStudyBody>
          It lets people, businesses and AI agents send and receive crypto with a
          link instead of a raw wallet address.
        </CaseStudyBody>
        <CaseStudyBody>
          Our first users came from the LCX exchange community: traders,
          freelancers and small businesses already paying each other in crypto.
          The business goal was to turn that community into a payments network,
          then to be early to the next group of payers: AI agents.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="the-problem">The problem</CaseStudyH2>
        <CaseStudyLead>
          In crypto, one wrong character costs you the whole payment, and there
          is no undo.
        </CaseStudyLead>
        <CaseStudyBody>
          To get paid, you send someone a long wallet address in chat. They copy
          it, paste it into their wallet, pick a network and send. Most wallets
          give them no easy way to save or confirm who that address belongs to.
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>One character costs everything:</strong> if a single letter of
            an address changes while it&apos;s copied or pasted, the whole amount
            goes to the wrong place, permanently.
          </li>
          <li>
            <strong>People cope by checking:</strong> I check an address three or
            four times before sending even 100 USDT. Every crypto user I spoke to
            had the same habit.
          </li>
          <li>
            <strong>Real cost:</strong> a colleague at LCX sent his own tokens to
            a contract address. The funds could not be recovered.
          </li>
          <li>
            <strong>No identity:</strong> a raw address says nothing about who
            owns it. The payer can&apos;t tell whether they&apos;re paying the
            right person or a scammer.
          </li>
        </CaseStudyList>
        <CaseStudyBody>
          This is the problem PayAgent started with, and it isn&apos;t only an LCX
          problem. Each feature added since solves a problem of its own (see How
          it evolved).
        </CaseStudyBody>
        <CaseStudyFigure
          file="02-diagram-payment-flow-before-after.png"
          alt="Diagram: before, the payer shares, copies, re-checks and picks a network with no undo; with PayAgent, the receiver creates a link and the payer just opens it and pays"
          caption="The payer's four risky steps collapse into opening a link; the receiver makes every choice once, up front."
          variant="diagram"
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="my-role">My role</CaseStudyH2>
        <CaseStudyLead>
          I owned PayAgent from 0 to 100: product design, UX, frontend, backend
          and testing.
        </CaseStudyLead>
        <CaseStudyBody>
          Our CEO and I were the whole team. We shaped the roadmap together in
          direct conversations and Miro sessions. I then turned each idea into
          flows, interface and working code.
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>I designed</strong> every flow, screen and system, from the
            first payment link to agent spending controls.
          </li>
          <li>
            <strong>I built</strong> the frontend and backend with Cursor, an AI
            coding tool, on MongoDB.
          </li>
          <li>
            <strong>I tested</strong> every release on testnet and mainnet before
            it shipped, with real funds.
          </li>
          <li>
            <strong>Our CEO</strong> set business direction and partnerships,
            such as the card partners, and was my thinking partner on what to
            build next.
          </li>
        </CaseStudyList>
        <CaseStudyBody>
          <strong>I designed directly in code, not in Figma.</strong>{" "}
          That kept
          design and build in one loop and let me test with real wallets and real
          data. The tradeoff: fewer static design files to show here, so this
          case study leans on live screens and version history.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="constraints">Constraints</CaseStudyH2>
        <CaseStudyTable
          headers={["Constraint", "What it meant for design"]}
          rows={[
            [
              "Irreversible payments",
              "No undo exists, so every screen had to prevent errors rather than recover from them.",
            ],
            [
              "Multiple networks",
              "One person has different addresses on different chains. The interface had to make the network impossible to miss.",
            ],
            [
              "Regulation and compliance",
              "Agent payments had to meet regulation, and card payments in local currency had to meet the rules of our card partners, who operate under their own country's regulations.",
            ],
            [
              "Two-person team",
              "No separate researcher, engineer or QA. I had to choose what not to build.",
            ],
            [
              "Parallel products",
              "We built PayAgent alongside other LCX products for almost a year.",
            ],
            [
              "Speed",
              "V1 had to ship in 15 days to test the idea before investing more.",
            ],
          ]}
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="research">Research</CaseStudyH2>
        <CaseStudyLead>
          At this scale, research meant watching closely, not running large
          studies.
        </CaseStudyLead>
        <CaseStudyBody>
          We didn&apos;t have an enterprise user base or big dashboards. I shipped
          fast, watched how real people used each version, and acted on what I
          saw. Many improvements started as designer intuition, checked against
          real sessions.
        </CaseStudyBody>
        <CaseStudyTable
          headers={["Method", "When", "What it gave us"]}
          rows={[
            [
              "Conversations with LCX community members",
              "From V1 onward",
              "Real stories of wrong transfers and payment habits",
            ],
            [
              "Telegram polls (3 to 4 options plus a free-text answer)",
              "After V1 and V2 gained traction, in a community of about 10,000 people",
              "Feature priorities, in users' own words",
            ],
            [
              "Hotjar session analytics",
              "Ongoing",
              "Where people dropped off and hesitated in each flow",
            ],
            [
              "Community feedback threads",
              "Ongoing",
              "Feature requests and bug reports",
            ],
          ]}
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="key-insights">Key insights</CaseStudyH2>
        <CaseStudyOrderedList>
          <li>
            <strong>
              People don&apos;t distrust crypto. They distrust themselves with a
              long address.
            </strong>{" "}
            The fear is about making a mistake, not about the technology.
          </li>
          <li>
            <strong>A raw address carries no identity.</strong>{" "}
            Payers want to know
            who they are paying before they pay.
          </li>
          <li>
            <strong>Payments have no &quot;one link&quot;.</strong>{" "}
            Linktree gives
            people one link for their pages and Calendly one for bookings.
            Nothing gives one link for getting paid in crypto, fiat or local
            currency.
          </li>
          <li>
            <strong>
              Agents will pay for people, but only inside rules people set.
            </strong>{" "}
            And they can&apos;t ask permission for every $0.0001 API call.
          </li>
        </CaseStudyOrderedList>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="how-might-we">How might we</CaseStudyH2>
        <CaseStudyList>
          <li>
            How might we let someone get paid without ever sharing a raw address?
          </li>
          <li>
            How might we show the payer exactly who they are paying, before they
            pay?
          </li>
          <li>
            How might we give anyone one link to get paid, however the payer wants
            to pay?
          </li>
          <li>
            How might we let AI agents pay on their own while owners keep full
            control?
          </li>
        </CaseStudyList>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="how-it-evolved">How it evolved</CaseStudyH2>
        <CaseStudyLead>
          V1 solved one problem. Every version after it solved a new one, from
          invoices to cards that let agents pay inside a chat.
        </CaseStudyLead>
        <CaseStudyTable
          headers={["Version", "What shipped", "Problem it solves"]}
          rows={[
            [
              "V6 (live)",
              "Payments from ChatGPT and Claude, agentic card in local currency (such as rupees or dollars), earn and referral program",
              "You can't pay with your own card inside a chat assistant. The agentic card makes buying in a chat possible. Card use is still early while trust builds.",
            ],
            [
              "V4 to V5",
              "Profile payments; social payments tested, then paused",
              "Freelancers and individuals need one link to get paid.",
            ],
            [
              "V3",
              "Verified wallets on 4 networks, redesigned UI, stored notifications, merchant API",
              "Payers need to know who they're paying. Wallet notifications vanish; ours are emailed and stored. Business agents need to pay each other.",
            ],
            [
              "V2",
              "AI agent payments, invoices",
              "Businesses need to bill and get paid in one place, with no outside tools.",
            ],
            [
              "V1 (Jan 2026)",
              "Payment links",
              "One wrong character in a copied address loses the whole payment.",
            ],
          ]}
        />
        <CaseStudyFigure
          file="03-navigation.png"
          alt="PayAgent navigation expanded: payments, wallets, earn and merchant tools"
          caption="The navigation shows how the product grew: payment links, transactions and invoices; verified wallets; rewards and referrals; and merchant tools for agents, including registered agents, the compliance engine and webhooks."
        />
        <CaseStudyFigurePair
          files={["04-rewards.png", "05-referrals.png"]}
          alt={[
            "Rewards page showing LCX earned, balance, payout threshold and price",
            "Referrals page with a referral code, share link and referral stats",
          ]}
          caption="V6 earn program: users earn LCX from eligible mainnet payments, and 5 LCX for each person they refer. Payouts open at 1,000 LCX and go to a verified Ethereum wallet."
        />
        <CaseStudyFigure
          file="06-invoice-builder.png"
          alt="Invoice builder with company, client, invoice and payment sections and a live preview"
          caption="V2 invoices: fill in the sections on the left and watch the invoice build on the right, then share it or download a PDF."
        />
        <CaseStudyBody>
          Three moments shaped the product most. Each one is below.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="moment-1">
          Moment 1: A link replaces the address
        </CaseStudyH2>
        <CaseStudyLead>
          The payer should never have to touch an address.
        </CaseStudyLead>
        <CaseStudyBody>
          <strong>Decision:</strong>{" "}
          the receiver creates a link that already
          holds the network, token, amount and expiry. The payer opens it and
          pays. There is nothing to copy, so there is nothing to get wrong.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Three steps, on purpose.</strong>{" "}
          Pick a network, enter an
          amount, set an expiry, create. I designed and shipped this in 15 days.
          Every choice the payer could get wrong is made once, by the person who
          knows the answer: the receiver.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Cost:</strong>{" "}
          the receiver has to sign up and connect a wallet
          first. That one-time setup is what removes the risk for every payer
          after.
        </CaseStudyBody>
        <CaseStudyFigure
          file="07-create-link-network-first.png"
          alt="Create payment link dialog with network options and locked token, amount and expiry fields"
          caption="Network comes first. Token, amount and expiry stay locked until a network is chosen, so the choice that loses money if it's wrong can't be skipped."
        />
        <CaseStudyFigure
          file="08-create-link-expiry.png"
          alt="Expiry date picker inside the create payment link dialog"
          caption="Step 3: every link gets an expiry date."
        />
        <CaseStudyFigure
          file="09-link-created.png"
          alt="Link created dialog showing the link, amount, network and expiry"
          caption="One link, with the amount, network and expiry already set."
        />
        <CaseStudyFigure
          file="10-payment-links-list.png"
          alt="Payment links list with status filters, network, created and expiry dates, and Human and Agent tabs"
          caption="Every link is tracked by status, network and expiry. Human and agent links sit side by side."
        />
        <CaseStudyFigure
          file="11-payer-view.png"
          alt="Payer view of a payment link with recipient, amount, network, expiry, QR code and a Connect Phantom button"
          caption="What the payer sees: who they're paying, the amount, the network and the expiry. The QR code and wallet button point to the right wallet for that network, here Phantom on Solana."
        />
        <div className="hidden" aria-hidden data-video-placeholder />
        <CaseStudyBody>
          <strong>Result:</strong>{" "}
          about 2,000 users and 5,000 payment links in
          V1, mostly from the LCX community.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="moment-2">Moment 2: You can see who you&apos;re paying</CaseStudyH2>
        <CaseStudyLead>
          Getting the address right isn&apos;t enough. The payer also needs to
          trust the person behind it.
        </CaseStudyLead>
        <CaseStudyBody>
          <strong>Decision:</strong>{" "}
          in V3, every user adds and verifies a wallet
          for each network. Every payment link and profile then shows the payer:
        </CaseStudyBody>
        <CaseStudyList>
          <li>a payagent.co link, not a raw address</li>
          <li>the receiver&apos;s username and name</li>
          <li>a verified badge</li>
          <li>the network the payment will go on</li>
        </CaseStudyList>
        <CaseStudyBody>
          <strong>
            A verified name next to a payment is something MetaMask and other
            wallets don&apos;t show.
          </strong>{" "}
          It turns &quot;is this address right?&quot; into &quot;is this the right
          person?&quot;, a question anyone can answer.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Why these networks:</strong>{" "}
          Ethereum for everyday payments, and
          Base and Solana because they are the most active networks for agent
          payments. Sepolia is there for testing. More networks are coming in
          later versions.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Profile payments</strong>{" "}
          build on this. A freelancer shares one
          profile link that always reaches their verified wallet on the right
          network. It&apos;s the start of a bigger idea: Linktree and Calendly each
          give people one link, and PayAgent does the same for getting paid.
        </CaseStudyBody>
        <CaseStudyFigure
          file="12-verify-wallet-guardrail.png"
          alt="Create payment link dialog with Ethereum selected and a prompt to add and verify an Ethereum wallet first"
          caption="A guardrail: you can't create a link on a network until you've verified a wallet for it."
        />
        <CaseStudyFigure
          file="13-add-wallet.png"
          alt="Add wallet dialog: pick a network, then sign"
          caption="Verifying is a signature, not typing. Pick a network and sign; the wallet switches to that network before you confirm."
          variant="small"
        />
        <CaseStudyFigure
          file="14-verified-wallets.png"
          alt="Wallets page listing verified wallets by network with the date verified"
          caption="Verified wallets, one per network, with the date each was verified. Human and agent wallets are listed separately."
        />
        <CaseStudyFigure
          file="15-username-profile-url.png"
          alt="Username setting that becomes the profile URL"
          caption="A username becomes the person's profile link, so they can be paid any amount at one address that's easy to read."
          variant="small"
        />
        <CaseStudyFigure
          file="16-invoice-payment-guardrail.png"
          alt="Invoice payment step converting $100 to 100 USDC on Base, with a prompt to verify a Base wallet"
          caption="The same guardrail works everywhere. An invoice can't ask for payment on Base until a Base wallet is verified."
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="moment-3">
          Moment 3: Agents can spend, owners stay in control
        </CaseStudyH2>
        <CaseStudyLead>
          For AI agents to pay, the owner has to trust them with money. That trust
          has to be designed, not assumed.
        </CaseStudyLead>
        <CaseStudyBody>
          Agents pay for APIs, pay other agents and buy things inside chats. Three
          pressures shaped how they could do that:
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>Regulation:</strong> automated payments still have to follow
            the rules.
          </li>
          <li>
            <strong>Runaway spending:</strong> a misconfigured agent could drain a
            wallet in minutes.
          </li>
          <li>
            <strong>Partner requirements:</strong> our card partners need
            compliance before an agent can spend through them.
          </li>
        </CaseStudyList>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          Two options I rejected
        </p>
        <CaseStudyTable
          headers={["Option", "Why it failed"]}
          rows={[
            [
              "Full autonomy",
              "Unsafe for owners, and unacceptable to regulators and partners. No one hands money to an agent that can't be stopped.",
            ],
            [
              "Approve every payment",
              "Agents make tiny, frequent payments, such as $0.0001 for an API call. Owners would face a prompt every minute, and the agent would be useless.",
            ],
          ]}
        />
        <CaseStudyBody>
          <strong>
            Decision: a compliance engine, required for every registered agent.
          </strong>{" "}
          It sits between the agent and the money and works like a mandate the
          owner signs:
        </CaseStudyBody>
        <CaseStudyFigure
          file="17-diagram-compliance-engine.png"
          alt="Diagram: owner sets and approves a mandate; the compliance engine checks each agent payment; inside the mandate it pays with no prompt; over the approval amount it is paused until the owner approves or declines"
          caption="How the compliance engine handles an agent payment: inside the mandate it pays, over the approval amount it waits for the owner."
          variant="diagram"
        />
        <CaseStudyBody>
          The owner sets the mandate before the agent can do anything. Payments
          inside it never interrupt anyone; larger ones wait for the owner.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Three answers, and it fails closed.</strong>{" "}
          Every agent payment
          gets one of three answers: allowed, denied, or approval required. An
          agent with no active policy can&apos;t create links or pay at all.
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>Hard limits deny:</strong> a maximum per payment, a daily cap,
            an optional monthly cap, and allowed networks and tokens.
          </li>
          <li>
            <strong>An optional threshold asks:</strong> with &quot;human approval
            above amount&quot; on, larger payments are paused for the owner instead
            of rejected.
          </li>
          <li>
            <strong>Approving doesn&apos;t move money:</strong> it unlocks the
            payment, and the agent still signs and sends it from its own wallet.
          </li>
          <li>
            <strong>Wide-open limits need an extra step:</strong> a daily cap of
            $10,000 or more must be confirmed on purpose.
          </li>
          <li>
            <strong>Every decision is recorded</strong>{" "}
            in an audit trail.
          </li>
        </CaseStudyList>
        <CaseStudyFigure
          file="18-policy-blocked-vs-ready.png"
          alt='Compliance Engine before and after: two agents blocked with Needs a policy, then both Ready with a $50 Solana USDT limit'
          caption={`Fail closed: a new agent starts blocked with "Needs a policy" (left). Once the owner sets one, it's ready, and its limits show at a glance (right).`}
        />
        <CaseStudyFigure
          file="19-agent-policy.png"
          alt="Agent policy screen with spend limits, networks, tokens, permissions and a human approval toggle"
          caption="The mandate, on one screen: spend limits in USD, allowed networks and tokens, what the agent may do, and an optional approval threshold."
        />
        <CaseStudyFigure
          file="20-approvals-audit-trail.png"
          alt="Pending approvals queue and audit trail of policy decisions"
          caption="Larger payments wait in a queue for the owner, and every policy change is logged."
        />
        <CaseStudyFigure
          file="21-compliance-error-codes.png"
          alt="API error codes for compliance decisions such as NO_ACTIVE_POLICY, DAILY_CAP_EXCEEDED and APPROVAL_REQUIRED"
          caption="The same rules, designed for developers: each denial returns a clear code that says exactly which rule stopped the payment."
        />
        <CaseStudyBody>
          <strong>The owner keeps the keys.</strong>{" "}
          Private keys stay on the
          owner&apos;s device. PayAgent holds nothing; we only provide the payment
          rails.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Result:</strong>{" "}
          100+ business agents registered. The engine has
          stopped about 5,000 to 7,000 payments that went over a limit. Each one
          was stopped before any money moved.
        </CaseStudyBody>
        <CaseStudyFigure
          file="22-agent-wallets.png"
          alt="Wallets page, Agents tab, listing registered agents with their IDs and wallets"
          caption="Agent wallets sit next to human ones. Each registered agent has its own ID and wallet."
        />
        <CaseStudyFigure
          file="23-connected-apps-chatgpt.png"
          alt="Connected apps: ChatGPT can use your workspace after you approve it and never receives keys or seeds"
          caption="Paying from a chat follows the same rule: ChatGPT gets access only after the owner approves it, can be revoked at any time, and never receives keys."
          variant="small"
        />
        <CaseStudyBody>
          <strong>Want the full story of the agent payments API?</strong>{" "}
          Read the{" "}
          <Link
            href="/works/payagent-merchant"
            className="text-[#016DFD] no-underline hover:underline"
          >
            Merchant &amp; AI Agent API case study
          </Link>
          .
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="what-we-dropped">
          What we dropped, and why
        </CaseStudyH2>
        <CaseStudyLead>
          Some of the most useful lessons came from features we built and then
          removed.
        </CaseStudyLead>
        <CaseStudyBody>
          <strong>Exchange and DEX integrations: built, then cut.</strong>
          <br />
          We connected exchanges and decentralised exchanges inside PayAgent. Once
          it was live, it didn&apos;t help anyone get paid faster, and the
          community asked why it was there. I removed it. The lesson: a feature
          that is easy to build can still blur what the product is for.
        </CaseStudyBody>
        <CaseStudyBody>
          <strong>Social payments: built, tested, paused until later.</strong>
          <br />
          Users could tag our bot on Telegram, WhatsApp or X, name a person and an
          amount, and the payment would go through between registered agents. It
          worked in testing. We paused it because a payment that starts from a
          casual chat message needs a mature product and a large, trusting user
          base behind it. It is planned again for a later version.
        </CaseStudyBody>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="iteration">Iteration: what testing changed</CaseStudyH2>
        <CaseStudyLead>
          V1 was planned and built in 15 days, and it showed. It worked, but it
          looked like a generic AI-generated app.
        </CaseStudyLead>
        <CaseStudyBody>
          Colours, icons and patterns weren&apos;t consistent, because speed came
          first. Once people were using it, watching their sessions showed me where
          the interface got in the way. From V3 onward I rebuilt it:
        </CaseStudyBody>
        <CaseStudyList>
          <li>
            <strong>A consistent visual system:</strong> one set of icons and
            colours across the product.
          </li>
          <li>
            <strong>Colour psychology:</strong> colour used deliberately, so
            payment states read at a glance.
          </li>
          <li>
            <strong>Cleaner UX:</strong> flows simplified where sessions showed
            people hesitating.
          </li>
          <li>
            <strong>Notifications that last:</strong> a wallet notification, such
            as MetaMask&apos;s, disappears and isn&apos;t stored. PayAgent emails
            every payment and keeps it in your history.
          </li>
        </CaseStudyList>
        <CaseStudyFigure
          file="24-notifications-menu.png"
          alt="Account menu with a notifications toggle, activity history and referrals"
          caption="Notifications are one switch in the account menu, next to the activity history."
          variant="small"
        />
        <CaseStudyFigure
          file="25-activity-history.png"
          alt="Activity page listing logins, links, agents, wallet verifications and username changes"
          caption="Unlike wallet notifications, every event stays in the activity history."
        />
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="impact">Impact</CaseStudyH2>
        <CaseStudyLead>
          The copy-paste mistake is solved by design: with a link, the payer never
          touches an address, so a wrong character can&apos;t happen.
        </CaseStudyLead>
        <CaseStudyBody>
          On top of that, PayAgent reached 10,000+ registered users, 100+ business
          agents and $3.6M in payments ($3.5M by agents, $100K between people) in
          11 months, built by a team of two.
        </CaseStudyBody>
        <CaseStudyTable
          headers={["Stage", "Registered users", "Usage"]}
          rows={[
            [
              "V1 (Jan 2026)",
              "About 2,000",
              "About 5,000 payment links created",
            ],
            ["V2", "About 2,500", "500 to 700 invoices created"],
            [
              "Today (V6)",
              "10,000+",
              "About $3.5M in on-chain agent payments across 126,000+ transactions; about $100K in payments between people",
            ],
          ]}
        />
        <CaseStudyFigure
          file="26-leaderboard.png"
          alt="Public agent leaderboard showing total volume, total transactions and agents live now"
          caption="The public leaderboard on 3 December 2026. Anyone can check the agent volume."
        />
        <CaseStudyList>
          <li>
            <strong>The risky steps are gone:</strong> paying went from copying,
            pasting and re-checking an address several times to opening a link.
            Creating one takes 3 steps.
          </li>
          <li>
            <strong>Payers know who they&apos;re paying:</strong> every link shows
            a verified name, username and network, which wallets like MetaMask
            don&apos;t.
          </li>
          <li>
            <strong>Agents stay inside the rules:</strong> 100+ business agents run
            under a mandate. About 5,000 to 7,000 over-limit payments were
            stopped before any money moved.
          </li>
          <li>
            <strong>The community shaped the product:</strong> invoices and profile
            payments both came from user requests.
          </li>
          <li>
            <strong>Agent-ready:</strong> PayAgent serves people and AI agents on
            the same rails, with a{" "}
            <a
              href="https://www.payagent.co/leaderboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#016DFD] no-underline hover:underline"
            >
              public leaderboard
            </a>{" "}
            of agents ranked by on-chain volume.
          </li>
        </CaseStudyList>
      </CaseStudySection>

      <CaseStudySection>
        <CaseStudyH2 id="reflection">Reflection</CaseStudyH2>
        <CaseStudyLead>
          In a product where mistakes can&apos;t be undone, trust is the main thing
          you design.
        </CaseStudyLead>
        <CaseStudyBody>
          Every decision that worked, from links to verified wallets to agent
          limits, moved the risk of being wrong away from the person paying.
        </CaseStudyBody>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          What I&apos;d do differently
        </p>
        <CaseStudyList>
          <li>
            <strong>Measure from day one.</strong> We added surveys and analytics
            only after traction. With them in V1, I could show exactly how much
            the link reduced failed or abandoned payments.
          </li>
          <li>
            <strong>Write down the product&apos;s scope earlier.</strong> The DEX
            integration cost us build time and confused users. A one-line test,
            &quot;does this help someone get paid safely?&quot;, would have stopped
            it sooner.
          </li>
          <li>
            <strong>Keep a record of the design, not only the code.</strong>{" "}
            Designing in code made me fast, but I kept few snapshots of each
            version. Next time I&apos;ll capture key screens and decisions at every
            release.
          </li>
        </CaseStudyList>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          What building it with AI taught me as a designer
        </p>
        <CaseStudyBody>
          AI tools wrote most of the code, so my time shifted from producing
          screens to judging them. I decided what to build, reviewed every change
          and tested it with real funds.{" "}
          <strong>Taste, scope and testing became the job.</strong>{" "}
          Speed was no
          longer the limit; deciding what deserved to exist was.
        </CaseStudyBody>
        <p className="font-sans text-[16px] font-medium leading-[160%] text-foreground">
          What&apos;s next
        </p>
        <CaseStudyList>
          <li>
            <strong>More networks</strong> in V7 and V8.
          </li>
          <li>
            <strong>Social payments return</strong> around V9 to V10, once the
            user base is ready.
          </li>
          <li>
            <strong>One link for everything</strong> around V10 to V11: Linktree,
            Calendly and PayAgent in a single bio link, so anyone can share their
            pages, take bookings and get paid in crypto, fiat or local currency.
          </li>
        </CaseStudyList>
      </CaseStudySection>

      <CaseStudyHr />

      <PayAgentCaseStudyFooter />
    </>
  );
}