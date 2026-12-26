import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const DUSTY_FAQS = [
  {
    q: "Why does my gas fireplace smell like burning dust?",
    a: "Summer dust, carpet fibers, cobwebs, and pet hair settle on the firebox exterior and in the lower blower compartment. The first burn heats that debris and the room smells dusty.",
  },
  {
    q: "Is a dusty first-burn smell the same as a gas leak?",
    a: "No. A dusty or musty burn-off odor is not the same as a rotten-egg mercaptan smell. If you smell rotten eggs, shut the unit off, leave the house, and call your gas utility.",
  },
  {
    q: "Will opening a window fix the dusty smell?",
    a: "Air can fade the odor for that evening. It does not remove the dust in the blower cavity. Gas fireplace blower cavity cleaning is what stops the smell from returning on the next first burns.",
  },
  {
    q: "When should a licensed gas technician inspect the fireplace?",
    a: "If the smell is chemical, sooty, or persistent after the dust has been cleaned, or if the unit will not light or stay lit, have a licensed gas technician inspect it before you keep running it.",
  },
] as const;

export function DustyBurnArticle() {
  return (
    <LearnArticleLayout
      title="Why Your Gas Fireplace Smells Dusty on the First Burn (And When to Call a Gas Tech)"
      currentHref="/learn/gas-fireplace-smells-dusty-first-burn"
      toc={[
        { id: "why-dusty", label: "Why the first burn smells dusty" },
        { id: "cleaning-helps", label: "How cleaning stops the smell" },
        { id: "gas-smell", label: "Dusty smell vs rotten-egg gas smell" },
        { id: "call-tech", label: "When to call a gas technician" },
      ]}
      faqs={DUSTY_FAQS}
      callout={
        <p>
          If the odor is dusty burn-off and the fireplace still lights,{" "}
          <Link href="/gas-fireplace-cleaning">gas fireplace cleaning</Link>{" "}
          includes blower-cavity vacuuming. A Refresh is $199 + tax.
        </p>
      }
    >
      <p>
        A gas fireplace smells like burning dust on the first November or
        December fire because the unit sat through a Nebraska summer. Dust,
        carpet fibers, cobwebs, and pet hair settle where you cannot see them.
        The first heat of the season burns that debris off. If the fireplace
        still lights and stays lit,{" "}
        <Link href="/gas-fireplace-cleaning">gas fireplace cleaning</Link> can
        clear the cavity. This guide also covers the smell that is not dust:
        rotten eggs, which means leave the house and call the gas utility.
      </p>

      <h2 id="why-dusty">Why the first burn smells dusty</h2>
      <p>
        From spring through fall, a fireplace often sits unused. Household dust
        does not stay on the mantel. It drifts into the lower blower and
        control compartment and onto the outside of the firebox. Pet hair and
        carpet fibers collect in the same places. None of that is visible from
        the sofa, so the fireplace can look fine until it runs.
      </p>
      <h3>The first-burn smell gas fireplace owners notice</h3>
      <p>
        When the burner lights, those surfaces heat up. The dust scorches and
        the room smells like burning dust or a musty heater. The gas fireplace
        smells dusty for the first burn or two, then the odor fades if the
        debris was light. A heavier buildup can smell on several evenings.
      </p>
      <h4>Why Nebraska homes notice it in late fall</h4>
      <p>
        The first cold stretch is when many fireplaces run for the first time
        since spring. That is why the smell shows up in November and December,
        not because the gas itself has changed.
      </p>

      <h2 id="cleaning-helps">How firebox and blower-cavity cleaning helps</h2>
      <p>
        Gas fireplace blower cavity cleaning removes the dust, cobwebs, and
        pet hair before they heat up again. A proper visit also vacuums the
        firebox floor and burner surface, then checks the glass and logs. The
        dusty smell is usually gone once that debris is out and the first
        clean burn has passed.
      </p>
      <p>
        Opening a window can make one evening more comfortable. It does not
        empty the blower compartment. A yearly cleaning is the usual way to
        keep that first-burn smell from coming back. See{" "}
        <Link href="/learn/how-often-to-clean-a-gas-fireplace">
          how often should you clean a gas fireplace
        </Link>
        . If the fireplace will not stay lit, read{" "}
        <Link href="/learn/gas-fireplace-cleaning-vs-licensed-repair">
          gas fireplace cleaning vs licensed repair
        </Link>
        . If you are also wondering whether this is a chimney job, read{" "}
        <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
          do gas fireplaces need a chimney sweep
        </Link>
        .
      </p>
      <h3>What the cleaning visit includes</h3>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes
        on site. Full Firebox Restoration is $269 + tax. Each additional gas
        fireplace on the same visit is $50 off, and a battery swap is $10.
        Pricing is flat for indoor, seasonal-room, and outdoor units. We serve
        Lincoln and Omaha.
      </p>
      <h5>Cosmetic cleaning only</h5>
      <p>
        We clean working gas fireplaces. We do not repair burners, valves, or
        ignition parts, and we do not sweep chimneys.
      </p>

      <h2 id="gas-smell">Dusty burn-off is not a rotten-egg smell</h2>
      <p>
        This distinction matters more than the cleaning. A dusty or musty
        burn-off odor is debris heating up. A rotten-egg smell is mercaptan,
        the odor added to natural gas so a leak can be noticed. Those are not
        the same problem.
      </p>
      <h3>If you smell rotten eggs</h3>
      <p>
        If you smell rotten eggs, shut the unit off immediately, leave the
        house, and call your gas utility. Do not light the fireplace again to
        see if the smell returns. Do not use switches or flames while you are
        deciding. Get out, then call.
      </p>
      <h6>Do not treat a gas smell as a cleaning issue</h6>
      <p>
        No amount of glass polishing or vacuuming makes a gas leak safe. The
        utility and a licensed gas technician handle that, not a cleaning
        visit.
      </p>

      <h2 id="call-tech">When a licensed gas technician should inspect first</h2>
      <p>
        Call a licensed gas technician before running the fireplace if the
        smell is chemical or sooty and does not match ordinary dust burn-off,
        if the odor persists after the cavity has been cleaned, or if the
        fireplace will not light or stay lit. Cleaning is the right next step
        only after the unit is working and the smell is the ordinary dusty
        first burn.
      </p>
      <p>
        If you are unsure which smell you have, do not keep testing the
        fireplace. A dusty odor after months of sitting idle is common. A
        rotten-egg odor is an emergency. Treat them differently.
      </p>
    </LearnArticleLayout>
  );
}
