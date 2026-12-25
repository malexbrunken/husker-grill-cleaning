import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const CHIMNEY_FAQS = [
  {
    q: "Do gas fireplaces need a chimney sweep?",
    a: "A working direct-vent or vented gas fireplace usually does not need a wood-burning chimney sweep. It does collect cloudy glass, dust, pet hair, and a flattened ember bed, which are cleaning jobs.",
  },
  {
    q: "When do I still need a chimney sweep?",
    a: "Call a CSIA chimney sweep for a wood-burning fireplace, a masonry flue obstruction, or a bird nest in a vented chimney. Those are not gas fireplace glass-cleaning jobs.",
  },
  {
    q: "When do I need a licensed gas technician?",
    a: "If the fireplace will not light or stay lit, or you smell rotten eggs, stop using it and get the right professional help. Cleaning comes after the unit is working safely.",
  },
  {
    q: "What does gas fireplace cleaning include instead?",
    a: "Glass polishing, blower-cavity vacuuming, log brushing and reset, and fresh ember wool. A Refresh is $199 + tax in Lincoln and Omaha.",
  },
] as const;

export function ChimneySweepArticle() {
  return (
    <LearnArticleLayout
      title="Do Gas Fireplaces Need a Chimney Sweep? What You Actually Need Instead"
      currentHref="/learn/do-gas-fireplaces-need-a-chimney-sweep"
      toc={[
        { id: "wood-vs-gas", label: "Wood fireplaces and creosote" },
        { id: "what-gas-collects", label: "What gas fireplaces actually collect" },
        { id: "when-sweep", label: "When you still need a sweep or gas tech" },
      ]}
      faqs={CHIMNEY_FAQS}
      callout={
        <p>
          For a working gas fireplace in our service area,{" "}
          <Link href="/gas-fireplace-cleaning">
            gas fireplace cleaning in Lincoln and Omaha
          </Link>{" "}
          is the visit that clears glass, dust, logs, and ember wool.
        </p>
      }
    >
      <p>
        Do gas fireplaces need a chimney sweep? A working direct-vent gas
        fireplace or a working vented gas log set usually does not need the
        same chimney sweep a wood-burning fireplace needs. What it does need
        is cleaning of the glass, firebox, and blower cavity. If that is the
        job in front of you,{" "}
        <Link href="/gas-fireplace-cleaning">
          gas fireplace cleaning in Lincoln and Omaha
        </Link>{" "}
        is the service we offer. This guide separates gas fireplace maintenance
        vs chimney sweep work so you book the right visit.
      </p>

      <h2 id="wood-vs-gas">Why wood-burning fireplaces need a chimney sweep</h2>
      <p>
        Wood fires leave creosote in the chimney. Creosote is combustible, and
        it builds up on the flue walls. That is why a wood-burning fireplace
        needs a CSIA chimney sweep. The sweep is inspecting and cleaning a
        chimney that carries smoke and creosote, not polishing a glass front.
      </p>
      <h3>Direct-vent gas fireplaces are a different system</h3>
      <p>
        A direct-vent gas fireplace is sealed behind ceramic glass. Combustion
        air comes from outside, and exhaust leaves through a dedicated vent.
        It does not dump wood smoke into a masonry chimney. Direct vent gas
        fireplace cleaning is about the sealed firebox, the glass, the logs,
        and the blower compartment.
      </p>
      <h4>Vented gas log sets</h4>
      <p>
        A working vented gas log set also does not build wood creosote. It can
        still collect dust and a dull ember bed. If the chimney that serves it
        has a nest or a blockage, that is a sweep or vent issue, not a glass
        polish.
      </p>

      <h2 id="what-gas-collects">What gas fireplaces actually accumulate</h2>
      <p>
        Working gas fireplaces collect a different set of problems. The glass
        turns cloudy. The lower blower cavity fills with dust, cobwebs, and
        pet hair. Rockwool ember beds flatten and stop glowing. Ceramic logs
        get bumped and can soot. Those are the reasons to schedule gas
        fireplace cleaning in Lincoln NE or gas fireplace cleaning in Omaha
        NE, not a routine wood-chimney sweep.
      </p>
      <h3>Cloudy ceramic glass</h3>
      <p>
        White haze on the ceramic pane is the most visible issue. It is a
        cleaning problem. It is not creosote.
      </p>
      <h3>Dusty blower cavities</h3>
      <p>
        Summer dust settles out of sight. The first burn of winter heats it
        and the room smells dusty. If that is the symptom you noticed, read{" "}
        <Link href="/learn/gas-fireplace-smells-dusty-first-burn">
          why a gas fireplace smells dusty on the first burn
        </Link>
        .
      </p>
      <h4>Logs and ember wool</h4>
      <p>
        Logs need a gentle dry brush and a reset to the manufacturer layout.
        Flattened rockwool needs to be replaced so the burner bed glows again.
      </p>
      <h5>What a Refresh covers</h5>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes.
        Full Firebox Restoration is $269 + tax when the metal walls are worn.
        Each additional unit on the same visit is $50 off. A battery swap is
        $10. Indoor, seasonal-room, and outdoor units use the same flat price.
      </p>

      <h2 id="when-sweep">When you do still need a chimney sweep or gas technician</h2>
      <p>
        Some problems are not cosmetic cleaning. A masonry flue obstruction, a
        bird nest in a vented chimney, or a wood-burning fireplace still calls
        for a chimney sweep. A fireplace that will not light or stay lit needs
        a licensed gas technician before anyone cleans it. We do not sweep
        chimneys, and we do not repair gas valves or ignition parts.
      </p>
      <h6>A simple way to choose</h6>
      <p>
        If the fireplace lights, stays lit, and looks cloudy or smells dusty
        on the first burn, start with cleaning. If it will not run, or the
        chimney itself is blocked, stop and call the trade that handles that
        failure. We serve the Lincoln and Omaha metros only.
      </p>
      <p>
        That split keeps a homeowner from paying for the wrong visit. A sweep
        is the right call when the chimney or a wood fire is the issue. A
        licensed gas technician is the right call when the fireplace will not
        light or stay lit. Cleaning is the right call when a working gas
        fireplace has cloudy glass, a dusty blower cavity, bumped logs, or a
        flat ember bed. Those cleaning visits use the same flat price indoors,
        in a seasonal room, or outdoors.
      </p>
    </LearnArticleLayout>
  );
}
