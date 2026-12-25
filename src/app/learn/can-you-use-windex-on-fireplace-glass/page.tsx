import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import { WINDEX_FAQS, WindexArticle } from "@/components/learn/WindexArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("can-you-use-windex-on-fireplace-glass")!;
const path = guide.href;

export const metadata: Metadata = learnMetadata({
  path,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function WindexPage() {
  return (
    <>
      <LearnJsonLd
        path={path}
        title={guide.title}
        description={guide.description}
        faqs={WINDEX_FAQS}
      />
      <WindexArticle />
    </>
  );
}
