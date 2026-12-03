// Arc: the Morrow marriage (DESIGN.md 25.5). Morrow's prince would marry the Queen and
// join the two crowns. Speak for the match and it ends at the altar; speak against it and
// you find the other bride; handle the dowry and it counts you. Four endings: The River
// Wedding, The Broken Match, The Other Bride, The Dowry.
// Counters: mm_match (how far you pushed it), mm_proof (the other bride), mm_skim (the dowry).
Game.pack("court").cards([

  // ---- The invitation ----
  {
    id: "mm_the_proposal",
    title: "A Prince of Morrow",
    arc: "marriage",
    tags: ["morrow", "queen"],
    when: { rank: { min: "courtier" }, turn: { min: 14 }, flags: { lacks: ["mm_open"] } },
    weight: 12,
    maxPerRun: 1,
    speaker: "ambassador",
    slots: { gift: { pool: "gift" } },
    background: "bg.river",
    text: "{ambassador|cap} sends you {gift} and a question: would the Queen take Morrow's prince, [[a widower|a younger son|a scholar]] of forty, as her husband? Speaking for it makes you Morrow's friend. Speaking against it makes Morrow your enemy.",
    left: {
      label: "Speak for the match.",
      meters: { purse: "+l", repute: "-l" },
      set: ["mm_open", "mm_for"],
      add: { mm_match: 1 },
      cast: { ambassador: { remember: "took_his_gift" } },
      result: "You mention it to {queen} over cards. She says she's too old to marry. Then she asks how tall he is."
    },
    right: {
      label: "Speak against it.",
      meters: { repute: "+l", allies: "-l" },
      set: ["mm_open", "mm_against"],
      cast: { ambassador: { remember: "refused_his_gift" } },
      result: "You tell the council a foreign king means a foreign court. {hale} agrees, loudly. {ambassador|cap} sends for his gift back."
    }
  },

  // ---- For the match ----
  {
    id: "mm_the_portrait",
    title: "The Portrait",
    arc: "marriage",
    tags: ["morrow", "queen"],
    when: { flags: { has: ["mm_for"] }, since: { mm_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "The prince's portrait arrives from Morrow, and it flatters him by [[ten|fifteen|twenty]] years. Hanging it in {room} by candlelight helps the match along. Telling the Queen it flatters him costs Morrow's goodwill.",
    left: {
      label: "Hang it by candlelight.",
      meters: { grace: "+m", repute: "-m" },
      add: { mm_match: 1 },
      result: "She stops in front of it twice, and the second time she smiles. The painter is paid double, from a Morrow purse."
    },
    right: {
      label: "Tell her it flatters him.",
      meters: { repute: "+s", allies: "-m" },
      result: "She laughs, and says all portraits lie, including hers. {ambassador|cap} hears what you said by supper."
    }
  },
  {
    id: "mm_the_river_forts",
    title: "The River Forts",
    arc: "marriage",
    tags: ["morrow", "council"],
    when: { flags: { has: ["mm_for"] }, count: { mm_match: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "vell",
    background: "bg.council",
    text: "The marriage treaty hands Morrow the [[two|three|four]] river forts as a wedding gift. {vell} says nobody will read that far. Leaving the clause in keeps the match alive. Striking it costs you Morrow, and maybe the wedding.",
    left: {
      label: "Strike the forts clause.",
      meters: { repute: "+m", allies: "-m" },
      cast: { ambassador: { bond: -1 } },
      result: "The clause goes. {ambassador|cap} goes pale, then gracious, and the talks go on, slower. Ardell keeps its forts, for now."
    },
    right: {
      label: "Leave the clause in.",
      meters: { allies: "+m", repute: "-m" },
      add: { mm_match: 1 },
      result: "Nobody reads that far, except {varga}, who reads everything. She asks you, at the door, who'll hold the river."
    }
  },
  {
    id: "mm_the_wedding",
    title: "The Altar",
    arc: "marriage",
    tags: ["morrow", "queen"],
    when: { rank: { min: "steward" }, flags: { has: ["mm_for"] }, count: { mm_match: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "queen",
    background: "bg.chapel",
    text: "On the wedding morning {queen} asks you, alone, the last time she'll ask anyone: should she? Saying yes joins the crowns and makes you Morrow's man in Ardell. Saying no stops it at the altar, and Morrow will want blood.",
    left: {
      label: "Tell her yes.",
      meters: { purse: "+xl", repute: "-xl" },
      end: "the_river_wedding",
      result: "She marries him at noon. By the next spring Morrow's flag flies beside hers, then above it, and you have a Morrow title."
    },
    right: {
      label: "Tell her no.",
      meters: { repute: "+xl", allies: "-xl" },
      end: "the_broken_match",
      result: "She walks out of the chapel in her wedding gown. By the summer there are Morrow ships on the river, and your name on their list."
    }
  },

  // ---- Against the match ----
  {
    id: "mm_the_rumor",
    title: "Another Wife",
    arc: "marriage",
    tags: ["morrow", "secrets"],
    when: { flags: { has: ["mm_against"] }, since: { mm_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { maid: { person: "morrow" } },
    background: "bg.town",
    text: "{maid}, lately of the prince's household in Morrow, says he already has a wife, married in secret in a [[village|hunting lodge|chapel by a mill]]. Paying for {maid.his} story costs a fortune. Ignoring it costs you the best weapon you'll find.",
    left: {
      label: "Pay for the story.",
      meters: { repute: "+m", purse: "-s" },
      add: { mm_proof: 1 },
      result: "{maid.first} tells you everything, slowly, with the price going up each hour. You get a place and a date."
    },
    right: {
      label: "Send {maid.first} away.",
      meters: { purse: "+s", repute: "-s" },
      result: "{maid.first} goes to {hale} instead, who pays nothing and preaches it on Sunday, without names. The match slows anyway."
    }
  },
  {
    id: "mm_the_marriage_lines",
    title: "The Marriage Lines",
    arc: "marriage",
    tags: ["morrow", "letters"],
    when: { flags: { has: ["mm_against"] }, count: { mm_proof: { min: 1 } }, since: { mm_open: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { priest: { person: "cleric" } },
    background: "bg.chapel",
    text: "{priest}, who married the prince in secret, has the marriage lines and will sell them for [[a living|a bishopric|forty crowns]]. Buying them costs your purse and a priest's silence. Refusing leaves the match alive.",
    left: {
      label: "Buy the marriage lines.",
      meters: { repute: "+m", purse: "-m" },
      add: { mm_proof: 1 },
      result: "You get the lines in a sealed packet. {priest.first} leaves the country on the same tide, richer and very nervous."
    },
    right: {
      label: "Refuse the priest.",
      meters: { purse: "+s", repute: "-m" },
      result: "{priest.first} sells them to the Ambassador instead, who burns them. The match goes on, cleaner than before."
    }
  },
  {
    id: "mm_the_other_bride",
    title: "The Other Bride",
    arc: "marriage",
    tags: ["morrow", "queen"],
    when: { flags: { has: ["mm_against"] }, count: { mm_proof: { min: 2 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.throne",
    text: "You hold the marriage lines that prove Morrow's prince is already married. Showing them to the Queen ends the match and makes you the one who saw her shamed. Selling them to the Ambassador costs the match nothing and buys you an estate.",
    left: {
      label: "Show the Queen the lines.",
      meters: { repute: "+xl", grace: "-xl" },
      end: "the_other_bride",
      cast: { queen: { remember: "crossed_her" } },
      result: "She reads them standing up. The match is over in an hour. She never looks at you again without remembering that hour."
    },
    right: {
      label: "Sell them to the Ambassador.",
      meters: { purse: "+xl", repute: "-m" },
      cast: { ambassador: { bond: 1 } },
      result: "{ambassador|cap} pays in land, across the river, where you can't easily visit it. The match goes on, and you go to the wedding."
    }
  },

  // ---- The dowry ----
  {
    id: "mm_the_dowry_chests",
    title: "The Dowry Chests",
    arc: "marriage",
    tags: ["morrow", "fenn"],
    when: { flags: { has: ["mm_open"] }, since: { mm_open: { min: 3 } }, rank: { min: "courtier" } },
    weight: 50,
    maxPerRun: 1,
    speaker: "fenn",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.town",
    text: "{fenn} has the contract to carry Morrow's dowry into the Treasury, and says {sum} could fall out of the chests on the way, for both of you. Taking a share costs you if anyone counts. Refusing costs you Fenn's friendship.",
    left: {
      label: "Refuse Fenn's share.",
      meters: { repute: "+s", allies: "-m" },
      cast: { fenn: { bond: -1 } },
      result: "{fenn} says he admires a clean pair of hands, and finds a dirtier pair by Thursday. The chests arrive a little light anyway."
    },
    right: {
      label: "Take your share.",
      meters: { purse: "+l", repute: "-m" },
      set: ["mm_skimming"],
      add: { mm_skim: 1 },
      result: "Your share comes in a wine cask with a false bottom. The wine is excellent. {fenn} sends the cask back empty for the next time."
    }
  },
  {
    id: "mm_the_count",
    title: "The Count",
    arc: "marriage",
    tags: ["money", "council"],
    when: { count: { mm_skim: { min: 1 } }, since: { mm_skimming: { min: 4 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "vell",
    background: "bg.council",
    text: "The Treasury counts the dowry and finds it [[light|short|underweight]] by a lord's fortune. {vell} wants to know who carried it. Repaying it from your own purse quietly ruins you. Blaming the Morrow clerks brings an inquiry to your door.",
    left: {
      label: "Repay it quietly.",
      meters: { repute: "+s", purse: "-xl" },
      result: "You sell your plate and your horses. The chests are full again by the count's second day. {fenn} sends condolences."
    },
    right: {
      label: "Blame the Morrow clerks.",
      meters: { allies: "+s", repute: "-m" },
      end: "the_dowry",
      result: "Morrow sends its clerks with their own ledgers. Their ledgers are very good. Yours has a wine cask in it."
    }
  }
]);
