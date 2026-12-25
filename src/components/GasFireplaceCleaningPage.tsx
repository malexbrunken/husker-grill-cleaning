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
  "Drop-cloth protection for the floor and hearth",
  "Barrier screen and glass front removal",
  "Interior and exterior ceramic glass polishing with non-ammonia fireplace glass cleaner",
  "HEPA-style vacuuming of the firebox floor, burner surface, and lower blower or control compartment",
  "Gentle dry-brushing of ceramic gas logs or decorative media",
  "Fresh glowing ember wool along the burner bed",
  "Surround, louver, and trim wipe-down",
  "Logs reset to the manufacturer layout",
  "Basic on/off test fire",
] as const;

const RESTORATION_EXTRAS = [
  "Full masking of the surround and glass opening",
  "High-temp matte black repainting of worn or chalked metal firebox walls",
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
  if (question.startsWith("Why does my gas fireplace smell dusty")) {
    return (
      <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
        Why a gas fireplace smells dusty on the first burn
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
            logs, and flattened ember wool are cleaning problems. They show up
            on working fireplaces that still light and stay lit.
          </p>
          <p>
            We clean working direct-vent gas fireplaces and working vented gas
            log sets in living rooms, four-season rooms, and outdoor spaces
            across the Lincoln and Omaha metros. Indoor, seasonal-room, and
            outdoor units use the same flat pricing because they take the same
            hands-on work. This winter, call, text, or email to schedule. A
            photo of the glass is useful, and so is the brand name if you can
            find it on the rating plate or the owner manual.
          </p>
          <WinterActions />
          <p className="gfp-trust">
            Starting at $199 + tax · 97 Five-Star Google Reviews · Locally Owned
            in Nebraska · Mon–Fri 9am–6pm, Calls Answered 7 Days
          </p>
        </div>
      </header>

      <section className="gfp-section" aria-labelledby="gfp-why-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Why cleaning still matters</p>
          <h2 id="gfp-why-title">
            Why Working Gas Fireplaces Still Need Professional Cleaning
          </h2>
          <p className="gfp-lede">
            A gas fireplace can light every evening and still look tired. The
            glass clouds, the first burn of the season smells dusty, the logs
            sit a little off their marks, and the ember bed goes flat. Those
            are the problems gas fireplace cleaning is built to fix. None of
            them require a chimney sweep, and none of them mean the fireplace
            has stopped working. They are the ordinary wear of a unit that
            burns gas behind ceramic glass. See{" "}
            <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
              do gas fireplaces need a chimney sweep
            </Link>{" "}
            for the difference.
          </p>

          <div className="gfp-block">
            <h3>Cloudy white mineral haze on ceramic glass</h3>
            <p>
              Ceramic fireplace glass collects a white mineral film and
              combustion haze on the fire side. From the room, the flame looks
              dull and the logs look gray even when the burner is healthy. The
              film is not ordinary household dust. It is residue from
              combustion and minerals that bake onto the glass as the fireplace
              runs, and a dry cloth usually smears it instead of lifting it.
            </p>
            <p>
              Gas fireplace glass cleaning is the step that brings the view
              back. We remove the barrier screen and glass front, then polish
              the interior and exterior with a non-ammonia fireplace glass
              cleaner. Homeowners often notice the difference before the logs
              are even reset, because the flame finally shows through a clear
              pane instead of a milky one. For how that white film forms, read{" "}
              <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
                why gas fireplace glass turns cloudy
              </Link>
              .
            </p>
            <h4>Why Windex and ammonia etch ceramic glass</h4>
            <p>
              Household glass cleaner is the wrong tool for this surface.
              Ammonia can etch ceramic fireplace glass and leave a haze that
              does not wipe off later. Once that etch is in the glass, polishing
              cannot fully undo it. That is why a well-meant weekend cleaning
              with household glass spray can make the pane look worse by the
              next heating season. If the glass already looks permanently
              cloudy after an ammonia cleaner, tell us when you schedule so we
              can set expectations before the visit. The short answer is in{" "}
              <Link href="/learn/can-you-use-windex-on-fireplace-glass">
                can you use Windex on gas fireplace glass
              </Link>
              .
            </p>
            <h5>What a non-ammonia polish removes</h5>
            <p>
              A fireplace glass cleaner lifts the white mineral film and the
              baked-on haze without attacking the ceramic. The goal is a clear
              pane, not a scratched one.
            </p>
            <h6>A clear view of the flame</h6>
            <p>
              After the polish, the logs, ember bed, and flame read the way the
              fireplace was meant to look from the sofa.
            </p>
          </div>

          <div className="gfp-block">
            <h3>Dust, cobwebs, and pet hair in the blower cavity</h3>
            <p>
              The lower blower and control compartment sits under the firebox,
              out of sight. Over a summer it collects dust, cobwebs, and pet
              hair. The first time the fireplace runs in the fall, that debris
              heats up and the room smells dusty. People often assume the smell
              means the fireplace is failing. In many working units it is just
              the first heat of the season burning off what settled while the
              fireplace sat unused.
            </p>
            <p>
              HEPA-style vacuuming of the firebox floor, burner surface, and
              lower compartment is part of every visit, including a gas
              fireplace refresh. We do not open gas valves or adjust the
              burner. We remove the loose debris that a household vacuum and a
              quick wipe of the glass never reach. If the first burn smells
              dusty, read{" "}
              <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
                why a gas fireplace smells dusty on the first burn
              </Link>
              .
            </p>
          </div>

          <div className="gfp-block">
            <h3>Bumped or misaligned gas logs and black soot</h3>
            <p>
              Ceramic gas logs are placed in a manufacturer layout so the flame
              burns cleanly between them. If a log is bumped during dusting or
              a previous cleaning, the flame can lick the ceramic and leave
              black soot. That soot then marks the glass again, so a cloudy
              pane and a sooty log often show up together.
            </p>
            <p>
              Gas log cleaning includes gentle dry-brushing, then a reset to
              the manufacturer layout before the test fire. We do not soak
              ceramic logs or scrub them with household chemicals. The goal is
              to lift loose dust and put each log back where the flame pattern
              expects it to sit.
            </p>
          </div>

          <div className="gfp-block">
            <h3>Flattened rockwool ember beds and faded firebox walls</h3>
            <p>
              Glowing ember wool, often called rockwool, sits along the burner
              bed and lights up when the fireplace runs. Over time it flattens,
              grays, and stops glowing. The fireplace can still heat the room,
              but the bed looks tired and the flame loses the warm base that
              makes the logs look finished.
            </p>
            <p>
              Firebox walls can also chalk and fade to a dull gray, especially
              on older units or fireplaces that have gone years without a
              cleaning. A refresh replaces the ember wool. Firebox restoration
              adds high-temp matte black paint and fresh standard ember-bed
              media when the interior needs more than a wipe-down.
            </p>
          </div>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-packages-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Flat pricing</p>
          <h2 id="gfp-packages-title">
            Gas Fireplace Cleaning Packages &amp; Transparent Pricing
          </h2>
          <p className="gfp-lede">
            The on-site floor is $199 + tax. Indoor living-room fireplaces,
            four-season or sunroom fireplaces, and outdoor gas fireplaces all
            use the same flat pricing. There is no separate outdoor rate,
            because outdoor units still need the same glass, log, ember, and
            firebox work.
          </p>

          <div className="gfp-compare">
            <div>
              <h3>Refresh or restoration</h3>
              <p>
                Choose the Gas Fireplace Refresh when the glass is cloudy, the
                cavity is dusty, and the logs and ember bed need a reset. It is
                the yearly visit for a working fireplace that still lights and
                stays lit. Choose Full Firebox Restoration when the metal walls
                are worn or chalked, the unit is older, it has been five or
                more years since the last clean, or the home is going on the
                market and the firebox should look finished, not just wiped.
              </p>
            </div>
            <div>
              <h3>Same price in every room</h3>
              <p>
                A sunroom fireplace and an outdoor gas fireplace are not a
                lighter job. The glass still has to come off, the logs still
                have to be brushed and reset, and the ember bed still has to be
                renewed. Outdoor units also collect dust and weather film, and
                seasonal rooms sit unused for months. That is why the price
                does not change by location in the home or yard.
              </p>
            </div>
          </div>

          <div className="gfp-package-grid">
            <article className="gfp-package">
              <p className="gfp-kicker">About 60–75 min on site</p>
              <h3>Gas Fireplace Refresh — $199 + tax</h3>
              <h4>What the Refresh includes</h4>
              <h5>Glass, vacuuming, logs, and ember wool</h5>
              <p>
                The refresh is the yearly gas fireplace cleaning visit for a
                working unit that still lights and stays lit. It covers the
                glass, the cavity, the logs, and the ember wool, then ends with
                a basic on/off test fire so you can see the flame before we
                leave.
              </p>
              <ul>
                {REFRESH_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h6>On-site time for a Refresh</h6>
              <p>
                Plan on about 60 to 75 minutes on site for one fireplace,
                including the basic on/off test fire. The time covers drop
                cloths, glass removal, polishing, vacuuming, log brushing,
                ember wool, the reset, and the wipe-down. It does not include
                gas repairs, because those are outside our scope.
              </p>
            </article>

            <article className="gfp-package gfp-package-featured">
              <p className="gfp-kicker">About 90–120 min on site</p>
              <h3>Full Firebox Restoration — $269 + tax</h3>
              <h4>Everything in the Refresh, plus the firebox</h4>
              <p>
                Full Firebox Restoration includes every Refresh step, then goes
                further on a tired interior. The extra time is the masking,
                the matte black paint on worn metal walls, and the fresh
                standard ember-bed media.
              </p>
              <ul>
                {RESTORATION_EXTRAS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h5>When restoration is the better fit</h5>
              <p>
                It is the better fit for older units, fireplaces that have gone
                five or more years since the last clean, and homes going on the
                market. Upgraded decorative fire glass is quoted separately.
                Standard lava rock or vermiculite is included.
              </p>
              <h6>On-site time for restoration</h6>
              <p>
                Plan on about 90 to 120 minutes on site, depending on masking
                and how much of the firebox wall needs paint. The paint is
                high-temp matte black, chosen for worn or chalked metal walls.
                Decorative fire glass is not included in the $269 price and is
                quoted separately if you want that upgrade instead of standard
                lava rock or vermiculite.
              </p>
            </article>
          </div>

          <div className="gfp-addons">
            <h3>Multi-unit discount and battery swap</h3>
              <p>
                Each additional gas fireplace on the same visit is $50 off: $149
                + tax for an additional Refresh, or $219 + tax for an additional
                Full Firebox Restoration. A remote or receiver battery swap is
                $10. If a home has a living-room fireplace and a sunroom or
                outdoor unit, booking them together is the practical way to
                use that discount.
              </p>
          </div>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-process-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">On-site process</p>
          <h2 id="gfp-process-title">
            Our 6-Step Gas Fireplace Cleaning Process
          </h2>
          <p className="gfp-lede">
            Every gas fireplace cleaning visit follows the same order, whether
            the unit is in a living room, a sunroom, or an outdoor wall. The
            steps below are the Refresh. Restoration adds masking, paint, and
            fresh ember-bed media after the glass and logs are handled. We keep
            the order the same so the glass is clean before it goes back on,
            the logs are reset before the test fire, and the room is protected
            from the first drop cloth to the last wipe-down.
          </p>
          <ol className="gfp-steps">
            <li>
              <h3>1. Hearth and floor protection</h3>
              <p>
                We start with drop cloths on the floor and hearth so dust,
                glass cleaner, and ember media stay off the room. This is the
                same indoor standard we use in finished living spaces. A
                fireplace cleaning should not leave grit on the carpet or a
                film on the hearth stone.
              </p>
              <h4>Protecting the surround before the glass comes off</h4>
              <p>
                Louvers, trim, and the hearth edge are covered or wiped as we
                work, so the cleaning does not trade a cloudy fireplace for a
                dusty mantel. Outdoor and sunroom units get the same protection
                where the floor or pad needs it, because ember media and glass
                cleaner should stay on the cloth, not on the surrounding
                surface.
              </p>
            </li>
            <li>
              <h3>2. Barrier screen and glass front removal</h3>
              <p>
                The barrier screen and ceramic glass front come off so both
                sides of the glass and the firebox can be reached. We set the
                glass where it will not get bumped. Cleaning only the room side
                of the pane leaves the combustion haze in place, which is why
                the front has to come off.
              </p>
            </li>
            <li>
              <h3>3. Ceramic glass polishing</h3>
              <h4>Interior and exterior gas fireplace glass cleaning</h4>
              <p>
                Both faces of the ceramic glass are polished with a
                non-ammonia fireplace glass cleaner. That removes the white
                mineral film and combustion haze. We do not use Windex or
                other ammonia cleaners on this glass.
              </p>
              <h5>Checking the pane before it goes back on</h5>
              <p>
                The glass is checked for remaining haze before it is
                reinstalled. A clear pane is the point of the visit.
              </p>
            </li>
            <li>
              <h3>4. Vacuuming the firebox and lower compartment</h3>
              <p>
                HEPA-style vacuuming covers the firebox floor, the burner
                surface, and the lower blower or control compartment. That is
                where dust, cobwebs, and pet hair collect and cause the first
                dusty smell of the season. We vacuum those areas before the
                logs go back, so the test fire is not heating a pile of debris.
              </p>
            </li>
            <li>
              <h3>5. Gas log cleaning and ember wool</h3>
              <h4>Dry-brushing ceramic logs or decorative media</h4>
              <p>
                Ceramic gas logs or decorative media are dry-brushed gently.
                Fresh glowing ember wool goes along the burner bed. On a
                restoration, worn firebox walls are masked and painted matte
                black, and standard lava rock or vermiculite is renewed.
              </p>
              <h6>Why the ember bed is replaced, not just fluffed</h6>
              <p>
                Flattened rockwool does not glow the way a fresh layer does.
                Replacing it is part of the refresh, not an extra.
              </p>
            </li>
            <li>
              <h3>6. Manufacturer-spec log reset and final burn check</h3>
              <p>
                Logs go back in the manufacturer layout, the glass and screen
                are reinstalled, and we run a basic on/off test fire. The
                surround, louvers, and trim get a final wipe-down before we
                leave. The test fire is a check that the fireplace still lights
                and that the flame looks even after the logs are reset. It is
                not a gas-pressure test and it is not a repair. If the unit
                will not light, we stop and tell you a licensed gas technician
                needs to look at it.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-scope-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Scope and brands</p>
          <h2 id="gfp-scope-title">Gas Fireplace Cleaning</h2>
          <p className="gfp-lede">
            Gas fireplace cleaning on this page means cleaning a working unit.
            We do not install gas lines, repair ignition parts, or sweep
            chimneys. The two columns below are the current boundary. Staying
            inside that boundary keeps the visit focused on glass, logs, ember
            media, and the firebox, which is the work a homeowner can see and
            smell after the first burn of the season.
          </p>
          <div className="gfp-scope-grid">
            <div>
              <h3>What we service</h3>
              <p>
                Working direct-vent gas fireplaces with a sealed glass front,
                and working vented gas log sets, on natural gas or propane.
                That includes indoor fireplaces, seasonal-room fireplaces, and
                outdoor gas fireplaces. The unit needs to light and stay lit
                before we clean it. If it will not, a licensed gas technician
                comes first.
              </p>
              <h4>Supported brands</h4>
              <h5>Common makes we clean</h5>
              <p>
                If your fireplace is a working unit from one of these brands,
                or a similar direct-vent or vented log set, we can usually
                clean it.
              </p>
              <ul className="gfp-brands">
                {BRANDS.map((brand) => (
                  <li key={brand}>
                    <h6>{brand}</h6>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Outside our scope (for now)</h3>
              <ul>
                <li>Gas-line installation or alterations, and pressure or manometer testing</li>
                <li>Gas valve, thermocouple, thermopile, or mechanical ignition repairs</li>
                <li>Fireplaces that currently will not light or stay lit, which need a licensed gas technician first</li>
                <li>Wood-burning fireplace or chimney and flue sweeping</li>
                <li>Certified real-estate Level 1, Level 2, or Level 3 chimney safety inspections</li>
              </ul>
              <p>
                If the fireplace will not light, have a licensed gas technician
                restore operation first. Once it is working, we can schedule
                the cleaning. We also do not perform certified real-estate
                chimney inspections. A home sale may still benefit from a
                cleaner firebox and clearer glass, which is one reason Full
                Firebox Restoration is listed for homes going on the market,
                but that cleaning is not a Level 1, Level 2, or Level 3
                inspection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-local-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Local service</p>
          <h2 id="gfp-local-title">
            Why Lincoln &amp; Omaha Homeowners Choose Husker Grill Cleaning &amp;
            Service Area
          </h2>
          <p className="gfp-lede">
            Husker Grill Cleaning is locally owned in Nebraska. Homeowners call
            us for gas fireplace cleaning in Lincoln NE and gas fireplace
            cleaning in Omaha NE because the price is flat, the glass work is
            specific to ceramic fireplace glass, and the visit is scheduled
            around the winter route. The same crew that cleans grills across
            these metros now offers this fireplace cleaning as a separate
            service, with its own packages and its own scope.
          </p>
          <div className="gfp-local-grid">
            <div>
              <h3>Locally owned, with 97 five-star Google reviews</h3>
              <p>
                The Google rating on this site is 97 five-star reviews. We are
                a local crew, not a national chimney franchise, and the work on
                this page is cleaning, not a licensed gas repair. Homeowners
                in Lincoln and Omaha call because they want the glass clear and
                the first burn of winter to smell clean, without booking a
                service the fireplace does not need.
              </p>
            </div>
            <div>
              <h3>Transparent flat pricing</h3>
              <p>
                The Refresh is $199 + tax. Full Firebox Restoration is $269 +
                tax. Additional units on the same visit are $50 off. The price
                does not change for a sunroom or an outdoor fireplace. You know
                the package price before we arrive, and the only common add-on
                on the menu is a $10 remote or receiver battery swap.
              </p>
            </div>
            <div>
              <h3>Indoor drop-cloth standards</h3>
              <p>
                Living-room and sunroom visits start with floor and hearth
                protection. The goal is a cleaner fireplace and a room that
                looks the same when we leave, aside from the glass.
              </p>
            </div>
            <div>
              <h3>Winter route grouping</h3>
              <p>
                During winter we schedule around the weather and group nearby
                visits so we are not traveling for just one stop a day. Call,
                text, or email and we will offer a day that fits the route.
                Tell us if the fireplace is indoors, in a seasonal room, or
                outdoors, and whether anyone in the home will be there to let
                us in.
              </p>
            </div>
          </div>
          <h3>Service area</h3>
          <p>
            We provide gas fireplace cleaning across the Lincoln and Omaha
            metros. The price is the same in each of these communities, and
            winter visits are grouped by area when the route allows. We serve:
          </p>
          <ul className="gfp-cities">
            {SERVICE_CITIES.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
          <p className="gfp-lede">
            Before the visit, clear a path to the fireplace and move anything
            sitting on the hearth that you do not want handled. You do not need
            to remove the glass or the logs yourself. If the fireplace is in a
            finished room, we bring the drop cloths. If it is outdoors, tell us
            whether the unit is under a cover or open to the weather, because
            that changes how we stage the glass while we work. We still need
            the fireplace to light for the final check. If it will not light or
            stay lit, we will ask you to have a licensed gas technician restore
            it before we schedule the cleaning.
          </p>
          <p className="gfp-lede">
            A useful first message includes the city, whether the fireplace is
            a sealed direct-vent unit or a vented gas log set, natural gas or
            propane if you know it, and whether the glass looks white, the
            first burn smells dusty, or the firebox walls look chalked. Those
            details tell us whether a Refresh is enough or whether Full Firebox
            Restoration is the better package. They also help us group the
            winter route without a long back-and-forth.
          </p>
        </div>
      </section>

      <section className="gfp-section gfp-section-alt" aria-labelledby="gfp-faq-title" id="faq">
        <div className="gfp-inner">
          <p className="eyebrow gold">Common questions</p>
          <h2 id="gfp-faq-title">Gas Fireplace Cleaning FAQs</h2>
          <p className="gfp-lede">
            These are the questions we hear most often before a winter visit:
            cloudy glass, household cleaners, chimney sweeps, timing, dusty
            first burns, outdoor pricing, units that will not light, visit
            length, ember wool, and how to schedule while online booking is
            paused.
          </p>
          <div className="gfp-faq-list">
            {GAS_FIREPLACE_FAQS.map((item) => (
              <article key={item.q} className="gfp-faq-item">
                <h3>{item.q}</h3>
                <p>
                  {item.a} <FaqGuideLink question={item.q} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gfp-section" aria-labelledby="gfp-guides-title">
        <div className="gfp-inner">
          <p className="eyebrow gold">Care guides</p>
          <h2 id="gfp-guides-title">Gas Fireplace Care Guides</h2>
          <p className="gfp-lede">
            These guides answer the questions that usually come up before a
            cleaning visit. The full set is on the{" "}
            <Link href="/learn">Learn hub</Link>.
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
            Restoration. A photo of the glass and firebox helps us see the haze
            and the ember bed before we arrive. Online scheduling is paused for
            winter, so we confirm the visit directly. Calls are answered 7 days
            a week, and weekday hours are Mon–Fri 9am–6pm.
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
