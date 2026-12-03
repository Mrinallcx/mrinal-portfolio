import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import {
  PAYAGENT_TOC,
  PayAgentCaseStudyBody,
} from "@/components/case-study/payagent/PayAgentDocument";

export default function PayAgentCaseStudy() {
  return (
    <CaseStudyPage toc={[...PAYAGENT_TOC]}>
      <PayAgentCaseStudyBody variant="product" />
    </CaseStudyPage>
  );
}