// Twists: one sentence and one extra meter move that the engine can attach to a card
// that allows them (DESIGN.md 20.3). On those cards the restrained choice is on the
// left and the forceful choice is on the right, so a twist can raise the price of
// either without knowing the card. Lines are 80 characters at most.
Game.pack("cartel").twists([

  // ---- Watched ----
  {
    id: "tw_navy_truck",
    fits: ["loads", "rivals", "town", "watch"],
    when: { meters: { heat: { min: 40 } } },
    weight: 10,
    text: "A navy truck has been idling at the corner since noon.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_new_federal",
    fits: ["law", "loads", "money"],
    when: { meters: { heat: { min: 50 } } },
    weight: 8,
    text: "There's a new federal commander in Puerto Garza, and he's ambitious.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_helicopter",
    fits: ["loads", "rivals"],
    weight: 6,
    text: "A helicopter has been flying low over the coast road all afternoon.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_the_van",
    fits: ["law", "money", "home"],
    when: { meters: { heat: { min: 55 } } },
    weight: 8,
    text: "A van from the phone company has been parked outside for a week.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_reporter",
    fits: ["town", "rituals", "law"],
    weight: 6,
    text: "A reporter from the capital is in town, asking about you by name.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },

  // ---- Watching you ----
  {
    id: "tw_tavo_watching",
    fits: ["crew", "orders", "loads"],
    weight: 10,
    text: "{tavo} is watching from the cab of his truck.",
    left: { loyalty: "+s" },
    right: { fear: "+s" }
  },
  {
    id: "tw_kids_watching",
    fits: ["town", "rivals", "crew"],
    weight: 8,
    text: "Three kids from the plaza are watching to see what you do.",
    left: { fear: "-s" },
    right: { fear: "+s" }
  },
  {
    id: "tw_the_old_women",
    fits: ["home", "rituals", "town"],
    weight: 8,
    text: "The old women outside the church have stopped talking to watch.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_new_men",
    fits: ["crew", "orders"],
    weight: 8,
    text: "Two of the new men are here, the ones who haven't decided about you yet.",
    left: { fear: "-s" },
    right: { fear: "+s" }
  },
  {
    id: "tw_ines_counting",
    fits: ["money", "orders"],
    weight: 8,
    when: { cast: { ines: { status: "active" } } },
    text: "{ines} is at the next table with her ledger open, writing.",
    left: { loyalty: "+s" },
    right: { product: "+s" }
  },
  {
    id: "tw_tailor_hears",
    fits: ["rivals", "loads", "town"],
    weight: 8,
    when: { cast: { tailor: { status: "active" } } },
    text: "One of the Tailor's cousins is drinking at the bar, listening.",
    left: { fear: "-s" },
    right: { fear: "+s" }
  },

  // ---- Weather ----
  {
    id: "tw_the_storm",
    fits: ["loads", "rivals"],
    weight: 8,
    text: "A storm is coming in off the gulf, and the boats are already late.",
    left: { product: "-s" },
    right: { heat: "-s" }
  },
  {
    id: "tw_the_heat",
    fits: ["crew", "town", "orders"],
    weight: 8,
    text: "It's the hottest week of the year, and everyone's temper is short.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_the_rain",
    fits: ["loads", "law"],
    weight: 6,
    text: "The rain has washed out half the dirt roads in the state.",
    left: { product: "-s" }
  },
  {
    id: "tw_feast_day",
    fits: ["town", "rituals", "home"],
    weight: 6,
    text: "It's the feast of the Virgin, and the whole town is in the street.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },

  // ---- Money ----
  {
    id: "tw_peso_falls",
    fits: ["money", "loads"],
    weight: 6,
    text: "The peso fell again this morning. Dollars are worth a little more.",
    left: { product: "-s" },
    right: { product: "+s" }
  },
  {
    id: "tw_payday",
    fits: ["crew", "money"],
    weight: 8,
    text: "It's payday, and the men are counting their envelopes.",
    left: { loyalty: "+s" },
    right: { loyalty: "-s" }
  },
  {
    id: "tw_short_load",
    fits: ["loads", "money"],
    when: { meters: { product: { max: 40 } } },
    weight: 8,
    text: "The last load came up short, and everyone knows it.",
    left: { fear: "-s" },
    right: { product: "+s" }
  },
  {
    id: "tw_rich_month",
    fits: ["money", "orders", "home"],
    when: { meters: { product: { min: 60 } } },
    weight: 6,
    text: "It has been a very good month, and it shows on your watch.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },

  // ---- Family ----
  {
    id: "tw_mother_calls",
    fits: ["home", "crew", "law"],
    weight: 6,
    text: "Your mother has called three times today. You haven't called back.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_godchild",
    fits: ["home", "rituals", "town"],
    weight: 6,
    text: "Your godson is in the crowd, in his school uniform.",
    left: { loyalty: "+s" },
    right: { fear: "+s" }
  },
  {
    id: "tw_anselmo_near",
    fits: ["town", "rituals", "home"],
    when: { cast: { anselmo: { status: "active" } } },
    weight: 6,
    text: "{anselmo} is crossing the plaza, and he has seen you.",
    left: { loyalty: "+s" },
    right: { heat: "+s" }
  },

  // ---- The law ----
  {
    id: "tw_ruelas_owed",
    fits: ["law", "loads"],
    when: { cast: { ruelas: { status: "active" } } },
    weight: 8,
    text: "{ruelas} hasn't been paid this month, and he has noticed.",
    left: { product: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_checkpoint",
    fits: ["loads", "law", "rivals"],
    weight: 8,
    text: "The army has put a checkpoint on the coast road this week.",
    left: { product: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_new_chief",
    fits: ["law", "town"],
    weight: 6,
    text: "The new police chief hasn't been to dinner yet.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_election",
    fits: ["town", "law", "money"],
    weight: 6,
    text: "It's an election year, and every politician wants a photo of a raid.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  },

  // ---- Rivals ----
  {
    id: "tw_tailor_boys",
    fits: ["rivals", "loads"],
    when: { cast: { tailor: { status: "active" } } },
    weight: 8,
    text: "The Tailor's boys were seen on this road yesterday, in two trucks.",
    left: { fear: "-s" },
    right: { heat: "+s" }
  },
  {
    id: "tw_funeral_week",
    fits: ["rivals", "crew", "rituals"],
    weight: 6,
    text: "There have been three funerals this week, and the town is tired of them.",
    right: { loyalty: "-s" }
  },
  {
    id: "tw_partners_ask",
    fits: ["orders", "rivals", "money"],
    weight: 6,
    text: "The Partners asked about you this morning, by phone, politely.",
    left: { fear: "-s" },
    right: { loyalty: "+s" }
  },
  {
    id: "tw_gun_in_car",
    fits: ["crew", "loads", "law"],
    weight: 6,
    text: "There's a pistol in the glove box that isn't yours.",
    left: { heat: "-s" },
    right: { heat: "+s" }
  }
]);
