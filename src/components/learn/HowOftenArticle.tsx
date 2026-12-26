import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const HOW_OFTEN_FAQS = [
  {
    q: "How often should you clean a gas fireplace?",
    a: "Most Nebraska homes do well with gas fireplace cleaning once a year, often before the first cold stretch. Heavy use, pets, or several years without a cleaning can mean the unit needs more than a light wipe.",
  },
  {
    q: "Is once a year enough if the fireplace still lights?",
    a: "Often yes, if the glass is only lightly filmed and the blower cavity is not packed with dust. A fireplace that still lights can still have cloudy glass, a dusty cavity, and flat ember wool.",
  },
  {
    q: "When is a restoration better than a yearly refresh?",
    a: "Choose Full Firebox Restoration when the metal walls are worn or chalked, the unit is older, or it has been five or more years since the last clean. Restoration is $269 + tax.",
  },
  {
    q: "Does an outdoor or sunroom fireplace need cleaning on the same schedule?",
    a: "Yes. Those units collect dust and weather film too, and they use the same flat pricing as a living-room fireplace.",
  },
] as const;

export function HowOftenArticle() {
  return (
    <LearnArticleLayout
      title="How Often Should You Clean a Gas Fireplace in Nebraska?"
      currentHref="/learn/how-often-to-clean-a-gas-fireplace"
      toc={[
        { id: "yearly", label: "The yearly rhythm" },
        { id: "nebraska", label: "What Nebraska seasons do to the unit" },
        { id: "signs", label: "Signs it is time sooner" },
        { id: "which-package", label: "Refresh or restoration" },
      ]}
      faqs={HOW_OFTEN_FAQS}
      callout={
        <p>
          If the glass is cloudy or the first burn smells dusty, a{" "}
          <Link href="/gas-fireplace-cleaning">Gas Fireplace Refresh</Link> is
          $199 + tax and takes about 60 to 75 minutes on site.
        </p>
      }
    >
      <p>
        How often should you clean a gas fireplace? For most homes in Lincoln
        and Omaha, once a year is the practical answer. The fireplace can still
        light and still need cleaning. A yearly{" "}
        <Link href="/gas-fireplace-cleaning">Gas Fireplace Refresh</Link> clears
        the glass, the blower cavity, the logs, and the ember bed before winter
        use picks up. This guide covers the yearly rhythm, the signs that a
        unit needs attention sooner, and when a restoration is the better
        package.
      </p>

      <h2 id="yearly">The yearly rhythm</h2>
      <p>
        A working gas fireplace does not build wood creosote, so the schedule
        is not a chimney-sweep calendar. It is a cleaning calendar. Glass haze,
        dust, and flattened ember wool build slowly. Waiting several years
        makes the film harder to lift and the firebox look tired.
      </p>
      <h3>Why once a year fits most homes</h3>
      <p>
        One cleaning before the heating season resets the parts you see and
        smell. The glass is clear for winter evenings. The first burn is less
        likely to smell like dust. The ember bed glows again. That is the job
        of a refresh, not a repair.
      </p>
      <h4>What a yearly visit is not</h4>
      <p>
        A yearly cleaning is not a gas-line inspection, a valve repair, or a
        wood chimney sweep. If the fireplace will not light or stay lit, a
        licensed gas technician comes first. Cleaning comes after the unit is
        working.
      </p>

      <h2 id="nebraska">What Nebraska seasons do to the unit</h2>
      <p>
        Nebraska summers leave a fireplace sitting unused while household dust
        keeps moving. By November, the blower cavity can hold dust, cobwebs,
        and pet hair even if the glass looked acceptable in the spring. The
        first cold stretch is when that buildup shows up as a dusty smell. If
        that is what you noticed, read{" "}
        <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
          why a gas fireplace smells dusty on the first burn
        </Link>
        .
      </p>
      <h3>Winter use adds glass film</h3>
      <p>
        Once the fireplace runs regularly, combustion minerals bake onto the
        ceramic glass. A unit that ran hard last winter can start the next
        season with a white haze. Cleaning before that season, or early in it,
        keeps the view clear.
      </p>
      <h5>Sunrooms and outdoor units</h5>
      <p>
        A four-season room or outdoor gas fireplace follows the same schedule.
        Those units still collect dust and film, and they take the same
        hands-on work. The price does not change by location.
      </p>

      <h2 id="signs">Signs it is time sooner than next year</h2>
      <p>
        Do not wait for the calendar if the glass is already milky, the first
        burn smells dusty, the logs look sooty, or the ember bed no longer
        glows. Those are cleaning signs. They do not mean the fireplace has
        failed.
      </p>
      <h3>Pets, candles, and heavy use</h3>
      <p>
        Homes with pets often see the blower cavity fill faster. Candles and
        humidifiers can speed up glass haze. A fireplace that runs most winter
        evenings may want attention sooner than a unit used a few times a
        month.
      </p>
      <h4>Several years without a cleaning</h4>
      <p>
        If it has been five or more years, or you cannot remember the last
        cleaning, start by looking at the glass and the firebox walls. A
        refresh may still be enough. Worn, chalked metal walls point toward
        restoration.
      </p>
      <h6>A quick look before you call</h6>
      <p>
        With the fireplace off and cool, look at the glass, the glow of the
        ember bed, and whether the first burn smells dusty. A photo of the
        glass helps when you schedule.
      </p>

      <h2 id="which-package">Refresh or restoration</h2>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes
        on site. It covers drop cloths, glass removal and non-ammonia
        polishing, vacuuming, log brushing, fresh rockwool, a log reset, and a
        test fire. Full Firebox Restoration is $269 + tax and takes about 90 to
        120 minutes. It adds masking, high-temp matte black paint on worn
        panels, and fresh standard ember-bed media.
      </p>
      <p>
        Each additional gas fireplace on the same visit is $50 off: $149 + tax
        for a Refresh, or $219 + tax for a Restoration. A remote or receiver
        battery swap is $10. We clean working units only, in the Lincoln and
        Omaha metros.
      </p>
      <p>
        If you are deciding between the two packages because the ember bed
        looks dull, read{" "}
        <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
          gas fireplace glowing embers replacement
        </Link>
        . Fresh rockwool is included in both packages. Paint is the restoration
        step.
      </p>
    </LearnArticleLayout>
  );
}
