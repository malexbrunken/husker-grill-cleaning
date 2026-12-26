import type { Metadata } from "next";
import Link from "next/link";
import { LEARN_GUIDES } from "@/lib/learn-guides";

const path = "/learn";
const title = "Gas Fireplace Care Guides | Husker Grill Cleaning";
const description =
  "Gas fireplace care guides for cleaning frequency, cloudy glass, glowing embers, firebox paint, Windex, chimney sweeps, and the dusty first burn. Serving Lincoln and Omaha.";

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

export default function LearnIndexPage() {
  return (
    <div className="learn-page">
      <div className="learn-inner learn-page-hero">
        <nav className="learn-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true"> &gt; </span>
          <span>Learn</span>
        </nav>
        <p className="eyebrow gold">Knowledge hub</p>
        <h1>Gas Fireplace Care Guides</h1>
        <p>
          These guides cover the questions that come up before a cleaning
          visit: how often to clean, cloudy glass, glowing embers, firebox
          paint, household cleaners, chimney sweeps, and the dusty first burn.
          For packages and pricing, see{" "}
          <Link href="/gas-fireplace-cleaning">gas fireplace cleaning</Link>.
        </p>
        <div className="learn-card-grid">
          {LEARN_GUIDES.map((guide) => (
            <Link key={guide.href} href={guide.href} className="learn-card">
              <strong>{guide.title}</strong>
              <span>{guide.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
