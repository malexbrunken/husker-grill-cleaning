import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const VENT_FAQS = [
  {
    q: "What is the difference between a direct-vent fireplace and vented gas logs?",
    a: "A direct-vent gas fireplace is sealed behind ceramic glass and vents through a dedicated pipe. Vented gas logs sit in a fireplace that uses a chimney or vent, and the front is often open or has a screen rather than a sealed glass front.",
  },
  {
    q: "How can I tell which one I have?",
    a: "Look for a sealed glass front and a rating plate. A direct-vent unit is closed. Vented gas logs usually sit in an open firebox with a damper or chimney. The owner manual or the plate on the unit names the type.",
  },
  {
    q: "Do both types use the same cleaning packages?",
    a: "Yes. Working direct-vent fireplaces and working vented gas log sets use the same gas fireplace cleaning packages: $199 + tax Refresh or $269 + tax Restoration.",
  },
  {
    q: "Does a vented gas log set need a chimney sweep?",
    a: "A working gas log set does not build wood creosote. A blocked chimney or a nest is still a sweep or vent issue. Glass, dust, and logs are cleaning jobs.",
  },
] as const;

export function VentTypeArticle() {
  return (
    <LearnArticleLayout
      title="Direct-Vent Gas Fireplaces vs. Vented Gas Logs: How to Tell Which One You Have"
      currentHref="/learn/direct-vent-vs-vented-gas-logs-cleaning"
      toc={[
        { id: "two-types", label: "The two types" },
        { id: "how-to-tell", label: "How to tell which you have" },
        { id: "cleaning", label: "What cleaning looks like" },
        { id: "not-cleaning", label: "What is not a cleaning job" },
      ]}
      faqs={VENT_FAQS}
      callout={
        <p>
          Once you know the unit lights and stays lit, the{" "}
          <Link href="/gas-fireplace-cleaning">
            gas fireplace cleaning packages
          </Link>{" "}
          are the same for both types: $199 + tax Refresh or $269 + tax
          Restoration.
        </p>
      }
    >
      <p>
        Direct vent gas fireplace vs vented gas logs is the first question to
        settle before you schedule cleaning. A direct-vent gas fireplace is
        sealed behind ceramic glass. Vented gas logs sit in a firebox that uses
        a chimney or vent, often with a screen instead of a sealed front. Both
        can be cleaned when they are working. The{" "}
        <Link href="/gas-fireplace-cleaning">
          gas fireplace cleaning packages
        </Link>{" "}
        cover both. This guide shows how to tell which one you have and what
        that means for the visit.
      </p>

      <h2 id="two-types">The two types</h2>
      <p>
        A direct-vent fireplace takes combustion air from outside and sends
        exhaust back outside through a dedicated vent. The glass front is
        sealed. You see the flame through ceramic glass, and the room air is
        not the combustion air.
      </p>
      <h3>Vented gas logs</h3>
      <p>
        Vented gas logs are a burner and log set placed in a fireplace that
        vents through a chimney or approved vent. The front is often open, with
        a screen or doors that are not a sealed direct-vent pane. The logs
        still need a clean layout, and the firebox still collects dust.
      </p>
      <h4>Neither one is a wood fire</h4>
      <p>
        Both types burn gas. Neither builds wood creosote the way a
        wood-burning fireplace does. That is why the usual visit is cleaning,
        not a chimney sweep. If you are unsure whether a sweep is needed, read{" "}
        <Link href="/learn/do-gas-fireplaces-need-a-chimney-sweep">
          do gas fireplaces need a chimney sweep
        </Link>
        .
      </p>

      <h2 id="how-to-tell">How to tell which one you have</h2>
      <p>
        Start with the front. If the fireplace is closed by a glass panel that
        does not open for the flame to spill into the room, it is likely
        direct-vent. If you can see an open firebox, a damper, or a chimney
        throat above gas logs, it is likely a vented log set.
      </p>
      <h3>Check the rating plate or manual</h3>
      <p>
        The rating plate or owner manual names the model and the vent type.
        Brand names alone do not settle it. Heatilator, Heat & Glo, Mendota,
        Kozy Heat, Napoleon, Majestic, Montigo, Valor, and Regency all make
        units we may clean, but the model tells you whether the front is
        sealed.
      </p>
      <h4>A photo is enough when you schedule</h4>
      <p>
        If you cannot find the plate, send a photo of the front and the
        firebox. That is usually enough for us to tell a sealed glass unit from
        an open log set.
      </p>
      <h5>Outdoor and sunroom units</h5>
      <p>
        Outdoor gas fireplaces and four-season room units can be either type.
        The location does not change the cleaning price. Indoor, seasonal-room,
        and outdoor units use the same flat rate.
      </p>

      <h2 id="cleaning">What cleaning looks like for each type</h2>
      <p>
        A direct-vent visit includes removing the barrier screen and glass
        front, polishing the ceramic glass, vacuuming, brushing the logs, and
        replacing ember wool. A vented log set may not have a sealed glass
        front to polish, but the logs, burner area, and surrounding firebox
        still need cleaning if the unit is working.
      </p>
      <h3>Same packages</h3>
      <p>
        A Gas Fireplace Refresh is $199 + tax and takes about 60 to 75 minutes.
        Full Firebox Restoration is $269 + tax when metal walls need high-temp
        paint. Each additional unit on the same visit is $50 off. A battery
        swap is $10.
      </p>
      <h6>Working units only</h6>
      <p>
        We clean units that light and stay lit. If yours does not, read{" "}
        <Link href="/learn/gas-fireplace-cleaning-vs-licensed-repair">
          gas fireplace cleaning vs licensed repair
        </Link>{" "}
        before you book a cleaning.
      </p>

      <h2 id="not-cleaning">What is not a cleaning job</h2>
      <p>
        We do not install or alter gas lines, test pressure, or repair valves
        and ignition parts. We do not sweep wood chimneys. A bird nest or a
        blocked chimney on a vented unit is not a glass-polishing job. We serve
        the Lincoln and Omaha metros.
      </p>
      <p>
        If you know the type and the fireplace works, the next question is
        usually timing. Read{" "}
        <Link href="/learn/how-often-to-clean-a-gas-fireplace">
          how often should you clean a gas fireplace
        </Link>
        .
      </p>
    </LearnArticleLayout>
  );
}
