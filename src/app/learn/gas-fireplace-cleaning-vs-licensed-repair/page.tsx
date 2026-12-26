import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  CleaningVsRepairArticle,
  REPAIR_FAQS,
} from "@/components/learn/CleaningVsRepairArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("gas-fireplace-cleaning-vs-licensed-repair")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function CleaningVsRepairPage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={REPAIR_FAQS}
      />
      <CleaningVsRepairArticle />
    </>
  );
}
