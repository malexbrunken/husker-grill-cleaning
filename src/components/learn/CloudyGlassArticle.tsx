import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const CLOUDY_GLASS_FAQS = [
  {
    q: "Why is the haze white instead of sooty?",
    a: "Combustion minerals and household compounds bake into a milky film on hot ceramic glass. Soot is darker and often means a log is out of place. White haze is the more common cloudy gas fireplace glass problem.",
  },
  {
    q: "Can I clean the glass while the fireplace is still warm?",
    a: "No. Wait until the ceramic glass is completely cool. Cleaner on hot glass can streak, and the pane is unsafe to handle.",
  },
  {
    q: "Will a dry cloth remove white haze on gas fireplace glass?",
    a: "Usually not. A dry cloth smears the film. Use a non-ammonia ceramic fireplace glass cleaner on cool glass.",
  },
  {
    q: "When should I book a professional refresh?",
    a: "Book a refresh when the haze is baked on, the glass front is hard to remove, or the logs and ember bed also need attention. A Gas Fireplace Refresh is $199 + tax.",
  },
] as const;

export function CloudyGlassArticle() {
  return (
    <LearnArticleLayout
      title="Why Is My Gas Fireplace Glass Cloudy? How White Haze Forms & How to Remove It"
      currentHref="/learn/cloudy-gas-fireplace-glass-white-haze"
      toc={[
        { id: "how-haze-forms", label: "How the white haze forms" },
        { id: "why-waiting-hurts", label: "Why waiting makes it harder" },
        { id: "safe-cleaning", label: "Safe cool-glass cleaning" },
        { id: "when-to-book", label: "When to book a refresh" },
      ]}
      faqs={CLOUDY_GLASS_FAQS}
      callout={
        <p>
          If the haze is baked on, or the glass front is awkward to remove,{" "}
          <Link href="/gas-fireplace-cleaning">gas fireplace glass cleaning</Link>{" "}
          is part of a $199 + tax Refresh in Lincoln and Omaha.
        </p>
      }
    >
      <p>
        Cloudy gas fireplace glass is usually a milky white film on the inside
        of the ceramic pane, not ordinary dust. The flame looks dull, the logs
        look gray, and wiping the room side of the glass does almost nothing.
        If you want the pane cleared as part of a full visit,{" "}
        <Link href="/gas-fireplace-cleaning">gas fireplace glass cleaning</Link>{" "}
        is included in our Lincoln and Omaha service. This guide covers how the
        haze forms and how to clean gas fireplace glass safely at home.
      </p>

      <h2 id="how-haze-forms">How white haze forms on ceramic glass</h2>
      <p>
        Ceramic fireplace glass runs much hotter than a window. While the unit
        burns, minerals and compounds in the firebox can bake onto that hot
        surface. Over a season the film turns from a light veil into a cloudy
        white haze that blocks the view of the flame.
      </p>
      <h3>Combustion minerals and sulphur compounds</h3>
      <p>
        Burning gas is clean compared with wood, but it is not residue-free.
        Combustion minerals and sulphur compounds can leave a pale deposit on
        the fire side of the glass. The deposit is thin at first. After many
        burns it reads as a uniform white haze.
      </p>
      <h3>Candles, air fresheners, and humidifiers</h3>
      <p>
        Scented candles and air fresheners put oils and fragrance compounds
        into the room air. A hard-water humidifier adds minerals to that air.
        When the fireplace is running, some of that material reaches the hot
        glass and bakes in beside the combustion film. Homes that burn candles
        near the fireplace often see cloudy gas fireplace glass sooner.
      </p>
      <h4>Why the room side can still look clean</h4>
      <p>
        Most of the film sits on the fire side. Cleaning only the outside of
        the pane leaves the haze in place. That is why the glass has to come
        off, or at least be reached from the firebox side, before the view
        really clears.
      </p>

      <h2 id="why-waiting-hurts">Why waiting too long makes it harder to lift</h2>
      <p>
        A light film can often be polished off. A film that has baked through
        several heating seasons is harder. Each cycle adds another layer, and
        the deposit bonds more tightly to the ceramic. Waiting also lets soot
        from a bumped log mix with the white haze, so the pane looks both
        milky and gray.
      </p>
      <p>
        The longer the haze sits, the more tempting it is to scrub harder or
        reach for a household spray. Hard scrubbing can scratch ceramic glass.
        Ammonia cleaners can etch it. Both mistakes are harder to undo than
        the original haze. If you are unsure whether the pane is etched or
        just filmed, read{" "}
        <Link href="/learn/can-you-use-windex-on-fireplace-glass">
          can you use Windex on gas fireplace glass
        </Link>
        .
      </p>

      <h2 id="safe-cleaning">Safe steps for cleaning cool ceramic glass</h2>
      <p>
        Clean gas fireplace glass only when the fireplace has been off long
        enough for the pane to be completely cool. Never spray hot glass.
      </p>
      <h3>What to use</h3>
      <p>
        Use a dedicated non-ammonia ceramic fireplace glass cleaner. Do not use
        Windex or another ammonia glass cleaner. Ammonia residue can bake in
        on the next heating cycle and permanently cloud the ceramic.
      </p>
      <h4>A simple cool-glass routine</h4>
      <ol>
        <li>Turn the fireplace off and let the glass cool completely.</li>
        <li>Remove the barrier screen and glass front only if your manual allows it and you can do it safely.</li>
        <li>Apply the non-ammonia cleaner to a soft cloth, not as a heavy spray across the room.</li>
        <li>Polish the fire side first, then the room side.</li>
        <li>Wipe dry and check the pane in daylight before you reinstall it.</li>
      </ol>
      <h5>What not to do</h5>
      <p>
        Do not use abrasive pads, oven cleaner, or razor blades unless the
        fireplace manual specifically allows a tool for that model. Do not
        soak the glass. Do not clean it while anyone could bump a hot surround.
      </p>
      <h6>When the haze does not lift</h6>
      <p>
        If a careful cool-glass cleaning still leaves a white film, the deposit
        may be baked on, or the glass may already be etched. Stop scrubbing.
        More force will not restore etched ceramic.
      </p>

      <h2 id="when-to-book">When to book a professional refresh</h2>
      <p>
        Book a professional visit when the glass front is difficult to remove,
        the haze returns quickly, or the logs, ember bed, and blower cavity
        also need attention. A Gas Fireplace Refresh is $199 + tax and takes
        about 60 to 75 minutes on site. Full Firebox Restoration is $269 + tax
        when the firebox walls are worn. Each additional gas fireplace on the
        same visit is $50 off, and a remote or receiver battery swap is $10.
        Pricing is the same for indoor, seasonal-room, and outdoor units.
      </p>
      <p>
        We clean working gas fireplaces only. If the unit will not light or
        stay lit, a licensed gas technician should look at it first. We serve
        the Lincoln and Omaha metros. If the ember bed also looks gray, fresh
        wool is part of the same refresh. See{" "}
        <Link href="/learn/glowing-embers-rockwool-gas-fireplace">
          gas fireplace glowing embers replacement
        </Link>
        . If the marks on the glass are black rather than white, read{" "}
        <Link href="/learn/gas-fireplace-log-placement-soot">
          why misaligned logs cause black soot
        </Link>
        .
      </p>
    </LearnArticleLayout>
  );
}
