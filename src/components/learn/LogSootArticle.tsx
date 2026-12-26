import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const LOG_SOOT_FAQS = [
  {
    q: "Why do misaligned gas fireplace logs cause soot?",
    a: "Ceramic logs are placed so the flame burns in the gaps. If a log is bumped into the flame path, the flame licks the ceramic and leaves black soot, which then marks the glass.",
  },
  {
    q: "Can I move the logs myself?",
    a: "Only if the fireplace is completely cool and your manual shows the layout. Do not guess. A wrong reset can put the flame back on the log.",
  },
  {
    q: "Does soot mean the fireplace is broken?",
    a: "Not always. Black soot on the glass often means a log is out of place or dirty. If the unit will not light or stay lit, that is a repair question, not a log reset.",
  },
  {
    q: "Is gas log cleaning part of a refresh?",
    a: "Yes. Gentle dry-brushing and a manufacturer-spec log reset are part of the $199 + tax Gas Fireplace Refresh.",
  },
] as const;

export function LogSootArticle() {
  return (
    <LearnArticleLayout
      title="Why Misaligned Gas Fireplace Logs Cause Black Soot on Your Glass"
      currentHref="/learn/gas-fireplace-log-placement-soot"
      toc={[
        { id: "why-soot", label: "Why placement matters" },
        { id: "how-it-happens", label: "How logs get bumped" },
        { id: "what-to-do", label: "What to do about soot" },
        { id: "cleaning", label: "What a cleaning visit does" },
      ]}
      faqs={LOG_SOOT_FAQS}
      callout={
        <p>
          If the glass is sooty and the logs look shifted,{" "}
          <Link href="/gas-fireplace-cleaning">gas log cleaning</Link> is part
          of a $199 + tax Refresh in Lincoln and Omaha.
        </p>
      }
    >
      <p>
        Gas fireplace log placement soot is a common reason a glass front turns
        black even when the fireplace still lights. Ceramic logs sit in a
        manufacturer layout so the flame rises through the gaps. If a log is
        bumped into that path, the flame licks the ceramic and leaves black
        soot. That soot then marks the glass.{" "}
        <Link href="/gas-fireplace-cleaning">Gas log cleaning</Link> brushes
        the logs and resets them to the layout before the test fire. This guide
        explains why placement matters and what to do when the glass is sooty.
      </p>

      <h2 id="why-soot">Why log placement matters</h2>
      <p>
        A gas fireplace is set up so the burner flame meets air and burns
        cleanly around the logs. The logs are not random decoration. Their
        position keeps the flame off the ceramic. When a log sits in the flame,
        the burn is incomplete at that spot and carbon marks the log, then the
        glass.
      </p>
      <h3>Soot is not the same as white haze</h3>
      <p>
        White haze is a mineral film. Black soot is carbon. The two can show up
        together, because a sooty flame also dirties the pane. If the glass is
        milky rather than black, start with{" "}
        <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
          cloudy gas fireplace glass
        </Link>
        . If the marks are black, look at the logs first.
      </p>
      <h4>What a clean flame looks like</h4>
      <p>
        After a correct reset, the flame should rise between the logs instead
        of washing across one face. The glass should stay clearer on the next
        burns, assuming the glass itself is also clean.
      </p>

      <h2 id="how-it-happens">How logs get bumped</h2>
      <p>
        Logs get moved during dusting, when someone reaches in to rearrange
        them, or after a previous cleaning that did not follow the manual.
        Pets, children, and a rushed glass removal can shift a log without
        anyone noticing until the next fire.
      </p>
      <h3>One shifted log is enough</h3>
      <p>
        You do not need a collapsed pile. One log turned a few inches into the
        flame path can soot the glass in a handful of evenings. The rest of the
        set can look fine.
      </p>
      <h5>Do not add extra logs or media</h5>
      <p>
        Extra ceramic pieces, household rocks, or piled ember wool can also put
        material in the flame. Use only the layout and media the fireplace was
        designed for.
      </p>

      <h2 id="what-to-do">What to do when the glass is sooty</h2>
      <p>
        Turn the fireplace off and let it cool completely. Look at the log
        layout against the manual if you have it. Do not wipe hot glass, and do
        not use Windex on ceramic fireplace glass. If you clean the glass
        yourself, use a non-ammonia ceramic cleaner on a cool pane. See{" "}
        <Link href="/learn/can-you-use-windex-on-fireplace-glass">
          can you use Windex on gas fireplace glass
        </Link>
        .
      </p>
      <h3>Brush gently</h3>
      <p>
        Ceramic logs can be dry-brushed gently. Do not soak them or scrub them
        with household chemicals. Brushing removes loose soot. It does not
        replace putting the log back where it belongs.
      </p>
      <h6>When not to keep running it</h6>
      <p>
        If the fireplace will not light or stay lit, stop and treat that as a
        repair question. Soot from a working unit is a cleaning issue. A unit
        that will not run is not.
      </p>

      <h2 id="cleaning">What a cleaning visit does</h2>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes.
        It includes gentle dry-brushing of the logs, a manufacturer-spec reset,
        glass polishing, and a basic on/off test fire. Full Firebox Restoration
        is $269 + tax when the firebox walls also need paint. Each additional
        gas fireplace on the same visit is $50 off. A battery swap is $10.
        Pricing is flat for indoor, seasonal-room, and outdoor units.
      </p>
      <p>
        We clean working direct-vent fireplaces and vented gas log sets in the
        Lincoln and Omaha metros. We do not repair burners or valves. If you
        are deciding how often to book that visit, read{" "}
        <Link href="/learn/how-often-to-clean-a-gas-fireplace">
          how often should you clean a gas fireplace
        </Link>
        .
      </p>
    </LearnArticleLayout>
  );
}
