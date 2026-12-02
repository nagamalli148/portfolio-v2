import type { Metadata } from "next";
import { CaseStudyPage } from "@/src/components/CaseStudyPage";
import { portfolioContent } from "@/src/content";

export const metadata: Metadata = {
  title: "PayNora Case Study - Malli",
  description:
    "How research and inclusive design shaped PayNora, a practice-first payments app concept for older adults.",
};

export default function PayNoraPage() {
  return (
    <CaseStudyPage
      caseStudy={portfolioContent.caseStudies.paynora}
      nextHref="/headroom"
      nextLabel="Next: Headroom →"
    />
  );
}
