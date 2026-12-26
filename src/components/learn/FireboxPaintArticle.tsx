import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const PAINT_FAQS = [
  {
    q: "Can you paint the inside of a gas fireplace?",
    a: "Worn metal firebox panels can be repainted with high-temp matte black paint made for that heat. Ordinary wall paint is the wrong product. We do this as part of Full Firebox Restoration.",
  },
  {
    q: "Is paint inside of gas fireplace walls a DIY job?",
    a: "It is easy to use the wrong paint or to paint over dust and a dirty burner area. The restoration visit masks the surround, cleans first, and uses high-temp paint on the metal panels.",
  },
  {
    q: "Does every fireplace need the firebox painted?",
    a: "No. If the walls are still sound and the issue is glass, dust, logs, or ember wool, a $199 + tax Refresh is enough. Paint is for worn or chalked metal.",
  },
  {
    q: "What does Full Firebox Restoration cost?",
    a: "Full Firebox Restoration is $269 + tax and takes about 90 to 120 minutes on site. It includes the Refresh, plus masking, high-temp paint, and fresh standard ember-bed media.",
  },
] as const;

export function FireboxPaintArticle() {
  return (
    <LearnArticleLayout
      title="Can You Paint the Inside of a Gas Fireplace? High-Temp Firebox Restoration Explained"
      currentHref="/learn/repainting-gas-fireplace-firebox-interior"
      toc={[
        { id: "short-answer", label: "The short answer" },
        { id: "when-paint", label: "When the firebox needs paint" },
        { id: "how-we-do-it", label: "How restoration is done" },
        { id: "when-refresh", label: "When a refresh is enough" },
      ]}
      faqs={PAINT_FAQS}
      callout={
        <p>
          If the metal walls are chalked or gray,{" "}
          <Link href="/gas-fireplace-cleaning">Full Firebox Restoration</Link>{" "}
          is $269 + tax and includes the full refresh first.
        </p>
      }
    >
      <p>
        Can you paint the inside of a gas fireplace? Yes, when the metal
        firebox panels are worn, and only with high-temp paint meant for that
        heat. Ordinary wall paint is the wrong product. Paint inside of gas
        fireplace walls is part of our{" "}
        <Link href="/gas-fireplace-cleaning">Full Firebox Restoration</Link>,
        $269 + tax, for working units in Lincoln and Omaha. This guide covers
        when paint helps, how the restoration is done, and when a refresh is
        enough.
      </p>

      <h2 id="short-answer">The short answer</h2>
      <p>
        Metal firebox walls can fade, chalk, and turn a dull gray after years
        of heat. High-temp matte black paint restores that interior so the
        logs and flame sit against a dark background again. The paint has to
        be rated for fireplace heat. Household paint can smoke, peel, or fail
        the first time the unit runs.
      </p>
      <h3>Cosmetic restoration, not a repair</h3>
      <p>
        Repainting the firebox does not fix a gas valve, a thermocouple, or a
        fireplace that will not light. Those jobs need a licensed gas
        technician. We paint working units as part of a cleaning and
        restoration visit.
      </p>
      <h4>Why the glass still comes off</h4>
      <p>
        The firebox cannot be cleaned and painted properly with the glass
        front in the way. Restoration includes the same glass removal and
        non-ammonia polish as a refresh.
      </p>

      <h2 id="when-paint">When the firebox needs paint</h2>
      <p>
        Paint is the right step when the metal panels are worn or chalked, the
        unit is older, or it has been five or more years since the last clean
        and the interior looks tired. Homes going on the market sometimes
        choose restoration so the firebox looks finished, not just wiped.
      </p>
      <h3>Chalky or gray walls</h3>
      <p>
        Run a cool, dry look at the back and side panels. If the finish rubs
        off as gray dust, or the black has faded unevenly, paint is more
        useful than another wipe-down.
      </p>
      <h5>Ember media often looks tired too</h5>
      <p>
        A faded firebox often sits above flattened ember wool and dull media.
        Restoration renews standard lava rock or vermiculite. Upgraded
        decorative fire glass is quoted separately. Fresh glow is covered in{" "}
        <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
          gas fireplace glowing embers replacement
        </Link>
        .
      </p>

      <h2 id="how-we-do-it">How high-temp firebox restoration is done</h2>
      <p>
        Full Firebox Restoration starts with everything in the Gas Fireplace
        Refresh: drop cloths, glass removal, non-ammonia polishing, vacuuming,
        log brushing, fresh rockwool, and a log reset. Then the surround and
        glass opening are masked, and worn metal panels are painted high-temp
        matte black.
      </p>
      <h3>Masking comes before paint</h3>
      <p>
        Masking keeps paint off the glass opening, the surround, and the
        parts that should stay clean. The panels are prepared so the new coat
        is not sitting on loose chalk and dust.
      </p>
      <h4>Time on site</h4>
      <p>
        Plan on about 90 to 120 minutes, depending on masking and how much of
        the firebox wall needs paint. A refresh alone is about 60 to 75
        minutes.
      </p>
      <h6>After the paint</h6>
      <p>
        The logs go back in the manufacturer layout, fresh standard media is
        placed, and we run a basic on/off test fire. The test fire checks that
        the working fireplace still lights. It is not a gas-pressure test.
      </p>

      <h2 id="when-refresh">When a refresh is enough</h2>
      <p>
        If the firebox walls still look sound and the problems are cloudy
        glass, a dusty cavity, sooty logs, or flat ember wool, book the $199 +
        tax Refresh. Paint is not required to clear the glass or stop a dusty
        first burn. For timing, read{" "}
        <Link href="/learn/how-often-to-clean-a-gas-fireplace">
          how often should you clean a gas fireplace
        </Link>
        .
      </p>
      <p>
        Each additional gas fireplace on the same visit is $50 off: $149 + tax
        Refresh / $219 + tax Restoration. A battery swap is $10. Pricing is
        flat for indoor, seasonal-room, and outdoor units. We serve Lincoln
        and Omaha, and we do not sweep chimneys or repair gas components.
      </p>
    </LearnArticleLayout>
  );
}
