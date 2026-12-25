import Link from "next/link";
import { LearnArticleLayout } from "@/components/LearnArticleLayout";

export const WINDEX_FAQS = [
  {
    q: "Can you use Windex on gas fireplace glass?",
    a: "No. Windex contains ammonia. On high-temp ceramic fireplace glass, ammonia residue can bake in on the next heating cycle and leave a permanent cloudy etch.",
  },
  {
    q: "What is the best cleaner for gas fireplace glass?",
    a: "A dedicated ammonia-free ceramic fireplace glass cleaner, used on completely cool glass. Do not use household window spray.",
  },
  {
    q: "What if I already used Windex once?",
    a: "Let the glass cool, clean off any remaining residue with an ammonia-free fireplace glass cleaner, and do not use Windex again. Watch the next few burns. If the pane stays milky, the ceramic may already be etched.",
  },
  {
    q: "What if Windex was used repeatedly?",
    a: "Repeated ammonia cleaning can permanently etch ceramic fireplace glass. Polishing may improve the film, but etched glass often cannot be restored to clear. Stop using ammonia cleaners.",
  },
] as const;

export function WindexArticle() {
  return (
    <LearnArticleLayout
      title="Can You Use Windex on Gas Fireplace Glass? (Why Ammonia Ruins Ceramic Glass)"
      currentHref="/learn/can-you-use-windex-on-fireplace-glass"
      toc={[
        { id: "short-answer", label: "The short answer" },
        { id: "ceramic-vs-window", label: "Ceramic glass vs window glass" },
        { id: "how-ammonia-etches", label: "How ammonia etches the pane" },
        { id: "what-to-use", label: "What to use instead" },
        { id: "already-used", label: "If Windex was already used" },
      ]}
      faqs={WINDEX_FAQS}
      callout={
        <p>
          If the glass is already cloudy, or you would rather not remove the
          front yourself,{" "}
          <Link href="/gas-fireplace-cleaning">
            professional gas fireplace cleaning
          </Link>{" "}
          uses a non-ammonia ceramic glass cleaner on a cool pane.
        </p>
      }
    >
      <p>
        Can you use Windex on gas fireplace glass? No. Windex is an ammonia
        fireplace glass cleaner only in the sense that people reach for it out
        of habit. It is a window cleaner. Gas fireplace glass is high-temp
        ceramic, and ammonia can ruin that surface. If the pane is already
        hazy and you want it handled on a service visit,{" "}
        <Link href="/gas-fireplace-cleaning">
          professional gas fireplace cleaning
        </Link>{" "}
        is available in Lincoln and Omaha. The rest of this guide explains why
        the answer is no, and what to use instead.
      </p>

      <h2 id="short-answer">The short answer is no</h2>
      <p>
        Do not spray Windex, or any other ammonia glass cleaner, on gas
        fireplace glass. The bottle is made for ordinary windows at room
        temperature. A fireplace pane sits in front of a burner and gets hot
        enough to bake cleaner residue into the surface. The first cleaning
        can look fine. The next heating cycle is when the damage shows up.
      </p>

      <h2 id="ceramic-vs-window">Standard window glass and ceramic fireplace glass</h2>
      <p>
        Window glass and ceramic fireplace glass are not the same material in
        use. A window is cleaned cool and stays near room temperature.
        Ceramic fireplace glass is made to sit in front of the flame. It
        expands and contracts with heat, and its surface reacts differently to
        chemicals that are harmless on a kitchen window.
      </p>
      <h3>Why the difference matters</h3>
      <p>
        A cleaner that evaporates cleanly from a cool window can leave a film
        on ceramic glass. When the fireplace lights, that film heats with the
        pane. Ammonia is the ingredient that causes the most trouble.
      </p>
      <h4>High-temp ceramic is less forgiving</h4>
      <p>
        Once ceramic fireplace glass is etched, the cloudiness is in the
        surface, not sitting on top of it. Polishing can remove a mineral
        film. It cannot reliably undo an etch.
      </p>

      <h2 id="how-ammonia-etches">How ammonia clouds ceramic glass</h2>
      <p>
        Ammonia cleaner can leave a chemical residue even after the glass looks
        dry. On the next heating cycle, that residue bakes in. The pane can
        turn permanently cloudy or etched. The haze may look like ordinary
        white mineral film, which is why people spray again and make it worse.
      </p>
      <h3>Never spray hot glass</h3>
      <p>
        Never spray any cleaner on hot fireplace glass. Hot glass can streak,
        the cleaner can flash, and the pane is unsafe to touch. Turn the unit
        off and wait until the ceramic glass is completely cool.
      </p>
      <h5>Residue is easy to miss</h5>
      <p>
        A pane can look clear right after a Windex wipe and still carry a thin
        residue. The damage is often discovered the next time the fireplace
        runs, when the glass clouds again as it heats.
      </p>

      <h2 id="what-to-use">What to use instead</h2>
      <p>
        Use a dedicated ammonia-free ceramic fireplace glass cleaner. Apply it
        to cool glass with a soft cloth. Polish the fire side and the room
        side, then wipe dry. For the full haze explanation, see{" "}
        <Link href="/learn/cloudy-gas-fireplace-glass-white-haze">
          cloudy gas fireplace glass
        </Link>
        .
      </p>
      <h4>Cool glass only</h4>
      <p>
        The best cleaner for gas fireplace glass is the one made for ceramic,
        used only after the fireplace is fully cool. Follow the fireplace
        manual before you remove the glass front.
      </p>
      <h6>A quick check before you buy</h6>
      <p>
        Read the label. If it lists ammonia, leave it on the shelf. If it is
        sold as an ammonia-free cleaner for ceramic fireplace glass, it is the
        right category.
      </p>

      <h2 id="already-used">If Windex was already used</h2>
      <h3>Used once</h3>
      <p>
        If Windex was used once, let the glass cool, remove leftover residue
        with an ammonia-free ceramic fireplace glass cleaner, and do not use
        ammonia again. Run the fireplace and watch the pane. A one-time wipe
        does not always etch the glass, but it can.
      </p>
      <h3>Used repeatedly</h3>
      <p>
        If Windex was used repeatedly, assume the ceramic may be etched.
        Stop using ammonia cleaners. A professional polish can remove remaining
        film, but etched glass often stays cloudy. Tell us what was used when
        you schedule so we can set expectations before the visit.
      </p>
      <p>
        A Gas Fireplace Refresh is $199 + tax. Full Firebox Restoration is
        $269 + tax. Each additional gas fireplace on the same visit is $50
        off, and a battery swap is $10. We serve Lincoln and Omaha, and we
        clean working units only.
      </p>
    </LearnArticleLayout>
  );
}
