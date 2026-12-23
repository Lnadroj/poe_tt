// Farming strategies shown on the Farms page.
// To add one, append an entry to FARMS; only name is required.

import type { TradeSearch } from "./tradeSearches";

export type FarmLink = { label: string; url: string };
export type FarmImage = { src: string; caption: string };

export type Farm = {
  name: string;
  // Second line under the name.
  subtitle?: string;
  // Short labels, e.g. "Breach", "Rarity", "Low budget".
  tags?: string[];
  // Key facts shown as label/value pairs, e.g. Master: Hilda.
  setup?: { label: string; value: string }[];
  // How to run it, one line each.
  steps?: string[];
  // Screenshots (atlas trees etc.), saved under public/.
  images?: FarmImage[];
  // Trade searches for what the farm needs to buy.
  searches?: TradeSearch[];
  // Extra trade searches shown on their own row under the main ones.
  searchRows?: { title: string; note?: string; searches: TradeSearch[] }[];
  // Stash search regexes; paste into the in-game stash search box.
  regex?: StashRegex[];
  links?: FarmLink[];
};

export type StashRegex = { label: string; value: string; note?: string };

const SECURABLE = { option: "securable" };

// Map for both Abyss farms: the sheet says ideally 8 mods; this allows 6-8.
const T15_MONSTER_RARITY_WAYSTONE: TradeSearch = {
  rarity: "rare",
  label: "Monster Rarity Waystone",
  name: "Waystone (Tier 15)",
  tags: ["Tier 15", "6-8 mods", "30%+ monster rarity"],
  query: {
    query: {
      status: SECURABLE,
      stats: [
        {
          type: "and",
          filters: [{ id: "pseudo.pseudo_number_of_affix_mods", value: { min: 6, max: 8 } }],
        },
      ],
      filters: {
        type_filters: {
          filters: { category: { option: "map.waystone" }, rarity: { option: "rare" } },
        },
        map_filters: {
          filters: { map_tier: { min: 15, max: 15 }, map_rare_monsters: { min: 30 } },
        },
      },
    },
    sort: { price: "asc" },
  },
};

// High Budget needs 3 tablets of different types, each with +1 Rogue Exile.
// The sheet doesn't name the types, so every non-Abyss type is listed (the unique
// already covers Abyss), most listings first.
const ROGUE_EXILE_TABLET_TYPES = [
  "Expedition Tablet",
  "Irradiated Tablet",
  "Ritual Tablet",
  "Breach Tablet",
  "Overseer Tablet",
  "Temple Tablet",
  "Delirium Tablet",
];

function rogueExileTablet(type: string): TradeSearch {
  return {
    rarity: "rare",
    label: `Rogue Exile ${type}`,
    name: type,
    tags: ["+1 Rogue Exile", "x1"],
    query: {
      query: {
        status: SECURABLE,
        type,
        stats: [{ type: "and", filters: [{ id: "explicit.stat_3550168289", value: { min: 1 } }] }],
      },
      sort: { price: "asc" },
    },
  };
}

// "Monster Rarity: +42%" on the waystone; "ster rarity" skips the Item Rarity line.
const WAYSTONE_REGEX: StashRegex = {
  label: "T15 waystones, 30%+ monster rarity",
  value: '"tier 15" "ster rarity: \\+([3-9]\\d|\\d{3})%"',
  note: "Stash search can't count mods, so check for 8 mods by eye.",
};

const ABYSS_TREE: FarmImage = { src: "/farms/abyss/abyss-tree.jpg", caption: "Abyss tree" };
const ATLAS_TREE: FarmImage = { src: "/farms/abyss/atlas-tree.jpg", caption: "Atlas tree" };

const SOURCE_SHEET: FarmLink = {
  label: "Source sheet",
  url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSyu1v9Q_YJn6Jg0fpsD0iH1oqu2RjxHT5GEZK4hC_ERnvCLO4eAIAz3Eq6Cai63AuEokPwwxpK3QLj/pubhtml",
};

// In-map tips shared by both Abyss farms.
const ULAMAN_STEPS = [
  "Clear all the abyssal depth monsters; omen drop odds in depths are very high with Ulaman.",
  "Open ALL abyssal coffers; Ulaman gives a very high chance of coffers.",
  "At the end of the depths, let the Ulaman rare use its cloning skill before you kill it (very important).",
];

export const FARMS: Farm[] = [
  {
    name: "High Budget Abyss",
    subtitle: "Abyss Exile Jewel Diamond Farm",
    tags: ["Abyss", "High budget", "Ulaman"],
    setup: [
      { label: "Tablets", value: "1x Unforeseen Consequences + 3 tablets of different types (Hilda gives 8% per tablet type)" },
      { label: "Tablet mods", value: "Mandatory: +1 Rogue Exile. Extra: rarity, effectiveness, monster rarity, number of rare monsters, pack size, extra map mod" },
      { label: "Master", value: "Hilda" },
      { label: "Map", value: "T15 waystone, ideally 8 mods with 30%+ monster rarity" },
      { label: "Biomes", value: "Cities only: Vaal City → Faridun → Ezomyte" },
      { label: "Atlas", value: "Abyss: Ulaman faction, increased omens, abyss effectiveness per pit. Main tree: every rogue exile node and the 4 tablet nodes in cities" },
    ],
    steps: [
      ...ULAMAN_STEPS,
      "Exiles can appear in the middle of the abyss without becoming Lichborn; that's expected since 1.0.",
      "As of 21/12/26 it's only worth running with 200% delirium from a grand mirror (averaged 6-7d/map).",
    ],
    images: [
      ABYSS_TREE,
      ATLAS_TREE,
      { src: "/farms/abyss/hilda.jpg", caption: "Hilda's Hunting" },
    ],
    searches: [
      T15_MONSTER_RARITY_WAYSTONE,
      {
        rarity: "unique",
        label: "Unforeseen Consequences",
        name: "Abyss Tablet",
        tags: ["Unique tablet", "x1"],
        query: {
          query: { status: SECURABLE, name: "Unforeseen Consequences", type: "Abyss Tablet" },
          sort: { price: "asc" },
        },
      },
    ],
    searchRows: [
      {
        title: "Rogue Exile tablets",
        note: "Pick any 3 different types",
        searches: ROGUE_EXILE_TABLET_TYPES.map(rogueExileTablet),
      },
    ],
    regex: [
      WAYSTONE_REGEX,
      { label: "Rogue Exile tablets", value: '"rogue exile"' },
    ],
    links: [SOURCE_SHEET],
  },
  {
    name: "Mid Budget Abyss",
    subtitle: "Abyss omen + Fracture orb farm",
    tags: ["Abyss", "Mid budget", "Ulaman"],
    setup: [
      { label: "Tablets", value: "3x Abyss Tablets" },
      { label: "Tablet mods", value: "Mandatory: increased rare monsters + monster rarity. Extra: increased abyss depths, abyssal modifiers, four abyss chance, additional exile, extra rare monsters in abyss, random map mod, 1 additional abyss" },
      { label: "Master", value: "Jado" },
      { label: "Map", value: "T15 waystone, 8 mods with 30%+ monster rarity" },
      { label: "Biomes", value: "CLEANSED areas only, or fracturing orbs can't drop" },
      { label: "Atlas", value: "Abyss: Ulaman faction, increased omens, abyss effectiveness per pit" },
    ],
    steps: ULAMAN_STEPS,
    images: [ABYSS_TREE, ATLAS_TREE, { src: "/farms/abyss/jado.jpg", caption: "Jado's Spycraft" }],
    searches: [
      T15_MONSTER_RARITY_WAYSTONE,
      {
        rarity: "rare",
        label: "Rare Monster Abyss Tablet",
        name: "Abyss Tablet",
        tags: ["Increased rare monsters", "Monster rarity", "x3"],
        query: {
          query: {
            status: SECURABLE,
            type: "Abyss Tablet",
            stats: [
              {
                type: "and",
                filters: [
                  { id: "explicit.stat_3793155082", value: { min: 1 } }, // increased number of Rare Monsters
                  { id: "explicit.stat_4142653832", value: { min: 1 } }, // increased Monster Rarity
                ],
              },
            ],
            filters: { type_filters: { filters: { category: { option: "map.tablet" } } } },
          },
          sort: { price: "asc" },
        },
      },
    ],
    regex: [
      WAYSTONE_REGEX,
      { label: "Rare monster + monster rarity tablets", value: '"abyss tablet" "rare monsters" "monster rarity"' },
    ],
    links: [SOURCE_SHEET],
  },
];
