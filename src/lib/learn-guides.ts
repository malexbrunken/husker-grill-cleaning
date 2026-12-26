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
  {
    slug: "how-often-to-clean-a-gas-fireplace",
    href: "/learn/how-often-to-clean-a-gas-fireplace",
    title: "How Often Should You Clean a Gas Fireplace in Nebraska?",
    seoTitle: "How Often Should You Clean a Gas Fireplace in Nebraska?",
    shortTitle: "How often to clean a gas fireplace",
    description:
      "How often should you clean a gas fireplace in Nebraska? Most homes do well with a yearly refresh before winter.",
    keyword: "how often should you clean a gas fireplace",
  },
  {
    slug: "glowing-embers-rockwool-gas-fireplace",
    href: "/learn/glowing-embers-rockwool-gas-fireplace",
    title:
      "Gas Fireplace Glowing Embers (Rockwool): Why They Dull & How Refreshing Them Changes the Flame",
    seoTitle:
      "Gas Fireplace Glowing Embers Replacement: Why Rockwool Dulls & How a Refresh Changes the Flame",
    shortTitle: "Gas fireplace glowing embers",
    description:
      "Gas fireplace glowing embers replacement: why rockwool dulls, and how fresh ember wool changes the flame.",
    keyword: "gas fireplace glowing embers replacement",
  },
  {
    slug: "repainting-gas-fireplace-firebox-interior",
    href: "/learn/repainting-gas-fireplace-firebox-interior",
    title:
      "Can You Paint the Inside of a Gas Fireplace? High-Temp Firebox Restoration Explained",
    seoTitle:
      "Can You Paint Inside of Gas Fireplace? High-Temp Firebox Restoration Explained",
    shortTitle: "Paint the inside of a gas fireplace",
    description:
      "Can you paint inside of gas fireplace walls? High-temp firebox restoration explained for worn metal panels.",
    keyword: "paint inside of gas fireplace",
  },
] as const;

export type LearnGuide = (typeof LEARN_GUIDES)[number];

export function getLearnGuide(slug: string): LearnGuide | undefined {
  return LEARN_GUIDES.find((guide) => guide.slug === slug);
}
