// The Clerk's own cards (DESIGN.md 24.4). The registry, the carbons you keep for
// insurance, and the people who would like to buy them. The carbons lead to The
// Carbon Copies; staying invisible too long leads to The Vault.
Game.pack("velden").cards([

  {
    id: "clerk_the_old_registrar",
    title: "The Old Registrar",
    tags: ["registry", "service"],
    when: { origin: "clerk", turn: { min: 3 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "registrar",
    slots: { registrar: { person: "officer" }, secret: { pool: "secret" } },
    background: "bg.office",
    text: "{registrar}, who has run the registry for [[thirty|twenty-eight|thirty-five]] years, offers to show you where files like {secret} go to be forgotten. Learning it gives you the Service's attic. It also makes you one of two who know.",
    left: {
      label: "Learn the attic.",
      meters: { reputation: "+m", suspicion: "+s" },
      set: ["clerk_attic"],
      result: "{registrar.first} shows you a cabinet behind a cabinet. Inside are files on officers who are now very senior, and one on {registrar.him}."
    },
    right: {
      label: "Say you'd rather not know.",
      meters: { trust: "+s", reputation: "-m", suspicion: "-s" },
      result: "{registrar.first} nods and goes back to {registrar.his} tea. When {registrar.he} retires, the secret retires too, mostly."
    }
  },
  {
    id: "clerk_the_carbons",
    title: "Insurance",
    tags: ["registry", "home"],
    when: { origin: "clerk", turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.flat",
    text: "You've been bringing home carbons of the cables you type, like {secret}, [[a few at a time|one a week|a page a day]], in your coat lining. It's insurance. Keeping them is a crime. Burning them leaves you no bargain.",
    left: {
      label: "Keep them in a box.",
      meters: { reputation: "+s", suspicion: "+m" },
      set: ["clerk_carbons"],
      result: "They go in a hatbox on top of the wardrobe. Every time someone comes to the flat, you look at the wardrobe, and then away."
    },
    right: {
      label: "Burn them all.",
      meters: { suspicion: "-m", assets: "-s" },
      result: "You burn them in the sink, page by page, with the window open. The neighbors complain about the smell. You feel lighter, and poorer."
    }
  },
  {
    id: "clerk_the_buyer",
    title: "The Buyer",
    tags: ["registry", "east", "money"],
    when: { origin: "clerk", flags: { has: ["clerk_carbons"] }, since: { clerk_carbons: { min: 4 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "buyer",
    slots: { buyer: { person: "east" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.cafe",
    text: "{buyer}, a [[polite|nervous|well-dressed]] stranger at the café, knows about the hatbox and would pay {sum} for one carbon, any carbon. Selling one makes you rich and owned. Reporting {buyer.him} means explaining how {buyer.he} knew.",
    left: {
      label: "Sell one carbon.",
      meters: { assets: "+l", suspicion: "+m" },
      set: ["clerk_sold"],
      result: "You choose the dullest cable in the box. {buyer.first} pays in an envelope and thanks you as if you'd lent {buyer.him} an umbrella."
    },
    right: {
      label: "Report the buyer.",
      meters: { trust: "+m", reputation: "-m" },
      clear: ["clerk_carbons"],
      cast: { ashgrove: { bond: 1 } },
      result: "{ashgrove} takes the hatbox and your statement, and thanks you for your honesty. He says it the way doctors say “interesting.”"
    }
  },
  {
    id: "clerk_the_raid",
    title: "The Raid",
    tags: ["registry", "mole"],
    when: { origin: "clerk", flags: { has: ["clerk_sold"] }, since: { clerk_sold: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "vos",
    slots: { east: { pool: "east" } },
    background: "bg.quay",
    text: "{vos} mentions, over [[coffee|lunch|a cigarette]], that the allies raided a flat on {east} and found Service carbons, typed in the registry. Waiting means hoping nobody checks the typewriters. Confessing ends your rise, not your life.",
    left: {
      label: "Wait. Deny everything.",
      meters: { suspicion: "+l", trust: "-m" },
      end: "the_carbon_copies",
      result: "They check the typewriters. Each one has a flaw in the letter e. Yours has a flaw in the letter e and the letter t."
    },
    right: {
      label: "Confess to Vos.",
      meters: { trust: "-l", reputation: "-m" },
      clear: ["clerk_sold", "clerk_carbons"],
      cast: { vos: { bond: 1, remember: "covered_for_her" } },
      result: "{vos} listens without a word. Then she loses a file, a whole file, for the first time in her career. You owe her the rest of yours."
    }
  },
  {
    id: "clerk_the_misfiled",
    title: "Misfiled",
    tags: ["registry", "mole"],
    when: { origin: "clerk", rank: { max: "case_officer" }, flags: { has: ["clerk_attic"] } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The file on {secret} has been misfiled [[twice|three times|again]] by the same senior officer. It might be carelessness, or someone hiding it from counterintelligence. Reporting it costs you a senior friend. Ignoring it costs you sleep.",
    left: {
      label: "Report it to Ashgrove.",
      meters: { trust: "+m", assets: "-s", reputation: "-s" },
      cast: { ashgrove: { bond: 1 } },
      result: "{ashgrove} thanks you and asks you to keep watching that officer's files, and his own, an odd request to make of a clerk."
    },
    right: {
      label: "Refile it. Say nothing.",
      meters: { reputation: "+s", suspicion: "+s" },
      result: "You refile it correctly. The next week it's misfiled again, under the same wrong letter, as if someone were answering you."
    }
  },
  {
    id: "clerk_the_typist_returns",
    title: "The Typist Again",
    tags: ["sources", "money"],
    when: { origin: "clerk", flags: { has: ["clerk_paid_own"] }, turn: { min: 8 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "The typist you paid out of pocket is waiting at {spot}. The operation went well. Now a spouse has found the money and wants some too. Paying makes it a family business. Refusing lets the spouse decide what comes next.",
    left: {
      label: "Pay the spouse too.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "The spouse takes the money and shakes your hand too hard: a better source than the typist, it turns out, and much worse company."
    },
    right: {
      label: "Refuse the spouse.",
      meters: { suspicion: "+m", assets: "+s" },
      clear: ["clerk_paid_own"],
      result: "The typist stops coming. A month later a man you've never met asks Frieda, loudly, where the generous clerk drinks."
    }
  }
]);
