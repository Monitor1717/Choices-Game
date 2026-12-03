// Twists: one sentence and one extra meter move that the engine can attach to a card
// that allows them (DESIGN.md 20.3). On those cards the careful choice is on the left
// and the bold choice is on the right, so a twist can raise the price of either
// without knowing the card. Lines are 80 characters at most.
Game.pack("velden").twists([

  // ---- Watched ----
  {
    id: "tw_gray_car",
    fits: ["tradecraft", "sources", "home", "safehouse"],
    when: { meters: { suspicion: { min: 40 } } },
    weight: 10,
    text: "A gray car has been parked across the street since breakfast.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_clicking_phone",
    fits: ["home", "service", "sources"],
    when: { meters: { suspicion: { min: 50 } } },
    weight: 8,
    text: "Your telephone has started clicking again when you pick it up.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_new_doorman",
    fits: ["home", "safehouse"],
    weight: 6,
    text: "Your building has a new doorman, and he already knows your name.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_same_tram",
    fits: ["tradecraft", "east", "sources"],
    when: { meters: { suspicion: { min: 55 } } },
    weight: 8,
    text: "The same woman with a string bag has been on your last three trams.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_searchlight",
    fits: ["east", "bridges", "defectors"],
    weight: 8,
    text: "The searchlights on the wall have been sweeping twice as often this week.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_reporter_asking",
    fits: ["press", "capital", "service"],
    weight: 6,
    text: "A reporter from the capital has been asking the porters about you.",
    left: { reputation: "-s" },
    right: { suspicion: "+s" }
  },

  // ---- The Service ----
  {
    id: "tw_audit",
    fits: ["service", "registry", "sources"],
    weight: 8,
    text: "Accounts has asked for every receipt you signed since the spring.",
    left: { trust: "+s" },
    right: { trust: "-s" }
  },
  {
    id: "tw_ashgrove_asks",
    fits: ["service", "mole", "registry"],
    when: { cast: { ashgrove: { status: "active" } } },
    weight: 8,
    text: "{ashgrove} has asked, very casually, to see your appointment diary.",
    left: { trust: "+s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_vos_watching",
    fits: ["service", "sources", "recruiting"],
    when: { cast: { vos: { status: "active" } } },
    weight: 10,
    text: "{vos} is reading your last three reports, with a red pencil.",
    left: { trust: "+s" },
    right: { reputation: "+s", trust: "-s" }
  },
  {
    id: "tw_haldane_lunch",
    fits: ["capital", "service"],
    when: { cast: { haldane: { status: "active" } } },
    weight: 6,
    text: "{haldane} wants a word at lunch tomorrow, and won't say about what.",
    left: { trust: "+s" },
    right: { reputation: "+s", trust: "-s" }
  },
  {
    id: "tw_inspection",
    fits: ["service", "safehouse", "registry"],
    weight: 6,
    text: "An inspector from head office is in the building all week.",
    left: { trust: "+s" },
    right: { trust: "-s" }
  },
  {
    id: "tw_budget_cut",
    fits: ["sources", "recruiting", "safehouse"],
    weight: 8,
    text: "The station's budget was cut by a fifth in the new year.",
    left: { assets: "-s" },
    right: { assets: "-s" }
  },
  {
    id: "tw_new_deputy",
    fits: ["service", "capital"],
    weight: 6,
    text: "The new deputy wants results he can show the Committee by Easter.",
    left: { reputation: "-s" },
    right: { reputation: "+s" }
  },

  // ---- Sources ----
  {
    id: "tw_source_nervous",
    fits: ["sources", "recruiting", "east"],
    weight: 10,
    text: "Your best source has missed two meetings in a row.",
    left: { assets: "+s" },
    right: { assets: "-s" }
  },
  {
    id: "tw_source_wife",
    fits: ["sources", "home"],
    weight: 6,
    text: "A source's wife has started asking where he goes on Thursdays.",
    left: { assets: "+s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_frieda_warns",
    fits: ["cafe", "sources", "tradecraft"],
    when: { cast: { frieda: { status: "active" } } },
    weight: 8,
    text: "{frieda} has turned the café's ashtrays upside down today.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_film_jammed",
    fits: ["tradecraft", "registry", "sources"],
    weight: 6,
    text: "The last roll of film came back blank, and nobody knows why.",
    left: { assets: "-s" },
    right: { assets: "-s" }
  },
  {
    id: "tw_walk_in_rumor",
    fits: ["defectors", "east", "recruiting"],
    weight: 6,
    text: "The East has sent three fake defectors this year. Everyone knows it.",
    left: { trust: "+s" },
    right: { trust: "-s" }
  },

  // ---- The East ----
  {
    id: "tw_reinholt_back",
    fits: ["east", "duel", "bridges"],
    when: { cast: { reinholt: { status: "active" } } },
    weight: 8,
    text: "{reinholt} is back from leave, and his people are busy again.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_crackdown",
    fits: ["east", "defectors", "sources"],
    weight: 8,
    text: "The East arrested forty people last week for listening to the wrong radio.",
    left: { assets: "-s" },
    right: { assets: "-s", reputation: "+s" }
  },
  {
    id: "tw_new_checkpoint",
    fits: ["bridges", "east"],
    weight: 6,
    text: "The East has put a second checkpoint on every bridge since Sunday.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_fog",
    fits: ["bridges", "tradecraft", "east"],
    weight: 6,
    text: "A thick fog has sat on the river for three days.",
    left: { assets: "-s" },
    right: { suspicion: "-s" }
  },

  // ---- The city ----
  {
    id: "tw_kovac_around",
    fits: ["police", "city", "safehouse"],
    when: { cast: { kovac: { status: "active" } } },
    weight: 8,
    text: "{kovac}'s men have been asking at the kiosks along your street.",
    left: { suspicion: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_lotte_story",
    fits: ["press", "capital", "mole"],
    when: { cast: { lotte: { status: "active" } } },
    weight: 8,
    text: "{lotte} is writing a long piece about the Service, with photographs.",
    left: { reputation: "-s" },
    right: { reputation: "+s", suspicion: "+s" }
  },
  {
    id: "tw_strike",
    fits: ["city", "capital", "press"],
    weight: 6,
    text: "The trams are on strike, and the whole city is walking.",
    left: { assets: "-s" },
    right: { suspicion: "-s" }
  },
  {
    id: "tw_summit",
    fits: ["capital", "service", "duel"],
    weight: 6,
    text: "There's a summit in the capital next month. Nobody wants a scandal.",
    left: { trust: "+s" },
    right: { trust: "-s" }
  },

  // ---- Home ----
  {
    id: "tw_clare_waiting",
    fits: ["home"],
    when: { cast: { home: { status: "active" } } },
    weight: 10,
    text: "{home} has kept dinner warm for you three nights running.",
    left: { reputation: "-s" },
    right: { reputation: "+s" }
  },
  {
    id: "tw_no_sleep",
    fits: ["home", "service", "tradecraft"],
    weight: 6,
    text: "You haven't slept more than four hours a night all month.",
    left: { reputation: "-s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_birthday",
    fits: ["home", "cafe"],
    weight: 4,
    text: "It's your birthday, and the only card came from the East.",
    left: { suspicion: "+s" },
    right: { suspicion: "+s" }
  },
  {
    id: "tw_winter",
    fits: ["safehouse", "city", "east"],
    weight: 6,
    text: "It's the coldest January in twenty years, and the coal is late.",
    left: { assets: "-s" },
    right: { trust: "-s" }
  }
]);
