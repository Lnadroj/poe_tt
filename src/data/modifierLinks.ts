// Links to poe2db's modifier pages, grouped as on https://poe2db.tw/us/Modifiers.

export const MODIFIERS_HOME = "https://poe2db.tw/us/Modifiers";

export type ModifierLink = { name: string; url: string };

/** Item art for a link, saved in public/icons/modifiers/ (named after the poe2db page). */
export function iconFor(url: string): string {
  const slug = url.split("#")[0].split("/").pop();
  return `/icons/modifiers/${slug}.webp`;
}

export const MODIFIERS_HOME_ICON = "/icons/modifiers/_all.webp";
export type ModifierCategory = { title: string; links: ModifierLink[] };

export const MODIFIER_CATEGORIES: ModifierCategory[] = [
  {
    "title": "General",
    "links": [
      {
        "name": "Quality",
        "url": "https://poe2db.tw/us/Quality"
      },
      {
        "name": "Liquid Emotions",
        "url": "https://poe2db.tw/us/Liquid_Emotions"
      },
      {
        "name": "Expedition Logbook",
        "url": "https://poe2db.tw/us/Expedition_Logbook"
      },
      {
        "name": "Corrupted",
        "url": "https://poe2db.tw/us/Corrupted"
      },
      {
        "name": "Strongbox",
        "url": "https://poe2db.tw/us/Strongbox"
      },
      {
        "name": "Relics",
        "url": "https://poe2db.tw/us/Relics"
      },
      {
        "name": "Waystones",
        "url": "https://poe2db.tw/us/Waystones"
      },
      {
        "name": "Inscribed Ultimatum",
        "url": "https://poe2db.tw/us/Inscribed_Ultimatum"
      },
      {
        "name": "Desecrated Modifiers",
        "url": "https://poe2db.tw/us/Desecrated_Modifiers"
      },
      {
        "name": "Prospero's Coin",
        "url": "https://poe2db.tw/us/Prosperos_Coin"
      }
    ]
  },
  {
    "title": "One Handed Weapons",
    "links": [
      {
        "name": "Claws",
        "url": "https://poe2db.tw/us/Claws#ModifiersCalc"
      },
      {
        "name": "Daggers",
        "url": "https://poe2db.tw/us/Daggers#ModifiersCalc"
      },
      {
        "name": "Wands",
        "url": "https://poe2db.tw/us/Wands#ModifiersCalc"
      },
      {
        "name": "One Hand Swords",
        "url": "https://poe2db.tw/us/One_Hand_Swords#ModifiersCalc"
      },
      {
        "name": "One Hand Axes",
        "url": "https://poe2db.tw/us/One_Hand_Axes#ModifiersCalc"
      },
      {
        "name": "One Hand Maces",
        "url": "https://poe2db.tw/us/One_Hand_Maces#ModifiersCalc"
      },
      {
        "name": "Sceptres",
        "url": "https://poe2db.tw/us/Sceptres#ModifiersCalc"
      },
      {
        "name": "Spears",
        "url": "https://poe2db.tw/us/Spears#ModifiersCalc"
      },
      {
        "name": "Flails",
        "url": "https://poe2db.tw/us/Flails#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Two Handed Weapons",
    "links": [
      {
        "name": "Bows",
        "url": "https://poe2db.tw/us/Bows#ModifiersCalc"
      },
      {
        "name": "Staves",
        "url": "https://poe2db.tw/us/Staves#ModifiersCalc"
      },
      {
        "name": "Two Hand Swords",
        "url": "https://poe2db.tw/us/Two_Hand_Swords#ModifiersCalc"
      },
      {
        "name": "Two Hand Axes",
        "url": "https://poe2db.tw/us/Two_Hand_Axes#ModifiersCalc"
      },
      {
        "name": "Two Hand Maces",
        "url": "https://poe2db.tw/us/Two_Hand_Maces#ModifiersCalc"
      },
      {
        "name": "Quarterstaves",
        "url": "https://poe2db.tw/us/Quarterstaves#ModifiersCalc"
      },
      {
        "name": "Crossbows",
        "url": "https://poe2db.tw/us/Crossbows#ModifiersCalc"
      },
      {
        "name": "Traps",
        "url": "https://poe2db.tw/us/Traps#ModifiersCalc"
      },
      {
        "name": "Talismans",
        "url": "https://poe2db.tw/us/Talismans#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Jewellery",
    "links": [
      {
        "name": "Amulets",
        "url": "https://poe2db.tw/us/Amulets#ModifiersCalc"
      },
      {
        "name": "Rings",
        "url": "https://poe2db.tw/us/Rings#ModifiersCalc"
      },
      {
        "name": "Belts",
        "url": "https://poe2db.tw/us/Belts#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Gloves",
    "links": [
      {
        "name": "Gloves(str)",
        "url": "https://poe2db.tw/us/Gloves_str#ModifiersCalc"
      },
      {
        "name": "Gloves(dex)",
        "url": "https://poe2db.tw/us/Gloves_dex#ModifiersCalc"
      },
      {
        "name": "Gloves(int)",
        "url": "https://poe2db.tw/us/Gloves_int#ModifiersCalc"
      },
      {
        "name": "Gloves(str_dex)",
        "url": "https://poe2db.tw/us/Gloves_str_dex#ModifiersCalc"
      },
      {
        "name": "Gloves(str_int)",
        "url": "https://poe2db.tw/us/Gloves_str_int#ModifiersCalc"
      },
      {
        "name": "Gloves(dex_int)",
        "url": "https://poe2db.tw/us/Gloves_dex_int#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Boots",
    "links": [
      {
        "name": "Boots(str)",
        "url": "https://poe2db.tw/us/Boots_str#ModifiersCalc"
      },
      {
        "name": "Boots(dex)",
        "url": "https://poe2db.tw/us/Boots_dex#ModifiersCalc"
      },
      {
        "name": "Boots(int)",
        "url": "https://poe2db.tw/us/Boots_int#ModifiersCalc"
      },
      {
        "name": "Boots(str_dex)",
        "url": "https://poe2db.tw/us/Boots_str_dex#ModifiersCalc"
      },
      {
        "name": "Boots(str_int)",
        "url": "https://poe2db.tw/us/Boots_str_int#ModifiersCalc"
      },
      {
        "name": "Boots(dex_int)",
        "url": "https://poe2db.tw/us/Boots_dex_int#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Body Armours",
    "links": [
      {
        "name": "Body Armours(str)",
        "url": "https://poe2db.tw/us/Body_Armours_str#ModifiersCalc"
      },
      {
        "name": "Body Armours(dex)",
        "url": "https://poe2db.tw/us/Body_Armours_dex#ModifiersCalc"
      },
      {
        "name": "Body Armours(int)",
        "url": "https://poe2db.tw/us/Body_Armours_int#ModifiersCalc"
      },
      {
        "name": "Body Armours(str_dex)",
        "url": "https://poe2db.tw/us/Body_Armours_str_dex#ModifiersCalc"
      },
      {
        "name": "Body Armours(str_int)",
        "url": "https://poe2db.tw/us/Body_Armours_str_int#ModifiersCalc"
      },
      {
        "name": "Body Armours(dex_int)",
        "url": "https://poe2db.tw/us/Body_Armours_dex_int#ModifiersCalc"
      },
      {
        "name": "Body Armours(str_dex_int)",
        "url": "https://poe2db.tw/us/Body_Armours_str_dex_int#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Helmets",
    "links": [
      {
        "name": "Helmets(str)",
        "url": "https://poe2db.tw/us/Helmets_str#ModifiersCalc"
      },
      {
        "name": "Helmets(dex)",
        "url": "https://poe2db.tw/us/Helmets_dex#ModifiersCalc"
      },
      {
        "name": "Helmets(int)",
        "url": "https://poe2db.tw/us/Helmets_int#ModifiersCalc"
      },
      {
        "name": "Helmets(str_dex)",
        "url": "https://poe2db.tw/us/Helmets_str_dex#ModifiersCalc"
      },
      {
        "name": "Helmets(str_int)",
        "url": "https://poe2db.tw/us/Helmets_str_int#ModifiersCalc"
      },
      {
        "name": "Helmets(dex_int)",
        "url": "https://poe2db.tw/us/Helmets_dex_int#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Off-hand",
    "links": [
      {
        "name": "Quivers",
        "url": "https://poe2db.tw/us/Quivers#ModifiersCalc"
      },
      {
        "name": "Tower Shields",
        "url": "https://poe2db.tw/us/Tower_Shields#ModifiersCalc"
      },
      {
        "name": "Targes",
        "url": "https://poe2db.tw/us/Targes#ModifiersCalc"
      },
      {
        "name": "Bucklers",
        "url": "https://poe2db.tw/us/Bucklers#ModifiersCalc"
      },
      {
        "name": "Crest Shields",
        "url": "https://poe2db.tw/us/Crest_Shields#ModifiersCalc"
      },
      {
        "name": "Foci",
        "url": "https://poe2db.tw/us/Foci#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Jewels",
    "links": [
      {
        "name": "Ruby",
        "url": "https://poe2db.tw/us/Ruby#ModifiersCalc"
      },
      {
        "name": "Emerald",
        "url": "https://poe2db.tw/us/Emerald#ModifiersCalc"
      },
      {
        "name": "Sapphire",
        "url": "https://poe2db.tw/us/Sapphire#ModifiersCalc"
      },
      {
        "name": "Diamond",
        "url": "https://poe2db.tw/us/Diamond#ModifiersCalc"
      },
      {
        "name": "Time-Lost Ruby",
        "url": "https://poe2db.tw/us/Time-Lost_Ruby#ModifiersCalc"
      },
      {
        "name": "Time-Lost Emerald",
        "url": "https://poe2db.tw/us/Time-Lost_Emerald#ModifiersCalc"
      },
      {
        "name": "Time-Lost Sapphire",
        "url": "https://poe2db.tw/us/Time-Lost_Sapphire#ModifiersCalc"
      },
      {
        "name": "Time-Lost Diamond",
        "url": "https://poe2db.tw/us/Time-Lost_Diamond#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Flasks",
    "links": [
      {
        "name": "Life Flasks",
        "url": "https://poe2db.tw/us/Life_Flasks#ModifiersCalc"
      },
      {
        "name": "Mana Flasks",
        "url": "https://poe2db.tw/us/Mana_Flasks#ModifiersCalc"
      },
      {
        "name": "Charms",
        "url": "https://poe2db.tw/us/Charms#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Relics",
    "links": [
      {
        "name": "Urn Relic",
        "url": "https://poe2db.tw/us/Urn_Relic#ModifiersCalc"
      },
      {
        "name": "Amphora Relic",
        "url": "https://poe2db.tw/us/Amphora_Relic#ModifiersCalc"
      },
      {
        "name": "Vase Relic",
        "url": "https://poe2db.tw/us/Vase_Relic#ModifiersCalc"
      },
      {
        "name": "Seal Relic",
        "url": "https://poe2db.tw/us/Seal_Relic#ModifiersCalc"
      },
      {
        "name": "Coffer Relic",
        "url": "https://poe2db.tw/us/Coffer_Relic#ModifiersCalc"
      },
      {
        "name": "Tapestry Relic",
        "url": "https://poe2db.tw/us/Tapestry_Relic#ModifiersCalc"
      },
      {
        "name": "Incense Relic",
        "url": "https://poe2db.tw/us/Incense_Relic#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Tablet",
    "links": [
      {
        "name": "Breach Tablet",
        "url": "https://poe2db.tw/us/Breach_Tablet#ModifiersCalc"
      },
      {
        "name": "Expedition Tablet",
        "url": "https://poe2db.tw/us/Expedition_Tablet#ModifiersCalc"
      },
      {
        "name": "Delirium Tablet",
        "url": "https://poe2db.tw/us/Delirium_Tablet#ModifiersCalc"
      },
      {
        "name": "Ritual Tablet",
        "url": "https://poe2db.tw/us/Ritual_Tablet#ModifiersCalc"
      },
      {
        "name": "Irradiated Tablet",
        "url": "https://poe2db.tw/us/Irradiated_Tablet#ModifiersCalc"
      },
      {
        "name": "Overseer Tablet",
        "url": "https://poe2db.tw/us/Overseer_Tablet#ModifiersCalc"
      },
      {
        "name": "Abyss Tablet",
        "url": "https://poe2db.tw/us/Abyss_Tablet#ModifiersCalc"
      },
      {
        "name": "Temple Tablet",
        "url": "https://poe2db.tw/us/Temple_Tablet#ModifiersCalc"
      }
    ]
  },
  {
    "title": "Waystones",
    "links": [
      {
        "name": "Waystones(Low)",
        "url": "https://poe2db.tw/us/Waystones_low_tier"
      },
      {
        "name": "Waystones(Mid)",
        "url": "https://poe2db.tw/us/Waystones_mid_tier"
      },
      {
        "name": "Waystones(Top)",
        "url": "https://poe2db.tw/us/Waystones_top_tier"
      }
    ]
  }
];
