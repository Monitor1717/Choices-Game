// Core cards for the top of the ladder: the Chief, in the capital.
// The Service itself, the ministers who pay for it, and the other side's Chief.
Game.pack("velden").cards([

  {
    id: "top_the_committee_hearing",
    title: "The Hearing",
    tags: ["capital", "money"],
    when: { rank: "chief" },
    speaker: "committee",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "{committee|cap} wants to know, in a closed hearing, what the Service did with [[last year's money|the special fund|the reserve]]. A true answer names operations, like {secret}. A [[vague|short|modest]] one costs next year's money.",
    left: {
      label: "Name two operations.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "The ministers are impressed, and one of them is indiscreet at a dinner. By summer, both operations are known in the East."
    },
    right: {
      label: "Say little. Smile.",
      meters: { assets: "-s", trust: "+s" },
      result: "The ministers cut the budget by a tenth, out of pique. The operations continue, more slowly, on the money that's left."
    }
  },
  {
    id: "top_the_other_chief",
    title: "A Letter from the East",
    tags: ["east", "duel"],
    when: { rank: "chief" },
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.ministry",
    text: "The Directorate's Chief writes privately through a [[neutral embassy|bishop|bank]], proposing neither side kill officers near {crossing}. Answering opens a channel someone will call treason. Ignoring it leaves the killing [[as it is|where it stands|to go on]].",
    left: {
      label: "Write back. Agree.",
      meters: { trust: "-m", reputation: "+m" },
      result: "Nobody is killed for two years, on either side. When the letters come out, a minister calls you a traitor, in a voice he keeps for elections."
    },
    right: {
      label: "Leave it unanswered.",
      meters: { trust: "+l", suspicion: "+s" },
      result: "No reply goes back. That winter a Service officer is found in the river in the East, and you read the report twice."
    }
  },
  {
    id: "top_the_memoirs",
    title: "The Memoirs",
    tags: ["capital", "press"],
    when: { rank: "chief" },
    speaker: "narrator",
    slots: { old: { person: "officer" }, secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "{old}, retired, is publishing memoirs [[abroad|in a magazine|in installments]], and the manuscript names living sources and {secret}. Suing makes it [[famous|a bestseller|news]]. Letting it run gets people killed, and only some of them are yours.",
    left: {
      label: "Take it to court.",
      meters: { suspicion: "+m", trust: "+s", reputation: "-s" },
      result: "The court bans the book. Every newspaper in Europe prints the parts that were banned, next to your photograph."
    },
    right: {
      label: "Buy every copy quietly.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "The Service buys the first printing through three bookshops. {old.first} is delighted with the sales, and writes a second volume."
    }
  },
  {
    id: "top_the_purge",
    title: "Clean House",
    tags: ["mole", "service"],
    when: { rank: "chief" },
    speaker: "ashgrove",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "{ashgrove} wants authority to vet every officer in the Service, starting with whoever saw {secret}. A sweep might find the mole. It would also stop the Service working for [[a year|six months|a winter]], and make every officer its enemy.",
    left: {
      label: "Authorize the sweep.",
      add: { style_hardball: 1 },
      meters: { trust: "+m", assets: "-m", reputation: "-s" },
      result: "The sweep finds two officers selling small secrets and no mole at all. Forty good officers resign, insulted. Ashgrove calls it a success."
    },
    right: {
      label: "Refuse it.",
      meters: { reputation: "+m", trust: "-m", suspicion: "-s" },
      result: "{ashgrove} accepts it with a short bow. That night a copy of your refusal is filed in a cabinet you don't have the key to."
    }
  },
  {
    id: "top_the_summit",
    title: "The Summit",
    tags: ["capital", "orders"],
    when: { rank: "chief" },
    speaker: "committee",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "There's a summit in a neutral city [[next month|in the spring|in a fortnight]], and the Prime Minister wants {secret} and the other side's offer. Running every source flat out gets the answer. It also burns sources you'll need [[after the summit|next year|later]].",
    left: {
      label: "Run every source flat out.",
      meters: { reputation: "+l", assets: "-m" },
      result: "The Prime Minister knows their offer before they make it, and looks very wise. Four sources are arrested in the weeks after."
    },
    right: {
      label: "Run only the safe ones.",
      meters: { trust: "-m", suspicion: "-s", assets: "+s" },
      result: "The briefing is thin. The Prime Minister is surprised twice at the table, and asks the Committee afterward what the Service is for."
    }
  },
  {
    id: "top_the_successor",
    title: "The Deputy",
    tags: ["service", "capital"],
    when: { rank: "chief" },
    speaker: "narrator",
    slots: { deputy: { person: "officer" }, spot: { pool: "spot" } },
    background: "bg.ministry",
    text: "Your deputy, {deputy}, is brilliant, ambitious, and [[lunching|dining|shooting]] with ministers. Keeping {deputy.him} close means meetings at {spot}. Posting {deputy.him} [[abroad|south|east]] looks like fear, because it is.",
    left: {
      label: "Keep the deputy close.",
      meters: { reputation: "+m", trust: "-s" },
      result: "{deputy.first} is loyal, efficient, and in the Committee's corridor every Thursday. You start leaving your door open, to hear the corridor."
    },
    right: {
      label: "Post the deputy away.",
      meters: { trust: "+s", reputation: "-m", suspicion: "-s" },
      result: "{deputy.first} goes to a distant station with a handshake and a smile. The smile reaches the Committee before {deputy.he} does."
    }
  },
  {
    id: "top_the_satellite",
    title: "The New Machines",
    tags: ["capital", "money"],
    when: { rank: "chief" },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "The Committee wants to spend [[next year's money|the new budget|the reserve]] on [[listening machines|satellites|computers]] instead of officers. Machines don't defect, and can hear {secret}. They can't sit with a frightened clerk and know when to stop talking.",
    left: {
      label: "Buy the machines.",
      meters: { assets: "+m", reputation: "-m" },
      result: "The machines hear everything and understand very little. Your old officers retire to the coast and write each other bitter letters."
    },
    right: {
      label: "Fight for the officers.",
      meters: { trust: "-m", assets: "+s", suspicion: "-s" },
      result: "You keep the officers, and lose the argument for the next budget. The machines go to the allies, who share very little of what they hear."
    }
  },
  {
    id: "top_the_garden_party",
    title: "The Garden Party",
    tags: ["capital", "rituals"],
    when: { rank: "chief" },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.park",
    text: "At a [[palace|consulate|ministry]] garden party, a Directorate man asks if you'd meet his Chief, informally, in the rose garden. He was born on {east}. Going is scandal if seen. Declining shuts a [[twenty|thirty|ten]]-year door.",
    left: {
      label: "Walk to the rose garden.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "Their Chief is shorter than his photographs and quotes a poet you both like. Nothing is agreed. A photographer in a hedge gets the picture."
    },
    right: {
      label: "Decline and keep walking.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-l", reputation: "-s" },
      result: "You eat a cucumber sandwich and talk to a bishop about bees. The door closes, politely. It's still closed when you retire."
    }
  }
]);
