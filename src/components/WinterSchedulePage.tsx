import Link from "next/link";
import { grateSchedulingNote, site } from "@/lib/site";

const EMAIL_SUBJECT = "Schedule grill service";
const EMAIL_BODY = [
  "City or area:",
  "Grill brand and type:",
  "Cleaning, repair, or both:",
  "Photos or notes:",
].join("\n");

const CALL_HREF = `tel:${site.phoneTel}`;
const TEXT_HREF = `sms:${site.phoneTel}`;
const EMAIL_HREF = `mailto:${site.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

const CONTACT_WAYS = [
  {
    badge: "Fastest for a winter date",
    title: "Call us",
    body: "Talk through the grill, the weather window, and whether you need a cleaning, a repair, or both.",
    cta: `Call ${site.phoneDisplay}`,
    href: CALL_HREF,
    note: "On a phone, tap to call. Calls are answered 7 days a week.",
  },
  {
    badge: "Easy from your phone",
    title: "Text us",
    body: "Send a photo of the grill and a short note. We will reply with the next open day in your area.",
    cta: "Send a text",
    href: TEXT_HREF,
    note: `Text ${site.phoneDisplay}`,
  },
  {
    badge: "Best for photos",
    title: "Email us",
    body: "Share grill photos, the model, and a few scheduling details whenever it is convenient.",
    cta: "Open an email",
    href: EMAIL_HREF,
    note: site.emailDisplay,
  },
] as const;

const HELP_DETAILS = [
  {
    n: "01",
    title: "Your city or area",
    body: "Tell us where the grill is. We serve the Omaha and Lincoln metros and group nearby visits on the same day.",
  },
  {
    n: "02",
    title: "Grill brand and type",
    body: "Any grill or smoker is welcome. A brand, model, or a photo helps us plan the visit.",
  },
  {
    n: "03",
    title: "Cleaning, repair, or both",
    body: "Say whether the grill needs a deep clean, a repair, or both. We promote repairs for Weber, Traeger, and Green Mountain Grills.",
  },
] as const;

const WINTER_STEPS = [
  {
    n: "01",
    title: "Call, text, or email",
    body: "Share your city, grill, and the service you need. We will offer a day that fits the weather and the route.",
  },
  {
    n: "02",
    title: "Give us grill access",
    body: "No one needs to be home as long as we can reach the grill and a nearby working outlet.",
  },
  {
    n: "03",
    title: "Pay after the visit",
    body: "We email your invoice after the work is done. There is no payment due when you schedule.",
  },
] as const;

export const WINTER_SCHEDULE_FAQS = [
  {
    q: "Is online scheduling available this winter?",
    a: "Online scheduling is turned off for the winter off-season. Call, text, or email us and we will schedule around the weather and group grills together so we are not traveling for just one grill a day.",
  },
  {
    q: "How do I schedule grill cleaning or repair this winter?",
    a: `Call or text ${site.phoneDisplay}, or email ${site.email}. ${site.hours.display}. ${site.hours.callsAnswered}.`,
  },
  {
    q: "What should I include when I reach out?",
    a: "Your city or area, the grill brand and type, and whether you need a cleaning, a repair, or both. Photos help. We clean any grill or smoker. We promote repairs for Weber, Traeger, and Green Mountain Grills.",
  },
  {
    q: "Do I need to be home during the appointment?",
    a: "No. As long as we can reach the grill without going through the house and have access to a working outlet, you can go about your day.",
  },
  {
    q: "Do I have to pay when I schedule?",
    a: "No. We send an email invoice after the work is complete, and you can pay securely online.",
  },
  {
    q: "When can I use the grill after cleaning?",
    a: grateSchedulingNote,
  },
  {
    q: "What allergy information should I share?",
    a: "Please tell us if anyone in the household has an allergy to avocado oil, which we use for seasoning, or citrus, which is the base of our cleaner.",
  },
] as const;

function ContactActions({ className }: { className?: string }) {
  return (
    <div className={className ?? "sch-hero-actions"}>
      <a href={CALL_HREF} className="btn-prestige">
        Call {site.phoneDisplay}
      </a>
      <a href={TEXT_HREF} className="btn-outline-light">
        Text us
      </a>
      <a href={EMAIL_HREF} className="btn-outline-light">
        Email us
      </a>
    </div>
  );
}

export function WinterSchedulePage() {
  return (
    <div className="sch-page">
      <header className="sch-hero sch-winter-hero">
        <div className="sch-inner sch-hero-inner">
          <p className="eyebrow gold">Winter off-season</p>
          <h1>Online scheduling is paused for winter.</h1>
          <p className="sch-lede">
            During winter we schedule around the weather and group grills
            together, so we are not traveling for just one grill a day. Call,
            text, or email us and we will find a day that works.
          </p>
          <ContactActions />
          <div className="sch-winter-contact" aria-label="Phone and email">
            <p>
              <span>Phone</span>
              <a href={CALL_HREF}>{site.phoneDisplay}</a>
            </p>
            <p>
              <span>Email</span>
              <a href={`mailto:${site.email}`}>{site.emailDisplay}</a>
            </p>
            <p>
              <span>Hours</span>
              <strong>
                {site.hours.display}. {site.hours.callsAnswered}.
              </strong>
            </p>
          </div>
        </div>
      </header>

      <section className="sch-ways" aria-labelledby="sch-ways-title">
        <div className="sch-inner">
          <p className="eyebrow gold">Reach us directly</p>
          <h2 id="sch-ways-title">Three easy ways to schedule this winter</h2>
          <p className="sch-section-lede">
            Call, text, or email. We will confirm the visit and keep the day
            grouped with other grills nearby.
          </p>
          <div className="sch-ways-grid">
            {CONTACT_WAYS.map((way, index) => (
              <article key={way.title} className="sch-way-card">
                <p className="sch-way-badge">{way.badge}</p>
                <h3>{way.title}</h3>
                <p>{way.body}</p>
                <a
                  href={way.href}
                  className={
                    index === 0
                      ? "btn-prestige sch-way-cta"
                      : "btn-outline-light sch-way-cta"
                  }
                >
                  {way.cta}
                </a>
                <p className="sch-way-note">{way.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sch-need" aria-labelledby="sch-need-title">
        <div className="sch-inner">
          <p className="eyebrow gold">Help us schedule you quickly</p>
          <h2 id="sch-need-title">A few details are enough</h2>
          <p className="sch-section-lede">
            Send these when you call, text, or email. We can take it from there.
          </p>
          <div className="sch-need-grid">
            {HELP_DETAILS.map((item) => (
              <article key={item.n}>
                <span className="sch-step-n" aria-hidden="true">
                  {item.n}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="sch-heads-up">
            <p>
              <strong>Service notes:</strong> We clean any grill or smoker. We
              promote repairs for Weber, Traeger, and Green Mountain Grills.{" "}
              {grateSchedulingNote}
            </p>
            <p>
              No one needs to be home if we can reach the grill and a working
              outlet on the same side of the house. Please mention household
              allergies to avocado oil or citrus.
            </p>
          </div>
        </div>
      </section>

      <section className="sch-almost" aria-labelledby="sch-almost-title">
        <div className="sch-inner">
          <p className="eyebrow gold">What happens next</p>
          <h2 id="sch-almost-title">A simple winter visit, start to finish</h2>
          <p className="sch-section-lede">
            You reach us, we pick a weather-friendly day, and the grill is ready
            when we leave.
          </p>
          <ol className="sch-steps sch-winter-steps">
            {WINTER_STEPS.map((step) => (
              <li key={step.n}>
                <span className="sch-step-n" aria-hidden="true">
                  {step.n}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sch-faq" aria-labelledby="sch-faq-title" id="faq">
        <div className="sch-inner">
          <p className="eyebrow gold">Winter scheduling questions</p>
          <h2 id="sch-faq-title">Everything you need before you reach out</h2>
          <div className="sch-faq-list">
            {WINTER_SCHEDULE_FAQS.map((item) => (
              <details key={item.q} className="sch-faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span className="sch-faq-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sch-proof" aria-labelledby="sch-proof-title">
        <div className="sch-inner sch-proof-inner">
          <div>
            <p className="eyebrow gold">See what customers are saying</p>
            <h2 id="sch-proof-title">Rated outstanding across Omaha &amp; Lincoln</h2>
            <p>
              Real reviews from homeowners after deep cleans, maintenance visits,
              and repairs.
            </p>
            <a
              href={site.social.nicejob}
              className="btn-outline-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read NiceJob Reviews
            </a>
          </div>
          <div className="sch-proof-links">
            <Link href="/see-our-work">See our completed work →</Link>
            <Link href="/pricing">Review pricing →</Link>
            <Link href="/what-does-grill-cleaning-include">50-step process →</Link>
          </div>
        </div>
      </section>

      <section className="sch-closing" aria-labelledby="sch-closing-title">
        <div className="sch-inner sch-closing-inner">
          <h2 id="sch-closing-title">Ready to get on the winter schedule?</h2>
          <p>
            Call, text, or email us with your city, grill, and whether you need a
            cleaning, a repair, or both. There is no payment due when you
            schedule.
          </p>
          <ContactActions />
          <p className="sch-closing-phone">
            <a href={CALL_HREF}>{site.phoneDisplay}</a>
            {" · "}
            <a href={`mailto:${site.email}`}>{site.emailDisplay}</a>
          </p>
        </div>
      </section>
    </div>
  );
}
