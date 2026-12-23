// Saved Path of Exile 2 trade searches, grouped by item type.
// To add one: build the search on the trade site, copy the URL, and decode the
// part after "?q=" (it's URL-encoded JSON) into a new entry's `query`.

export const LEAGUE = "Conquerors of Wraeclast";

export type Rarity = "normal" | "magic" | "rare" | "unique";

export type TradeSearch = {
  rarity: Rarity;
  // Optional headline (e.g. "Resistance"); `name` is then shown as the base type under it.
  label?: string;
  name: string;
  tags: string[];
  query: unknown;
  // In-game stash search regex; when set, the card's Copy button copies this instead of the link.
  regex?: string;
};

// icon: item art under public/, shown in the group header.
export type TradeGroup = { title: string; icon?: string; searches: TradeSearch[] };

export function tradeUrl(search: TradeSearch, league: string = LEAGUE): string {
  return (
    "https://www.pathofexile.com/trade2/search/poe2/" +
    encodeURIComponent(league) +
    "?q=" +
    encodeURIComponent(JSON.stringify(search.query))
  );
}

// ---------- Shared ring filters ----------
// "T2" is the second-highest tier for rings (poe2db Rings mod data); each min is
// that tier's lowest roll.

type StatFilter = { id: string; value: { min?: number; max?: number } };
type StatGroup = { type: "and" | "count"; value?: { min?: number }; filters: StatFilter[] };

const stat = (id: string, min: number): StatFilter => ({ id: `explicit.stat_${id}`, value: { min } });

// Prefix: at least one T2+ "Adds # to # <element> Damage to Attacks". The trade
// site filters these on the average of the two numbers, and can't filter by
// tier. Fire and cold T2 always average above the best T3, so their mins are the
// lowest T2 roll. Physical and lightning T2 overlap T3, so their mins sit just
// above the best T3 roll (P3 9-19 slipped through before): this excludes every
// T3 but also skips the lowest-rolled T2s.
const ADDED_ATTACK_T2: StatGroup = {
  type: "count",
  value: { min: 1 },
  filters: [
    stat("3032590688", 16), // Physical: best T3 is 11-20 (avg 15.5)
    stat("1573130764", 26.5), // Fire: lowest T2 is 20-33
    stat("4067062424", 20.5), // Cold: lowest T2 is 16-25
    stat("1754445556", 25), // Lightning: best T3 is 2-47 (avg 24.5)
  ],
};

// Suffix: at least one T2+ roll of any ring suffix.
const RING_SUFFIX_T2: StatGroup = {
  type: "count",
  value: { min: 1 },
  filters: [
    stat("4080418644", 28), // Strength
    stat("3261801346", 28), // Dexterity
    stat("328541901", 28), // Intelligence
    stat("1379411836", 8), // All attributes
    stat("3372524247", 36), // Fire resistance
    stat("4220027924", 36), // Cold resistance
    stat("1671376347", 36), // Lightning resistance
    stat("2901986750", 12), // All elemental resistances
    stat("2923486259", 20), // Chaos resistance
    stat("3325883026", 9.1), // Life regeneration
    stat("789117908", 50), // Mana regeneration rate
    stat("2557965901", 6), // Life leech
    stat("707457662", 5), // Mana leech
    stat("3695891184", 29), // Life per enemy killed
    stat("1368271171", 15), // Mana per enemy killed
    stat("3917489142", 11), // Rarity of items found
    stat("2891184298", 17), // Cast speed
  ],
};

// Prefix: at least one T2+ fire, cold or lightning added attack damage
// (ADDED_ATTACK_T2 without physical).
const ELEMENTAL_ATTACK_T2: StatGroup = {
  ...ADDED_ATTACK_T2,
  filters: ADDED_ATTACK_T2.filters.filter((f) => f.id !== "explicit.stat_3032590688"),
};

// At least one T2+ resistance suffix.
const RING_RES_T2: StatGroup = {
  type: "count",
  value: { min: 1 },
  filters: [
    stat("3372524247", 36), // Fire resistance
    stat("4220027924", 36), // Cold resistance
    stat("1671376347", 36), // Lightning resistance
    stat("2901986750", 12), // All elemental resistances
    stat("2923486259", 20), // Chaos resistance
  ],
};

// Two T2+ suffixes; combined with RING_RES_T2, one must be a resistance.
const RING_SUFFIX_T2_TWO: StatGroup = { ...RING_SUFFIX_T2, value: { min: 2 } };

const MAX_4_MODS: StatGroup = {
  type: "and",
  filters: [{ id: "pseudo.pseudo_number_of_affix_mods", value: { max: 4 } }],
};

// Same as RING_SUFFIX_T2 without cast speed, life per enemy killed, Strength,
// Dexterity, life regeneration or mana regeneration rate.
const EXCLUDED_SUFFIXES = [
  "2891184298", // Cast speed
  "3695891184", // Life per enemy killed
  "4080418644", // Strength
  "3261801346", // Dexterity
  "3325883026", // Life regeneration
  "789117908", // Mana regeneration rate
].map(
  (id) => `explicit.stat_${id}`,
);
const RING_SUFFIX_T2_SELECT: StatGroup = {
  ...RING_SUFFIX_T2,
  filters: RING_SUFFIX_T2.filters.filter((f) => !EXCLUDED_SUFFIXES.includes(f.id)),
};

// base: a ring base type such as "Gold Ring", or undefined to match any ring.
function ringSearch(
  base: string | undefined,
  rarity: Rarity,
  label: string,
  tags: string[],
  stats: StatGroup[],
): TradeSearch {
  return {
    rarity,
    label,
    name: base ?? "Any Ring",
    tags,
    query: {
      query: {
        status: { option: "securable" },
        ...(base ? { type: base } : {}),
        stats,
        filters: {
          type_filters: {
            filters: {
              category: { option: "accessory.ring" },
              rarity: { option: rarity },
              ilvl: { min: 82 },
            },
          },
        },
      },
      sort: { price: "asc" },
    },
  };
}

const goldRingSearch = (rarity: Rarity, label: string, tags: string[], stats: StatGroup[]) =>
  ringSearch("Gold Ring", rarity, label, tags, stats);

export const TRADE_GROUPS: TradeGroup[] = [
  {
    "title": "Two-handed swords",
    "icon": "/icons/modifiers/Two_Hand_Swords.webp",
    "searches": [
      {
        "rarity": "rare",
        "name": "2H Sword",
        "tags": [
          "4 mods",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "stats": [
              {
                "type": "and",
                "filters": [
                  {
                    "id": "pseudo.pseudo_number_of_affix_mods",
                    "value": {
                      "min": 4,
                      "max": 4
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "weapon.twosword"
                  },
                  "rarity": {
                    "option": "rare"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      },
      {
        "rarity": "magic",
        "name": "2H Sword",
        "tags": [
          "+4 melee skills",
          "T1 prefix",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "stats": [
              {
                "type": "and",
                "filters": [
                  {
                    "id": "explicit.stat_9187492",
                    "value": {
                      "min": 4
                    }
                  }
                ]
              },
              {
                "type": "count",
                "value": {
                  "min": 1
                },
                "filters": [
                  {
                    "id": "explicit.stat_1509134228",
                    "value": {
                      "min": 170
                    }
                  },
                  {
                    "id": "explicit.stat_1940865751",
                    "value": {
                      "min": 46
                    }
                  },
                  {
                    "id": "explicit.stat_709508406",
                    "value": {
                      "min": 155
                    }
                  },
                  {
                    "id": "explicit.stat_1037193709",
                    "value": {
                      "min": 128
                    }
                  },
                  {
                    "id": "explicit.stat_3336890334",
                    "value": {
                      "min": 142
                    }
                  },
                  {
                    "id": "explicit.stat_387439868",
                    "value": {
                      "min": 120
                    }
                  },
                  {
                    "id": "explicit.stat_691932474",
                    "value": {
                      "min": 451
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "weapon.twosword"
                  },
                  "rarity": {
                    "option": "magic"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      }
    ]
  },
  {
    "title": "Belts",
    "icon": "/icons/modifiers/Belts.webp",
    "searches": [
      {
        "rarity": "rare",
        "name": "Belt",
        "tags": [
          "2 T1 resistances",
          "2 charm slots",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "stats": [
              {
                "type": "and",
                "filters": [
                  {
                    "id": "implicit.stat_1416292992",
                    "value": {
                      "min": 2
                    }
                  }
                ]
              },
              {
                "type": "count",
                "value": {
                  "min": 2
                },
                "filters": [
                  {
                    "id": "explicit.stat_3372524247",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_4220027924",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_1671376347",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_2923486259",
                    "value": {
                      "min": 24
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "accessory.belt"
                  },
                  "rarity": {
                    "option": "rare"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      },
      {
        "rarity": "magic",
        "name": "Belt",
        "tags": [
          "T1 resistance",
          "T1 prefix",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "stats": [
              {
                "type": "count",
                "value": {
                  "min": 1
                },
                "filters": [
                  {
                    "id": "explicit.stat_3372524247",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_4220027924",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_1671376347",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_2923486259",
                    "value": {
                      "min": 24
                    }
                  }
                ]
              },
              {
                "type": "count",
                "value": {
                  "min": 1
                },
                "filters": [
                  {
                    "id": "explicit.stat_3299347043",
                    "value": {
                      "min": 160
                    }
                  },
                  {
                    "id": "explicit.stat_1050105434",
                    "value": {
                      "min": 105
                    }
                  },
                  {
                    "id": "explicit.stat_809229260",
                    "value": {
                      "min": 312
                    }
                  },
                  {
                    "id": "explicit.stat_2881298780",
                    "value": {
                      "min": 126
                    }
                  },
                  {
                    "id": "explicit.stat_51994685",
                    "value": {
                      "min": 35
                    }
                  },
                  {
                    "id": "explicit.stat_1412217137",
                    "value": {
                      "min": 35
                    }
                  },
                  {
                    "id": "explicit.stat_1389754388",
                    "value": {
                      "min": 28
                    }
                  },
                  {
                    "id": "explicit.stat_731781020",
                    "value": {
                      "min": 0.57
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "accessory.belt"
                  },
                  "rarity": {
                    "option": "magic"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      }
    ]
  },
  {
    "title": "Rings",
    "icon": "/icons/modifiers/Rings.webp",
    "searches": [
      {
        "rarity": "magic",
        "label": "Resistance",
        "name": "Gold Ring",
        "tags": [
          "T1 resistance",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "type": "Gold Ring",
            "stats": [
              {
                "type": "count",
                "value": {
                  "min": 1
                },
                "filters": [
                  {
                    "id": "explicit.stat_3372524247",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_4220027924",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_1671376347",
                    "value": {
                      "min": 41
                    }
                  },
                  {
                    "id": "explicit.stat_2923486259",
                    "value": {
                      "min": 24
                    }
                  },
                  {
                    "id": "explicit.stat_2901986750",
                    "value": {
                      "min": 15
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "accessory.ring"
                  },
                  "rarity": {
                    "option": "magic"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      },
      {
        "rarity": "magic",
        "label": "Rarity & Resistance",
        "name": "Gold Ring",
        "tags": [
          "T1 rarity",
          "T2+ resistance",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "type": "Gold Ring",
            "stats": [
              {
                "type": "and",
                "filters": [
                  {
                    "id": "explicit.stat_3917489142",
                    "value": {
                      "min": 16
                    }
                  }
                ]
              },
              {
                "type": "count",
                "value": {
                  "min": 1
                },
                "filters": [
                  {
                    "id": "explicit.stat_3372524247",
                    "value": {
                      "min": 36
                    }
                  },
                  {
                    "id": "explicit.stat_4220027924",
                    "value": {
                      "min": 36
                    }
                  },
                  {
                    "id": "explicit.stat_1671376347",
                    "value": {
                      "min": 36
                    }
                  },
                  {
                    "id": "explicit.stat_2923486259",
                    "value": {
                      "min": 20
                    }
                  },
                  {
                    "id": "explicit.stat_2901986750",
                    "value": {
                      "min": 12
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "accessory.ring"
                  },
                  "rarity": {
                    "option": "magic"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      },
      goldRingSearch("magic", "Added Attack Damage", ["T2+ added attack damage", "ilvl 82+"], [
        ADDED_ATTACK_T2,
      ]),
      goldRingSearch(
        "magic",
        "Attack Damage + Any Suffix",
        ["T2+ added attack damage", "T2+ any suffix", "ilvl 82+"],
        [ADDED_ATTACK_T2, RING_SUFFIX_T2],
      ),
      goldRingSearch(
        "magic",
        "Attack Damage + Select Suffix",
        ["T2+ added attack damage", "T2+ suffix", "no cast speed, life on kill, regen, Str or Dex", "ilvl 82+"],
        [ADDED_ATTACK_T2, RING_SUFFIX_T2_SELECT],
      ),
      ringSearch(
        undefined,
        "magic",
        "Elemental Attack + Resistance",
        ["T2+ fire, cold or lightning attack damage", "T2+ resistance", "any ring", "ilvl 82+"],
        [ELEMENTAL_ATTACK_T2, RING_RES_T2],
      ),
      goldRingSearch(
        "rare",
        "Attack Damage + Any Suffix",
        ["T2+ added attack damage", "T2+ any suffix", "ilvl 82+"],
        [ADDED_ATTACK_T2, RING_SUFFIX_T2],
      ),
      goldRingSearch(
        "rare",
        "Attack Damage + Resistance",
        ["T2+ added attack damage", "T2+ resistance", "T2+ 2nd suffix", "Max 4 mods", "ilvl 82+"],
        [ADDED_ATTACK_T2, RING_SUFFIX_T2_TWO, RING_RES_T2, MAX_4_MODS],
      ),
      {
        "rarity": "rare",
        "label": "Rarity Crafting Base",
        "name": "Gold Ring",
        "tags": [
          "Rarity mod",
          "Max 4 mods",
          "ilvl 82+"
        ],
        "query": {
          "query": {
            "status": {
              "option": "securable"
            },
            "type": "Gold Ring",
            "stats": [
              {
                "type": "and",
                "filters": [
                  {
                    "id": "explicit.stat_3917489142",
                    "value": {
                      "min": 1
                    }
                  },
                  {
                    "id": "pseudo.pseudo_number_of_affix_mods",
                    "value": {
                      "max": 4
                    }
                  }
                ]
              }
            ],
            "filters": {
              "type_filters": {
                "filters": {
                  "category": {
                    "option": "accessory.ring"
                  },
                  "rarity": {
                    "option": "rare"
                  },
                  "ilvl": {
                    "min": 82
                  }
                }
              }
            }
          },
          "sort": {
            "price": "asc"
          }
        }
      }
    ]
  }
];
