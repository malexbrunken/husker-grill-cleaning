import Link from "next/link";
import { LEARN_GUIDES } from "@/lib/learn-guides";

const CALL_HREF = "tel:4026726272";
const TEXT_HREF = "sms:4026726272";
const EMAIL_HREF = "mailto:Info@HuskerGrillCleaning.com";

export type LearnFaq = {
  q: string;
  a: string;
};

export type LearnTocItem = {
  id: string;
  label: string;
};

export function LearnArticleLayout({
  title,
  toc,
  faqs,
  currentHref,
  callout,
  children,
}: {
  title: string;
  toc: readonly LearnTocItem[];
  faqs: readonly LearnFaq[];
  currentHref: string;
  callout: React.ReactNode;
  children: React.ReactNode;
}) {
  const related = LEARN_GUIDES.filter((guide) => guide.href !== currentHref);

  return (
    <article className="learn-article">
      <div className="learn-inner">
        <nav className="learn-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true"> &gt; </span>
          <Link href="/learn/fireplace">Learn</Link>
          <span aria-hidden="true"> &gt; </span>
          <span>{title}</span>
        </nav>

        <header className="learn-header">
          <p className="eyebrow gold">Gas fireplace care guide</p>
          <h1>{title}</h1>
        </header>

        {toc.length > 0 ? (
          <nav className="learn-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="learn-body">{children}</div>

        <aside className="learn-callout">{callout}</aside>

        <section className="learn-faq" aria-labelledby="learn-faq-title">
          <h2 id="learn-faq-title">Frequently asked questions</h2>
          {faqs.map((item) => (
            <div key={item.q} className="learn-faq-item">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>

        <section className="learn-related" aria-labelledby="learn-related-title">
          <h2 id="learn-related-title">Related guides</h2>
          <div className="learn-card-grid">
            {related.map((guide) => (
              <Link key={guide.href} href={guide.href} className="learn-card">
                <strong>{guide.shortTitle}</strong>
                <span>{guide.description}</span>
              </Link>
            ))}
            <Link href="/gas-fireplace-cleaning" className="learn-card">
              <strong>Gas fireplace cleaning</strong>
              <span>Refresh $199 + tax and Full Firebox Restoration $269 + tax in Lincoln and Omaha.</span>
            </Link>
          </div>
        </section>

        <section className="learn-cta" aria-labelledby="learn-cta-title">
          <h2 id="learn-cta-title">Call, text, or email to schedule</h2>
          <p>
            Online scheduling is paused for winter. Call or text (402) 672-6272,
            or email Info@HuskerGrillCleaning.com. Weekday hours are Mon–Fri
            9am–6pm, and calls are answered 7 days a week.
          </p>
          <div className="learn-actions">
            <a className="btn-prestige" href={CALL_HREF}>
              Call (402) 672-6272
            </a>
            <a className="btn-outline-light" href={TEXT_HREF}>
              Text Us
            </a>
            <a className="btn-outline-light" href={EMAIL_HREF}>
              Email Us
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}

export function LearnJsonLd({
  path,
  title,
  description,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  faqs: readonly LearnFaq[];
}) {
  const pageUrl = `https://huskergrillcleaning.com${path}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: pageUrl,
    author: {
      "@type": "Organization",
      name: "Husker Grill Cleaning",
      url: "https://huskergrillcleaning.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Husker Grill Cleaning",
      url: "https://huskergrillcleaning.com",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://huskergrillcleaning.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Learn",
        item: "https://huskergrillcleaning.com/learn/fireplace",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

export function learnMetadata({
  path,
  title,
  description,
  keyword,
}: {
  path: string;
  title: string;
  description: string;
  keyword: string;
}) {
  return {
    title: { absolute: title },
    description,
    keywords: [keyword],
    alternates: { canonical: path },
    openGraph: {
      type: "article" as const,
      locale: "en_US",
      url: path,
      siteName: "Husker Grill Cleaning",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}
