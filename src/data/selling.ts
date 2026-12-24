// Waystones and tablets worth listing, shown on the Selling page.
//
// Prices are market floors: the median of the 10 cheapest instant-buyout listings
// for each feature, checked 2026-12-24 (1 divine ≈ 300 exalted). A plain T15 rare
// waystone or a plain tablet floors at ~10 ex, so anything here is a big step up.
// Recheck now and then: prices move through the league.

import type { TradeSearch } from "./tradeSearches";

export type SellGroup = {
  title: string;
  icon?: string;
  intro: string;
  // One regex that highlights everything in the group, for a quick stash sweep.
  sweep: string;
  searches: TradeSearch[];
};

export const PRICES_CHECKED = "24 Dec 2026";

const SECURABLE = { option: "securable" };

// Number patterns for the stash regex, e.g. "50 or more".
const AT_LEAST_50 = "([5-9]\\d|\\d{3})";
const AT_LEAST_70 = "([7-9]\\d|\\d{3})";
const AT_LEAST_80 = "([89]\\d|\\d{3})";
const AT_LEAST_150 = "(1[5-9]\\d|[2-9]\\d\\d)";

// Waystone property lines read like "Monster Rarity: +42%". Leading "ster" separates
// Monster Rarity from Item Rarity.
const WAY = {
  effectiveness: `ster effectiveness: \\+${AT_LEAST_50}%`,
  monsterRarity: `ster rarity: \\+${AT_LEAST_70}%`,
  packSize: `pack size: \\+${AT_LEAST_50}%`,
  itemRarity: `item rarity: \\+${AT_LEAST_80}%`,
  dropChance: `drop chance: \\+${AT_LEAST_150}%`,
  tier16: "tier 16",
};

function waystone(
  label: string,
  tags: string[],
  regex: string,
  mapFilters: Record<string, { min?: number; max?: number }>,
  tier = 15,
): TradeSearch {
  return {
    rarity: "rare",
    label,
    name: `Waystone (Tier ${tier})`,
    tags,
    regex: `"${regex}"`,
    query: {
      query: {
        status: SECURABLE,
        filters: {
          type_filters: {
            filters: { category: { option: "map.waystone" }, rarity: { option: "rare" } },
          },
          map_filters: { filters: { map_tier: { min: tier, max: tier }, ...mapFilters } },
        },
      },
      sort: { price: "asc" },
    },
  };
}

// Tablet mod lines, as they read in game.
const TAB = {
  depths: "abyssal depths", // Abysses in Map have #% increased chance to lead to an Abyssal Depths
  extraAbyss: "contains \\d+ additional abyss", // Map contains # additional Abysses
  mirrors: "fracturing mirrors", // Delirium Fog in Map spawns #% increased Fracturing Mirrors
  fourAbysses: "four additional abysses", // Map has #% chance to contain four additional Abysses
  abyssRares: "spawned from abysses", // # additional Rare Monsters are spawned from Abysses in Map
};

function tablet(label: string, name: string, tags: string[], regex: string, statId: string): TradeSearch {
  return {
    rarity: "magic",
    label,
    name,
    tags,
    regex: `"${regex}"`,
    query: {
      query: {
        status: SECURABLE,
        stats: [{ type: "and", filters: [{ id: `explicit.${statId}`, value: { min: 1 } }] }],
        filters: { type_filters: { filters: { category: { option: "map.tablet" } } } },
      },
      sort: { price: "asc" },
    },
  };
}

export const SELL_GROUPS: SellGroup[] = [
  {
    title: "Waystones",
    icon: "/icons/modifiers/Waystones_top_tier.webp",
    intro:
      "Plain T15 rares sell for ~10 ex. These properties are what buyers pay up for. Stash search can't count mods: 8-mod T15s floor at ~50 ex, and 8 mods with 50%+ monster rarity at ~200 ex, so check mod count by eye.",
    sweep: `"${Object.values(WAY).join("|")}"`,
    searches: [
      waystone("Monster Effectiveness 50%+", ["~200 ex", "70%+ is ~850 ex", "7,066 listed"], WAY.effectiveness, {
        map_magic_monsters: { min: 50 },
      }),
      waystone("Monster Rarity 70%+", ["~350 ex", "50%+ is only ~30 ex", "3,945 listed"], WAY.monsterRarity, {
        map_rare_monsters: { min: 70 },
      }),
      waystone("Pack Size 50%+", ["~250 ex", "298 listed"], WAY.packSize, { map_packsize: { min: 50 } }),
      waystone("Item Rarity 80%+", ["~180 ex", "744 listed"], WAY.itemRarity, { map_iir: { min: 80 } }),
      waystone("Waystone Drop Chance 150%+", ["~180 ex", "1,616 listed"], WAY.dropChance, { map_bonus: { min: 150 } }),
      waystone("Any Tier 16", ["~150 ex", "50%+ effectiveness is ~600 ex"], WAY.tier16, {}, 16),
    ],
  },
  {
    title: "Tablets",
    icon: "/icons/modifiers/Abyss_Tablet.webp",
    intro:
      "Most tablet mods add nothing: rarity, monster rarity, rare monsters, effectiveness, pack size, rogue exile and the combos all floor at ~10 ex, same as a plain tablet. These mods are the exceptions.",
    sweep: `"${Object.values(TAB).join("|")}"`,
    searches: [
      tablet("Abyssal Depths Chance", "Abyss Tablet", ["~300 ex (1 div)"], TAB.depths, "stat_2722831300"),
      tablet("Additional Abyss", "Abyss Tablet", ["~150 ex", "2,362 listed"], TAB.extraAbyss, "stat_3490187949"),
      tablet("Fracturing Mirrors", "Delirium Tablet", ["~65 ex"], TAB.mirrors, "stat_551040294"),
      tablet("Four Additional Abysses", "Abyss Tablet", ["~40 ex"], TAB.fourAbysses, "stat_2890355696"),
      tablet("Rare Monsters from Abysses", "Abyss Tablet", ["~40 ex"], TAB.abyssRares, "stat_243380454"),
    ],
  },
];
