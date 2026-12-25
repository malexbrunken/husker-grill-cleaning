import type { Metadata } from "next";
import {
  CLOUDY_GLASS_FAQS,
  CloudyGlassArticle,
} from "@/components/learn/CloudyGlassArticle";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("cloudy-gas-fireplace-glass-white-haze")!;
const path = guide.href;

export const metadata: Metadata = learnMetadata({
  path,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function CloudyGlassPage() {
  return (
    <>
      <LearnJsonLd
        path={path}
        title={guide.title}
        description={guide.description}
        faqs={CLOUDY_GLASS_FAQS}
      />
      <CloudyGlassArticle />
    </>
  );
}
