import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import {
  PAYAGENT_TOC,
  PayAgentCaseStudyBody,
} from "@/components/case-study/payagent/PayAgentDocument";

export default function PayAgentMerchantCaseStudy() {
  return (
    <CaseStudyPage
      backHref="/works/payagent"
      backLabel="← PayAgent case study"
      toc={[...PAYAGENT_TOC]}
    >
      <PayAgentCaseStudyBody variant="merchant" />
    </CaseStudyPage>
  );
}