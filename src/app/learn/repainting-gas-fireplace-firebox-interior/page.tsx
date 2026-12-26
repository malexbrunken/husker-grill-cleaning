import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  FireboxPaintArticle,
  PAINT_FAQS,
} from "@/components/learn/FireboxPaintArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("repainting-gas-fireplace-firebox-interior")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function FireboxPaintPage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={PAINT_FAQS}
      />
      <FireboxPaintArticle />
    </>
  );
}
