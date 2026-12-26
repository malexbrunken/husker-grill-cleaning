import Image from "next/image";
import Link from "next/link";
import { LEARN_GUIDES } from "@/lib/learn-guides";
import { site } from "@/lib/site";

const CALL_HREF = `tel:${site.phoneTel}`;
const TEXT_HREF = `sms:${site.phoneTel}`;
const EMAIL_HREF = "mailto:Info@HuskerGrillCleaning.com";

const SERVICE_CITIES = [
  "Lincoln",
  "Hickman",
  "Waverly",
  "Roca",
  "Seward",
  "Crete",
  "Omaha",
  "Gretna",
  "Papillion",
  "La Vista",
  "Bellevue",
  "Elkhorn",
  "Bennington",
  "Ralston",
  "Valley",
] as const;

const BRANDS = [
  "Heatilator",
  "Heat & Glo",
  "Mendota",
  "Kozy Heat",
  "Napoleon",
  "Majestic",
  "Montigo",
  "Valor",
  "Regency",
] as const;

const REFRESH_ITEMS = [
  "Hearth and floor drop-cloth protection",
  "Barrier screen and glass front removal",
  "Interior and exterior non-ammonia ceramic glass polishing",
  "HEPA vacuuming of the firebox floor, burner surface, and lower blower or control cavity",
  "Gentle dry-brushing of ceramic gas logs or media",
  "Fresh glowing ember wool (rockwool)",
  "Surround, louver, and trim wipe-down",
  "Manufacturer-spec log reset",
  "On/off test fire",
] as const;

const RESTORATION_EXTRAS = [
  "Full masking",
  "High-temp matte black repainting of worn or chalked metal firebox panels",
  "Fresh standard lava rock or vermiculite ember-bed media",
] as const;

export const GAS_FIREPLACE_FAQS = [
  {
    q: "Why is my gas fireplace glass turning cloudy or white?",
    a: "The white film is usually mineral haze and combustion residue baked onto the inside of the ceramic glass. It builds up as the fireplace runs, especially when the glass has not been cleaned with a product made for fireplace glass. A dry cloth often smears it. Gas fireplace glass cleaning removes that haze so the flame reads brighter and the firebox is easier to see.",
  },
  {
    q: "Can I use Windex or regular glass cleaner on gas fireplace glass?",
    a: "No. Ammonia cleaners such as Windex can etch ceramic fireplace glass and leave a permanent haze. Once the glass is etched, later polishing cannot fully undo it. We polish the glass with a non-ammonia fireplace glass cleaner made for that surface.",
  },
  {
    q: "Do I need a chimney sweep for a gas fireplace?",
    a: "A working direct-vent gas fireplace or vented gas log set usually needs glass, firebox, and ember-bed cleaning more than a wood-burning chimney sweep. The cloudy glass, dusty cavity, and flat ember bed are cleaning jobs. We do not sweep chimneys or flues. If the unit will not light or stay lit, a licensed gas technician should look at it first.",
  },
  {
    q: "How often should I schedule gas fireplace cleaning in Nebraska?",
    a: "Most homes do well with gas fireplace cleaning once a year, often before the first cold stretch. Nebraska summers leave dust in the blower cavity, and the first fall burns are when that dusty smell shows up. Units that run often, sit unused through a dusty summer, or have not been cleaned in several years may need a Full Firebox Restoration instead of a Refresh.",
  },
  {
    q: "Why does my gas fireplace smell dusty when I turn it on for winter?",
    a: "Dust, cobwebs, and pet hair settle in the lower blower and control cavity over the off-season. The first burns heat that debris and create the dusty smell. The fireplace can still be working normally. Vacuuming that compartment is part of both cleaning packages.",
  },
  {
    q: "Do you charge differently for seasonal-room or outdoor gas fireplaces?",
    a: "No. Indoor living-room fireplaces, four-season or sunroom fireplaces, and outdoor gas fireplaces use the same flat pricing. They take the same hands-on glass, log, ember, and firebox work. There is no separate outdoor discount or outdoor rate.",
  },
  {
    q: "What if my gas fireplace won't turn on or my pilot won't stay lit?",
    a: "That is outside our scope for now. Gas valve, thermocouple, thermopile, and ignition repairs, plus fireplaces that currently will not light or stay lit, need a licensed gas technician first. After the unit is working again, we can clean it.",
  },
  {
    q: "How long does a gas fireplace cleaning visit take?",
    a: "A Gas Fireplace Refresh is about 60 to 75 minutes on site. A Full Firebox Restoration is about 90 to 120 minutes on site, depending on the unit and how much masking and repainting the firebox needs. Additional fireplaces on the same visit add time, and the $50 multi-unit discount applies to each extra unit.",
  },
  {
    q: "Does replacing glowing ember wool actually make a noticeable difference?",
    a: "Yes. Fresh rockwool along the burner bed restores the glow that flattened, gray ember wool loses over time. It is a small step, and it is one of the changes homeowners notice as soon as the test fire comes on. Both packages include fresh glowing ember wool.",
  },
  {
    q: "How do I schedule gas fireplace cleaning this winter?",
    a: `Call or text ${site.phoneDisplay}, or email Info@HuskerGrillCleaning.com. Tell us your city, the fireplace brand if you know it, and whether you want a Refresh or a Full Firebox Restoration. A photo of the glass helps. Online scheduling is paused for winter, so we confirm the visit by phone, text, or email. Calls are answered 7 days a week.`,
  },
] as const;

function FaqGuideLink({ question }: { question: string }) {
  if (question.startsWith("Why is my gas fireplace glass")) {
    return (
      <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
        Why cloudy gas fireplace glass forms
      </Link>
    );
  }
  if (question.startsWith("Can I use Windex")) {
    return (
      <Link href="/learn/can-you-use-windex-on-fireplace-glass">
        Can you use Windex on gas fireplace glass?
      </Link>
    );
  }
  if (question.startsWith("Do I need a chimney sweep")) {
    return (
      <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
        Do gas fireplaces need a chimney sweep?
      </Link>
    );
  }
  if (question.startsWith("How often should I schedule")) {
    return (
      <Link href="/learn/how-often-to-clean-a-gas-fireplace">
        How often should you clean a gas fireplace?
      </Link>
    );
  }
  if (question.startsWith("Why does my gas fireplace smell dusty")) {
    return (
      <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
        Why a gas fireplace smells dusty on the first burn
      </Link>
    );
  }
  if (question.startsWith("Does replacing glowing ember wool")) {
    return (
      <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
        Gas fireplace glowing embers replacement
      </Link>
    );
  }
  if (question.startsWith("What if my gas fireplace won't turn on")) {
    return (
      <Link href="/learn/gas-fireplace-cleaning-vs-licensed-repair">
        Gas fireplace cleaning vs licensed repair
      </Link>
    );
  }
  return null;
}

function WinterActions() {
  return (
    <div className="gfp-actions">
      <a className="btn-prestige" href={CALL_HREF}>
        Call {site.phoneDisplay}
      </a>
      <a className="btn-outline-light" href={TEXT_HREF}>
        Text Us
      </a>
      <a className="btn-outline-light" href={EMAIL_HREF}>
        Email Us
      </a>
      <Link className="btn-outline-light" href="/schedule">
        Schedule details
      </Link>
    </div>
  );
}

export function GasFireplaceCleaningPage() {
  return (
    <article className="gfp-page">
      <header className="gfp-hero">
        <div className="gfp-inner gfp-hero-inner">
          <Image
            src="/brand/logo-square.webp"
            alt="Husker Grill Cleaning logo for gas fireplace cleaning in Lincoln and Omaha"
            width={72}
            height={72}
            className="gfp-logo"
          />
          <p className="eyebrow gold">
            <span>GAS FIREPLACE CLEANING · LINCOLN &amp; OMAHA, NE</span>
          </p>
          <h1>Gas Fireplace Cleaning in Lincoln &amp; Omaha, NE</h1>
          <p>
            Gas fireplace cleaning restores a clear view of the flame and a
            brighter burn without paying for a chimney sweep the fireplace does
            not need. Cloudy ceramic glass, dusty blower cavities, bumped gas
            logs, and flattened ember wool are cleaning problems on working
            fireplaces that still light and stay lit.
          </p>
          <p>
            We clean working direct-vent gas fireplaces and working vented gas
            log sets across the Lincoln and Omaha metros. Indoor, seasonal-room,
            and outdoor units use the same flat pricing. This winter, call,
            text, or email to schedule.
          </p>
          <WinterActions />
          <p className="gfp-trust">
            Starting at $199 + tax · 97 Five-Star Google Reviews · Locally Owned
            in Nebraska · Mon–Fri 9am–6pm, Calls Answered 7 Days
          </p>
        </div>
      </header>

      <section className="gfp-section gfp-pricing" aria-labelledby="gfp-packages-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Packages and pricing</p>
          <h2 id="gfp-packages-title">
            Gas Fireplace Cleaning Packages &amp; Transparent Pricing
          </h2>
          <p className="gfp-lede">
            The on-site floor is $199 + tax. Most homes start with a yearly{" "}
            <Link href="/learn/how-often-to-clean-a-gas-fireplace">
              Gas Fireplace Refresh
            </Link>
            . Indoor, four-season, and outdoor gas fireplaces use the same flat
            price.
          </p>

          <div className="gfp-package-grid">
            <article className="gfp-package">
              <p className="gfp-kicker">About 60–75 min on site</p>
              <h3>Gas Fireplace Refresh</h3>
              <p className="gfp-price">
                $199 <small>+ tax</small>
              </p>
              <p>
                For working direct-vent fireplaces and vented gas log sets.
              </p>
              <h4>What the Refresh includes</h4>
              <ul>
                {REFRESH_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Fresh rockwool is part of this visit. See{" "}
                <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
                  gas fireplace glowing embers replacement
                </Link>
                .
              </p>
            </article>

            <article className="gfp-package gfp-package-featured">
              <p className="gfp-kicker">About 90–120 min on site</p>
              <h3>Full Firebox Restoration</h3>
              <p className="gfp-price">
                $269 <small>+ tax</small>
              </p>
              <p>
                Everything in the Gas Fireplace Refresh, plus a tired firebox
                interior.
              </p>
              <h4>Added on a restoration</h4>
              <ul>
                {RESTORATION_EXTRAS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Upgraded decorative fire glass is quoted separately. Read{" "}
                <Link href="/learn/repainting-gas-fireplace-firebox-interior">
                  whether you can paint the inside of a gas fireplace
                </Link>
                .
              </p>
            </article>
          </div>

          <div className="gfp-addons">
            <h3>Add-ons and multi-unit discount</h3>
            <ul className="gfp-addon-list">
              <li>
                <strong>$50 off</strong> each additional gas fireplace on the
                same visit: $149 + tax Refresh / $219 + tax Restoration
              </li>
              <li>
                <strong>$10</strong> remote or receiver battery swap
              </li>
              <li>
                Flat pricing for indoor living-room, four-season or sunroom,
                and outdoor gas fireplaces
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-scope-quick-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Scope</p>
          <h2 id="gfp-scope-quick-title">Gas Fireplace Cleaning</h2>
          <p className="gfp-lede">
            Cosmetic cleaning for working direct-vent gas fireplaces and working
            vented gas log sets. We do not do gas-line work, valve or mechanical
            repairs, or wood chimney sweeping. If the fireplace will not light
            or stay lit, a licensed gas technician comes first.
          </p>
          <WinterActions />
          <p className="gfp-trust">
            (402) 672-6272 · Info@HuskerGrillCleaning.com · Mon–Fri 9am–6pm,
            calls answered 7 days
          </p>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-why-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Why cleaning still matters</p>
          <h2 id="gfp-why-title">
            Why Working Gas Fireplaces Still Need Professional Cleaning
          </h2>
          <p className="gfp-lede">
            A gas fireplace can light every evening and still look tired. Open
            a topic below for the detail. See{" "}
            <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
              do gas fireplaces need a chimney sweep
            </Link>
            .
          </p>

          <details className="gfp-accordion">
            <summary>
              <h3>Cloudy white mineral haze on ceramic glass</h3>
            </summary>
            <p>
              Ceramic fireplace glass collects a white mineral film and
              combustion haze on the fire side. Gas fireplace glass cleaning
              removes the barrier screen and glass front, then polishes both
              sides with a non-ammonia fireplace glass cleaner. Read{" "}
              <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
                why gas fireplace glass turns cloudy
              </Link>
              .
            </p>
            <h4>Why Windex and ammonia etch ceramic glass</h4>
            <p>
              Household glass cleaner is the wrong tool. Ammonia can etch
              ceramic fireplace glass and leave a haze that does not wipe off
              later. See{" "}
              <Link href="/learn/can-you-use-windex-on-fireplace-glass">
                can you use Windex on gas fireplace glass
              </Link>
              .
            </p>
            <h5>What a non-ammonia polish removes</h5>
            <p>
              A fireplace glass cleaner lifts the white mineral film and the
              baked-on haze without attacking the ceramic.
            </p>
            <h6>A clear view of the flame</h6>
            <p>
              After the polish, the logs, ember bed, and flame read the way the
              fireplace was meant to look from the sofa.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>Dust, cobwebs, and pet hair in the blower cavity</h3>
            </summary>
            <p>
              The lower blower and control compartment collects dust, cobwebs,
              and pet hair over a summer. The first burn heats that debris and
              the room smells dusty. HEPA-style vacuuming of the firebox floor,
              burner surface, and lower compartment is part of every visit. If
              that is the smell you noticed, read{" "}
              <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
                why a gas fireplace smells dusty on the first burn
              </Link>
              .
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>Bumped or misaligned gas logs and black soot</h3>
            </summary>
            <p>
              Ceramic gas logs sit in a manufacturer layout so the flame burns
              cleanly. A bumped log can leave black soot, which then marks the
              glass. Gas log cleaning is a gentle dry brush and a reset to that
              layout before the test fire. Read{" "}
              <Link href="/learn/gas-fireplace-log-placement-soot">
                why misaligned logs cause black soot
              </Link>
              .
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>Flattened rockwool ember beds and faded firebox walls</h3>
            </summary>
            <p>
              Glowing ember wool flattens, grays, and stops glowing. A refresh
              replaces it. Firebox walls can also chalk and fade. Restoration
              adds high-temp matte black paint and fresh standard ember-bed
              media. More on the glow is in{" "}
              <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
                gas fireplace glowing embers
              </Link>
              .
            </p>
          </details>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-process-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">On-site process</p>
          <h2 id="gfp-process-title">
            Our 6-Step Gas Fireplace Cleaning Process
          </h2>
          <p className="gfp-lede">
            Every visit follows the same order. Restoration adds masking,
            paint, and fresh ember-bed media after the glass and logs are
            handled.
          </p>

          <details className="gfp-accordion">
            <summary>
              <h3>1. Hearth and floor protection</h3>
            </summary>
            <p>
              Drop cloths go down on the floor and hearth so dust, glass
              cleaner, and ember media stay off the room.
            </p>
            <h4>Protecting the surround before the glass comes off</h4>
            <p>
              Louvers, trim, and the hearth edge are covered or wiped as we
              work.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>2. Barrier screen and glass front removal</h3>
            </summary>
            <p>
              The barrier screen and ceramic glass front come off so both sides
              of the glass and the firebox can be reached. Cleaning only the
              room side leaves the combustion haze in place.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>3. Ceramic glass polishing</h3>
            </summary>
            <h4>Interior and exterior gas fireplace glass cleaning</h4>
            <p>
              Both faces are polished with a non-ammonia fireplace glass
              cleaner. We do not use Windex or other ammonia cleaners.
            </p>
            <h5>Checking the pane before it goes back on</h5>
            <p>
              The glass is checked for remaining haze before it is reinstalled.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>4. Vacuuming the firebox and lower compartment</h3>
            </summary>
            <p>
              HEPA-style vacuuming covers the firebox floor, the burner
              surface, and the lower blower or control compartment before the
              logs go back.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>5. Gas log cleaning and ember wool</h3>
            </summary>
            <h4>Dry-brushing ceramic logs or decorative media</h4>
            <p>
              Logs or media are dry-brushed, and fresh glowing ember wool goes
              along the burner bed. On a restoration, worn firebox walls are
              masked and painted matte black. See{" "}
              <Link href="/learn/repainting-gas-fireplace-firebox-interior">
                high-temp firebox restoration
              </Link>
              .
            </p>
            <h6>Why the ember bed is replaced, not just fluffed</h6>
            <p>
              Flattened rockwool does not glow the way a fresh layer does.
              Replacing it is part of the refresh.
            </p>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>6. Manufacturer-spec log reset and final burn check</h3>
            </summary>
            <p>
              Logs go back in the manufacturer layout, the glass and screen are
              reinstalled, and we run a basic on/off test fire. The test fire
              is not a gas-pressure test and it is not a repair. If soot was
              the reason for the visit, see{" "}
              <Link href="/learn/gas-fireplace-log-placement-soot">
                gas fireplace log placement and soot
              </Link>
              .
            </p>
          </details>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-scope-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Brands and boundaries</p>
          <h2 id="gfp-scope-title">Scope &amp; Supported Brands</h2>
          <p className="gfp-lede">
            Working direct-vent and vented gas fireplaces only. No gas-line
            work, valve or mechanical repairs, or wood chimney sweeping. If you
            are not sure which unit you have, read{" "}
            <Link href="/learn/direct-vent-vs-vented-gas-logs-cleaning">
              direct-vent gas fireplaces vs vented gas logs
            </Link>
            . If the fireplace will not light, see{" "}
            <Link href="/learn/gas-fireplace-cleaning-vs-licensed-repair">
              gas fireplace cleaning vs licensed repair
            </Link>
            .
          </p>

          <details className="gfp-accordion">
            <summary>
              <h3>What we service</h3>
            </summary>
            <p>
              Working direct-vent gas fireplaces with a sealed glass front, and
              working vented gas log sets, on natural gas or propane. Indoor,
              seasonal-room, and outdoor units are included. The unit needs to
              light and stay lit before we clean it.
            </p>
            <h4>Supported brands</h4>
            <h5>Common makes we clean</h5>
            <ul className="gfp-brands">
              {BRANDS.map((brand) => (
                <li key={brand}>
                  <h6>{brand}</h6>
                </li>
              ))}
            </ul>
          </details>

          <details className="gfp-accordion">
            <summary>
              <h3>Outside our scope (for now)</h3>
            </summary>
            <ul>
              <li>Gas-line installation or alterations, and pressure or manometer testing</li>
              <li>Gas valve, thermocouple, thermopile, or mechanical ignition repairs</li>
              <li>Fireplaces that currently will not light or stay lit</li>
              <li>Wood-burning fireplace or chimney and flue sweeping</li>
              <li>Certified real-estate Level 1, Level 2, or Level 3 chimney safety inspections</li>
            </ul>
          </details>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-local-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Local service</p>
          <h2 id="gfp-local-title">
            Why Lincoln &amp; Omaha Homeowners Choose Husker Grill Cleaning
          </h2>
          <p className="gfp-lede">
            Locally owned in Nebraska, with 97 five-star Google reviews, flat
            pricing, drop-cloth standards, and winter route grouping. We serve
            the Lincoln and Omaha metros, including {SERVICE_CITIES.join(", ")}.
          </p>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-faq-title" id="faq">
        <div className="gfp-inner">
          <p className="eyebrow gold">Common questions</p>
          <h2 id="gfp-faq-title">Gas Fireplace Cleaning FAQs</h2>
          <div className="gfp-faq-list">
            {GAS_FIREPLACE_FAQS.map((item) => (
              <details key={item.q} className="gfp-accordion">
                <summary>
                  <h3>{item.q}</h3>
                </summary>
                <p>
                  {item.a} <FaqGuideLink question={item.q} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-guides-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Care guides</p>
          <h2 id="gfp-guides-title">Gas Fireplace Care Guides</h2>
          <p className="gfp-lede">
            Ten live guides. The full set is on the{" "}
            <Link href="/learn/fireplace">Learn hub</Link>.
          </p>
          <div className="gfp-guide-grid">
            {LEARN_GUIDES.map((guide) => (
              <Link key={guide.href} href={guide.href} className="gfp-guide-card">
                <strong>{guide.shortTitle}</strong>
                <span>{guide.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gfp-closing" aria-labelledby="gfp-closing-title">
        <div className="gfp-inner gfp-closing-inner">
          <h2 id="gfp-closing-title">
            Call, text a photo, or email to schedule gas fireplace cleaning
          </h2>
          <p>
            Tell us your city, the fireplace brand if you know it, and whether
            you want a $199 + tax Refresh or a $269 + tax Full Firebox
            Restoration. Online scheduling is paused for winter. Calls are
            answered 7 days a week, and weekday hours are Mon–Fri 9am–6pm.
          </p>
          <WinterActions />
          <p className="gfp-closing-contact">
            <a href={CALL_HREF}>{site.phoneDisplay}</a>
            {" · "}
            <a href={EMAIL_HREF}>Info@HuskerGrillCleaning.com</a>
          </p>
        </div>
      </section>
    </article>
  );
}
