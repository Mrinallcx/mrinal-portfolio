import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import {
  PAYAGENT_MERCHANT_TOC,
  PayAgentMerchantCaseStudyBody,
} from "@/components/case-study/payagent-merchant/PayAgentMerchantDocument";

export default function PayAgentMerchantCaseStudy() {
  return (
    <CaseStudyPage
      backHref="/works/payagent"
      backLabel="← Main PayAgent case study"
      toc={[...PAYAGENT_MERCHANT_TOC]}
    >
      <PayAgentMerchantCaseStudyBody />
    </CaseStudyPage>
  );
}