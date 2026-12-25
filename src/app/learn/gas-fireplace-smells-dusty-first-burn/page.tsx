import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  DUSTY_FAQS,
  DustyBurnArticle,
} from "@/components/learn/DustyBurnArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("gas-fireplace-smells-dusty-first-burn")!;
const path = guide.href;

export const metadata: Metadata = learnMetadata({
  path,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function DustyBurnPage() {
  return (
    <>
      <LearnJsonLd
        path={path}
        title={guide.title}
        description={guide.description}
        faqs={DUSTY_FAQS}
      />
      <DustyBurnArticle />
    </>
  );
}
