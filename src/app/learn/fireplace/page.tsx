import type { Metadata } from "next";
import Link from "next/link";
import { LEARN_GUIDES, LEARN_TOPICS } from "@/lib/learn-guides";

const path = "/learn/fireplace";
const title = "Gas Fireplace Care Guides | Husker Grill Cleaning";
const description =
  "Gas fireplace care guides for glass, soot, cleaning frequency, glowing embers, firebox paint, vent types, and when to call a licensed gas technician. Lincoln and Omaha.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: path,
    siteName: "Husker Grill Cleaning",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function FireplaceLearnIndexPage() {
  return (
    <div className="learn-page">
      <div className="learn-inner learn-page-hero">
        <nav className="learn-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true"> &gt; </span>
          <span>Fireplace Care Guides</span>
        </nav>
        <p className="eyebrow gold">Knowledge hub</p>
        <h1>Gas Fireplace Care Guides</h1>
        <p>
          Ten guides for working gas fireplaces in Lincoln and Omaha. They are
          grouped by glass and appearance, maintenance and scope, and local
          buying questions. For packages and pricing, see{" "}
          <Link href="/gas-fireplace-cleaning">gas fireplace cleaning</Link>.
        </p>
        {LEARN_TOPICS.map((topic) => (
          <section key={topic} className="learn-topic">
            <h2>{topic}</h2>
            <div className="learn-card-grid">
              {LEARN_GUIDES.filter((guide) => guide.topic === topic).map((guide) => (
                <Link key={guide.href} href={guide.href} className="learn-card">
                  <strong>{guide.title}</strong>
                  <span>{guide.description}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
