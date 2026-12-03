import PayAgentMerchantCaseStudy from "@/components/case-study/payagent-merchant/PayAgentMerchantCaseStudy";
import type { Metadata } from "next";

const intro =
  "AI agents have moved $3.5M across 126,000+ transactions on payment rails I designed, and every payment ran inside rules its owner set.";

export const metadata: Metadata = {
  title: "PayAgent Merchant & AI Agent API case study: Mrinal Chakraborty",
  description: intro,
  openGraph: {
    title: "PayAgent Merchant & AI Agent API case study: Mrinal Chakraborty",
    description: intro,
    images: [{ url: "/case-studies/payagent-merchant/01-agent-policy.png" }],
  },
};

export default function PayAgentMerchantCaseStudyPage() {
  return <PayAgentMerchantCaseStudy />;
}