import Link from "next/link";
import Footer from "@/components/Footer";
import CaseStudyTableOfContents from "@/components/case-study/CaseStudyTableOfContents";
import { CaseStudyLightboxProvider } from "@/components/case-study/CaseStudyLightbox";
import type { TocItem } from "@/components/case-study/CaseStudyTableOfContents";

export default function CaseStudyPage({
  backHref = "/#works",
  backLabel = "← Back to work",
  toc,
  children,
}: {
  backHref?: string;
  backLabel?: string;
  toc: TocItem[];
  children: React.ReactNode;
}) {
  return (
    <CaseStudyLightboxProvider>
      <main className="flex min-h-screen flex-col items-center">
        <div className="mx-auto w-full max-w-[600px] px-3 py-12 md:px-0 md:pt-24 md:pb-12">
          <Link
            href={backHref}
            className="mb-6 inline-block font-sans text-[16px] text-[#016DFD] no-underline hover:underline"
          >
            {backLabel}
          </Link>

          <CaseStudyTableOfContents items={toc} />

          <article className="w-full">{children}</article>
        </div>
        <Footer />
      </main>
    </CaseStudyLightboxProvider>
  );
}