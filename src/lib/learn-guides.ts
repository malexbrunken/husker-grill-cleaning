export const LEARN_GUIDES = [
  {
    slug: "cloudy-gas-fireplace-glass-white-haze",
    href: "/learn/cloudy-gas-fireplace-glass-white-haze",
    title: "Why Is My Gas Fireplace Glass Cloudy? How White Haze Forms & How to Remove It",
    seoTitle: "Cloudy Gas Fireplace Glass: Why White Haze Forms & How to Remove It",
    shortTitle: "Cloudy gas fireplace glass",
    description:
      "Why cloudy gas fireplace glass turns white, how the haze forms, and how to clean gas fireplace glass without etching it.",
    keyword: "cloudy gas fireplace glass",
  },
  {
    slug: "can-you-use-windex-on-fireplace-glass",
    href: "/learn/can-you-use-windex-on-fireplace-glass",
    title: "Can You Use Windex on Gas Fireplace Glass? (Why Ammonia Ruins Ceramic Glass)",
    seoTitle: "Can You Use Windex on Gas Fireplace Glass? (Why Ammonia Ruins Ceramic Glass)",
    shortTitle: "Can you use Windex on fireplace glass?",
    description:
      "Can you use Windex on gas fireplace glass? No. Ammonia fireplace glass cleaner residue can etch ceramic fireplace glass.",
    keyword: "can you use windex on gas fireplace glass",
  },
  {
    slug: "do-gas-fireplaces-need-a-chimney-sweep",
    href: "/learn/do-gas-fireplaces-need-a-chimney-sweep",
    title: "Do Gas Fireplaces Need a Chimney Sweep? What You Actually Need Instead",
    seoTitle: "Do Gas Fireplaces Need a Chimney Sweep? What You Actually Need Instead",
    shortTitle: "Do gas fireplaces need a chimney sweep?",
    description:
      "Do gas fireplaces need a chimney sweep? Working direct-vent units usually need glass and firebox cleaning instead.",
    keyword: "do gas fireplaces need a chimney sweep",
  },
  {
    slug: "gas-fireplace-smells-dusty-first-burn",
    href: "/learn/gas-fireplace-smells-dusty-first-burn",
    title:
      "Why Your Gas Fireplace Smells Dusty on the First Burn (And When to Call a Gas Tech)",
    seoTitle:
      "Gas Fireplace Smells Like Burning Dust on the First Burn (And When to Call a Gas Tech)",
    shortTitle: "Gas fireplace smells dusty on the first burn",
    description:
      "Why a gas fireplace smells like burning dust on the first burn, and when a rotten-egg smell means call the gas utility.",
    keyword: "gas fireplace smells like burning dust",
  },
] as const;

export type LearnGuide = (typeof LEARN_GUIDES)[number];

export function getLearnGuide(slug: string): LearnGuide | undefined {
  return LEARN_GUIDES.find((guide) => guide.slug === slug);
}
