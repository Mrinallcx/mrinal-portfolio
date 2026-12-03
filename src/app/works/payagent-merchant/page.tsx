import PayAgentMerchantCaseStudy from "@/components/case-study/payagent-merchant/PayAgentMerchantCaseStudy";
import type { Metadata } from "next";

const intro =
  "I replaced copy-pasting wallet addresses with a 3-step payment link, then grew it into payment rails for AI agents: 10,000+ users and $3.6M in payments, most of it by AI agents, in 11 months, designed and built by me end to end.";

export const metadata: Metadata = {
  title: "PayAgent Merchant & AI Agent API case study: Mrinal Chakraborty",
  description: intro,
  openGraph: {
    title: "PayAgent Merchant & AI Agent API case study: Mrinal Chakraborty",
    description: intro,
    images: [{ url: "/case-studies/payagent/01-hero-dashboard.png" }],
  },
};

export default function PayAgentMerchantCaseStudyPage() {
  return <PayAgentMerchantCaseStudy />;
}