// The Shop Steward's own cards. The local, the garage, and the pension fund that
// everyone at the Club can see from upstairs. Three of them form the arc that can
// end in The Pension Fund.
Game.pack("cityhall").cards([

  // ---- Arc: The Pension Fund ----
  {
    id: "stew_the_loan",
    title: "A Loan",
    arc: "stew_pension",
    tags: ["money", "club"],
    when: { origin: "steward", turn: { min: 5 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "kubiak",
    background: "bg.club",
    text: "{kubiak|cap} needs fall campaign money fast and eyes the local's idle pension fund: a short loan, back by spring, papers drawn. Moving it [[risks scandal|invites scandal|risks a scandal]]. Refusing [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Move the money.",
      meters: { chest: "+l", scandal: "+m" },
      set: ["stew_moved"],
      result: "You sign the transfer in the room above the bakery. {kubiak|cap} puts the papers in a drawer, the same drawer as always."
    },
    right: {
      label: "Say it's the drivers' money.",
      meters: { party: "-m", approval: "+s" },
      cast: { kubiak: { bond: -1 } },
      result: "{kubiak|cap} says he understands completely. The Club's endorsement of the local's contract arrives a month late."
    }
  },
  {
    id: "stew_the_auditor",
    title: "Spring",
    arc: "stew_pension",
    tags: ["money", "law"],
    when: { origin: "steward", flags: { has: ["stew_moved"] }, since: { stew_moved: { min: 3 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "Spring, and the Club hasn't repaid the pension loan. The auditor comes in [[five weeks|a month|six weeks]]; the money is yard signs and a nice dinner now. Repaying it yourself costs a fortune. More time [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Repay it from your own chest.",
      meters: { chest: "-l", scandal: "-s" },
      set: ["stew_repaid"],
      result: "You empty the war chest to fill the hole. The auditor finds nothing. The Club notices that you paid its debt, and does not say thank you."
    },
    right: {
      label: "Ask the Club for more time.",
      meters: { party: "+s", scandal: "+m" },
      set: ["stew_stalled"],
      result: "{kubiak|cap} says it is coming. He says it the way the bus schedule says the bus is coming."
    }
  },
  {
    id: "stew_the_drivers",
    title: "The Drivers",
    arc: "stew_pension",
    tags: ["law", "precinct"],
    when: { origin: "steward", flags: { has: ["stew_stalled"] }, since: { stew_stalled: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.precinct",
    text: "The auditor reads the books in the garage office while drivers watch through the window. The man whose job you saved waves. The truth brings scandal and [[costs votes|costs you votes|costs some votes]]. A Club loan [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Tell the drivers the truth.",
      meters: { approval: "-m", scandal: "+l" },
      end: "the_pension_fund",
      result: "You go out to the drivers and tell them where their money went. Nobody says anything. Then they all go back to work."
    },
    right: {
      label: "Borrow from the Club.",
      meters: { party: "-l", chest: "-m" },
      result: "The Club covers it, at the Club's rate, by the end of the day. The auditor finds a fund that is complete and a steward who looks very tired."
    }
  },

  // ---- The Steward's other cards ----
  {
    id: "stew_the_contract_vote",
    title: "Ratify",
    tags: ["precinct", "orders"],
    when: { origin: "steward" },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.precinct",
    text: [
      { when: { flags: { has: ["steward_fought"] } },
        say: "The city's offer is two percent and no new hires. The Club wants the local to ratify it before the election. The driver you saved holds a sign in back. A strike costs Club favor. Ratifying costs votes." },
      "The city's offer is two percent and no new hires. The Club wants the local to ratify it before the election, and quietly. The drivers want a strike, loudly. A strike costs Club favor. Ratifying costs votes."
    ],
    left: {
      label: "Recommend they strike.",
      meters: { approval: "+m", party: "-m", chest: "-s" },
      result: "The buses stop for nine days. The city gives three percent. The Club gives you nothing, and remembers the nine days."
    },
    right: {
      label: "Recommend they ratify.",
      meters: { party: "+m", approval: "-m" },
      result: "It passes by forty votes. The Club is grateful. Half the garage stops saying good morning to you."
    }
  },
  {
    id: "stew_the_overtime",
    title: "Overtime",
    tags: ["money", "favors"],
    when: { origin: "steward", rank: { min: "alderman" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { driver: { person: "voterman" } },
    background: "bg.precinct",
    text: [
      { when: { flags: { has: ["stew_repaid"] } },
        say: "{driver}, a friend of twenty years, is logging [[ninety|eighty|a hundred]] hours of overtime a week. His pension is figured on his last year. It comes from the fund you refilled. Letting it ride risks scandal. Cutting him costs votes." },
      "{driver}, a friend of twenty years, has logged [[ninety|eighty|a hundred]] hours of overtime a week for a year. His pension is figured on his last year, and the garage noticed. Letting it ride risks scandal. Cutting him costs votes."
    ],
    left: {
      label: "Let him finish the year.",
      meters: { approval: "+s", scandal: "+s" },
      result: "He retires in June on a pension bigger than the Mayor's salary. {delia} finds out in July."
    },
    right: {
      label: "Cut his hours back.",
      meters: { approval: "-m", scandal: "-s", party: "+s" },
      result: "He cuts back. He tells everyone at the garage that you forgot where you came from. He might be right."
    }
  }
]);
