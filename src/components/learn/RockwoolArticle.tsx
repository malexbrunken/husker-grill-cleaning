import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const ROCKWOOL_FAQS = [
  {
    q: "What are gas fireplace glowing embers?",
    a: "They are ember wool, often called rockwool, placed along the burner bed. When the fireplace runs, the wool glows and gives the flame a warm base under the logs.",
  },
  {
    q: "Why do glowing embers go dull?",
    a: "Heat, dust, and time flatten the wool. It turns gray, packs down, and stops glowing the way a fresh layer does.",
  },
  {
    q: "Can I just fluff the old rockwool?",
    a: "Fluffing does not restore the glow once the wool is flattened and gray. Replacement is the step that changes the look of the flame.",
  },
  {
    q: "Is gas fireplace glowing embers replacement part of a refresh?",
    a: "Yes. Fresh glowing ember wool is included in the $199 + tax Gas Fireplace Refresh and in Full Firebox Restoration.",
  },
] as const;

export function RockwoolArticle() {
  return (
    <LearnArticleLayout
      title="Gas Fireplace Glowing Embers (Rockwool): Why They Dull & How Refreshing Them Changes the Flame"
      currentHref="/learn/glowing-embers-rockwool-gas-fireplace"
      toc={[
        { id: "what-they-are", label: "What glowing embers are" },
        { id: "why-dull", label: "Why they dull" },
        { id: "what-changes", label: "What a refresh changes" },
        { id: "included", label: "What the visit includes" },
      ]}
      faqs={ROCKWOOL_FAQS}
      callout={
        <p>
          Fresh rockwool is part of a{" "}
          <Link href="/gas-fireplace-cleaning">gas fireplace refresh</Link>,
          $199 + tax, for working units in Lincoln and Omaha.
        </p>
      }
    >
      <p>
        Gas fireplace glowing embers replacement is the small step that changes
        how the flame looks. The glowing material along the burner bed is ember
        wool, often called rockwool. Over time it flattens, turns gray, and
        stops lighting up. A{" "}
        <Link href="/gas-fireplace-cleaning">gas fireplace refresh</Link>{" "}
        replaces that wool as part of the $199 + tax visit. This guide explains
        why the embers dull and what a fresh layer does to the flame.
      </p>

      <h2 id="what-they-are">What glowing embers are</h2>
      <p>
        Glowing embers are not burning wood. They are a fiber placed on or
        along the burner so the gas flame lights the wool. The glow sits under
        and around the ceramic logs. When the wool is fresh, the firebox looks
        warmer even before the logs are the focus.
      </p>
      <h3>Rockwool and the burner bed</h3>
      <p>
        The wool belongs in the layout the fireplace was designed for. Too much
        wool, or wool piled where the manual does not call for it, can change
        the flame. A cleaning visit places a fresh layer where it belongs,
        then resets the logs.
      </p>
      <h4>Ember wool is not lava rock</h4>
      <p>
        Some fireplaces also use lava rock or vermiculite as ember-bed media.
        That media is renewed on a Full Firebox Restoration. Glowing wool is
        the material that lights up. Both can look tired, but they are not the
        same product.
      </p>

      <h2 id="why-dull">Why glowing embers dull</h2>
      <p>
        Heat works on the wool every time the fireplace runs. Dust settles on
        it while the unit sits. The fibers flatten and lose the loft that lets
        them glow. From the sofa, the bed looks gray and the flame looks
        thinner.
      </p>
      <h3>Dust makes it look worse</h3>
      <p>
        A dusty cavity and dull wool often show up together after a summer of
        sitting idle. Vacuuming helps the smell. It does not make flattened
        wool glow again. If the first burn also smells dusty, read{" "}
        <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
          why a gas fireplace smells dusty on the first burn
        </Link>
        .
      </p>
      <h5>Cloudy glass hides the change</h5>
      <p>
        White haze on the ceramic glass can hide a dull ember bed. After the
        glass is polished, the flat wool is easier to see. That is one reason
        glass cleaning and ember replacement belong on the same visit. For the
        haze itself, see{" "}
        <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
          cloudy gas fireplace glass
        </Link>
        .
      </p>

      <h2 id="what-changes">How refreshing the wool changes the flame</h2>
      <p>
        Fresh rockwool glows along the burner bed as soon as the test fire
        comes on. The logs sit above a warmer base, and the firebox looks
        finished instead of gray. Homeowners often notice this before they
        notice the wiped trim.
      </p>
      <h3>What does not change</h3>
      <p>
        New wool does not repair a burner, a valve, or an ignition problem. If
        the fireplace will not light or stay lit, a licensed gas technician
        comes first. Ember replacement is cosmetic cleaning on a working unit.
      </p>
      <h4>Do not substitute household fiber</h4>
      <p>
        Use ember wool meant for a gas fireplace. Do not pack the burner with
        random insulation or extra decorative material unless the manual calls
        for it.
      </p>
      <h6>A simple before-and-after check</h6>
      <p>
        With the fireplace off and cool, look at the burner bed. Gray, packed
        wool is the usual sign. After a refresh, the same bed should glow on
        the test fire.
      </p>

      <h2 id="included">What the visit includes</h2>
      <p>
        Gas fireplace glowing embers replacement is included in both packages.
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes.
        Full Firebox Restoration is $269 + tax and also renews standard lava
        rock or vermiculite. Each additional gas fireplace on the same visit is
        $50 off. A battery swap is $10. Indoor, seasonal-room, and outdoor
        units use the same flat price.
      </p>
      <p>
        If the firebox walls are also chalked, the restoration package is the
        better fit. Read{" "}
        <Link href="/learn/repainting-gas-fireplace-firebox-interior">
          whether you can paint the inside of a gas fireplace
        </Link>
        . We serve the Lincoln and Omaha metros and clean working units only.
      </p>
    </LearnArticleLayout>
  );
}
