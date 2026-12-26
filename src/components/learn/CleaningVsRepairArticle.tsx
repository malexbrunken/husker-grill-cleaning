import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const REPAIR_FAQS = [
  {
    q: "What is the difference between gas fireplace cleaning and repair?",
    a: "Cleaning is cosmetic work on a fireplace that already lights and stays lit: glass, dust, logs, ember wool, and a worn firebox. Repair is gas-line, valve, ignition, or no-light work, and that needs a licensed gas technician.",
  },
  {
    q: "Can cleaning fix a fireplace that will not light?",
    a: "No. If the fireplace will not light or stay lit, have a licensed gas technician restore it first. Cleaning comes after it is working.",
  },
  {
    q: "Is a dusty first-burn smell a repair?",
    a: "Usually not. A dusty smell after the fireplace sits unused is often debris heating up. A rotten-egg smell is different: shut the unit off, leave the house, and call your gas utility.",
  },
  {
    q: "What does cleaning cost once the fireplace is working?",
    a: "A Gas Fireplace Refresh is $199 + tax. Full Firebox Restoration is $269 + tax. Each additional unit on the same visit is $50 off, and a battery swap is $10.",
  },
] as const;

export function CleaningVsRepairArticle() {
  return (
    <LearnArticleLayout
      title="Gas Fireplace Cleaning vs. Licensed Gas Repair: Which Service Do You Need?"
      currentHref="/learn/gas-fireplace-cleaning-vs-licensed-repair"
      toc={[
        { id: "split", label: "The split" },
        { id: "cleaning", label: "When cleaning is the right visit" },
        { id: "repair", label: "When a licensed technician comes first" },
        { id: "safety", label: "Safety smells" },
      ]}
      faqs={REPAIR_FAQS}
      callout={
        <p>
          If the fireplace lights and stays lit,{" "}
          <Link href="/gas-fireplace-cleaning">
            gas fireplace cleaning in Lincoln and Omaha
          </Link>{" "}
          is the cosmetic visit. A Refresh is $199 + tax.
        </p>
      }
    >
      <p>
        Gas fireplace cleaning vs repair is the choice that keeps the wrong
        crew from being booked. Cleaning is for a working fireplace: cloudy
        glass, dust, bumped logs, flat ember wool, or a chalked firebox.
        Repair is for gas lines, valves, ignition parts, and a fireplace that
        will not light or stay lit. If the unit works and only looks or smells
        dirty,{" "}
        <Link href="/gas-fireplace-cleaning">
          gas fireplace cleaning in Lincoln and Omaha
        </Link>{" "}
        is the service we offer. This guide separates the two so you call the
        right person.
      </p>

      <h2 id="split">The split</h2>
      <p>
        We do cosmetic cleaning on working direct-vent gas fireplaces and
        working vented gas log sets. We do not install or alter gas lines, test
        pressure, or repair valves, thermocouples, thermopiles, or mechanical
        ignition. Those jobs need a licensed gas technician.
      </p>
      <h3>Working is the first test</h3>
      <p>
        If the fireplace lights and stays lit, and the complaint is glass,
        dust, soot, or a tired firebox, start with cleaning. If it will not
        light, will not stay lit, or the pilot will not hold, stop and call a
        licensed gas technician. Cleaning cannot make a failed ignition safe.
      </p>
      <h4>A battery swap is not a repair</h4>
      <p>
        A remote or receiver battery swap is a $10 add-on. It is not a
        diagnosis of a gas valve or an ignition module. If new batteries do
        not restore normal operation, the next call is a licensed technician.
      </p>

      <h2 id="cleaning">When cleaning is the right visit</h2>
      <p>
        Book cleaning when the glass is cloudy, the first burn smells dusty,
        the logs are sooty, the ember bed is flat, or the firebox walls are
        chalked. Those are the problems a Refresh or Restoration is built for.
      </p>
      <h3>What the packages cover</h3>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes.
        Full Firebox Restoration is $269 + tax and takes about 90 to 120
        minutes. Each additional gas fireplace on the same visit is $50 off.
        Pricing is flat for indoor, seasonal-room, and outdoor units.
      </p>
      <h5>Dusty smell vs a broken unit</h5>
      <p>
        A dusty first-burn smell on a fireplace that lights is usually debris,
        not a failed valve. Read{" "}
        <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
          why a gas fireplace smells dusty on the first burn
        </Link>
        . If the same fireplace will not stay lit, that is no longer a cleaning
        question.
      </p>

      <h2 id="repair">When a licensed technician comes first</h2>
      <p>
        Call a licensed gas technician before cleaning if the fireplace will
        not light or stay lit, if you suspect a gas leak, or if a chemical or
        sooty smell persists and does not match ordinary dust burn-off. We do
        not take those jobs.
      </p>
      <h3>After the repair</h3>
      <p>
        Once a technician has the fireplace working again, cleaning can follow.
        A unit that just had ignition work can still have cloudy glass and a
        dusty cavity. Those are separate visits.
      </p>
      <h4>Not a chimney sweep either</h4>
      <p>
        A wood-burning fireplace, a blocked chimney, or a nest in a vent is
        also not our cleaning visit. See{" "}
        <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
          do gas fireplaces need a chimney sweep
        </Link>
        .
      </p>
      <h6>Tell us what the fireplace is doing</h6>
      <p>
        When you call, say whether it lights and stays lit. That one detail
        decides whether we can schedule cleaning or whether you need a
        licensed technician first.
      </p>

      <h2 id="safety">Safety smells</h2>
      <p>
        A dusty or musty burn-off odor is not the same as a rotten-egg smell.
        If you smell rotten eggs, shut the unit off immediately, leave the
        house, and call your gas utility. Do not book a cleaning to chase that
        smell.
      </p>
      <p>
        We serve the Lincoln and Omaha metros. If the fireplace works and the
        issue is cosmetic, call, text, or email to schedule. If it does not
        work, get the licensed repair first.
      </p>
    </LearnArticleLayout>
  );
}
