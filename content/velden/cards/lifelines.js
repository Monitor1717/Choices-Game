// Lifelines (DESIGN.md 7.5 and 14.7). Each cancels one meter ending, once per run,
// at most 2 per run. Both choices pull the meter back by at least l, and both cost
// something. The engine shows the first one in pack order whose when passes. Every
// one needs a bond of 2 with someone, so each is earned.
Game.pack("velden").cards([

  {
    id: "life_kovac_loses_it",
    kind: "lifeline",
    title: "Lost in the Post",
    intercepts: { meter: "suspicion", edge: "max" },
    when: { cast: { kovac: { status: "active", bond: { min: 2 } } } },
    speaker: "kovac",
    background: "bg.street",
    text: "The Directorate has asked the police, through [[three|two|four]] polite channels, for everything on you. {kovac} has the file. Files go missing in the post, he says. Letting it go missing puts you in his debt. Hiding costs your network a month.",
    left: {
      label: "Let the file go missing.",
      meters: { suspicion: "-l", trust: "-m" },
      cast: { kovac: { bond: -1 } },
      result: "The file never arrives anywhere. {kovac} never mentions it again, so the price, you gather, is still to be named."
    },
    right: {
      label: "Go to ground for a month.",
      meters: { suspicion: "-l", assets: "-s" },
      result: "You spend a month in a flat over a bakery, and your sources spend it wondering if you're dead. Some of them decide you are."
    }
  },
  {
    id: "life_frieda_cousin",
    kind: "lifeline",
    title: "Frieda's Cousin",
    intercepts: { meter: "assets", edge: "min" },
    when: { cast: { frieda: { status: "active", bond: { min: 2 } } } },
    speaker: "frieda",
    background: "bg.cafe",
    text: "Your last source is gone. {frieda} says her cousin drives a [[bread van|laundry van|brewery lorry]] through the Mill Gate every morning, and the guards never look inside. Using him risks her family. Buying a new network empties the reserve.",
    left: {
      label: "Use the cousin.",
      meters: { assets: "+l", suspicion: "+m" },
      cast: { frieda: { bond: -1 } },
      result: "The cousin carries a letter over and three back. By spring you have a network again, and {frieda} has a cousin with a bad conscience."
    },
    right: {
      label: "Pay for a new network.",
      meters: { assets: "+l", trust: "-m" },
      result: "You spend the station's whole reserve on two new sources in a month. Accounts sends a memo. Then Accounts sends someone."
    }
  },
  {
    id: "life_lotte_profile",
    kind: "lifeline",
    title: "A Profile in the Paper",
    intercepts: { meter: "reputation", edge: "min" },
    when: { cast: { lotte: { status: "active", bond: { min: 2 } } } },
    speaker: "lotte",
    background: "bg.cafe",
    text: "Nobody at the Service calls back. {lotte} offers to write a profile of you, unnamed but [[unmistakable|recognizable|obvious]], as the officer who stayed. Being named brings the Directorate's photographers. Praising your section instead loses you officers.",
    left: {
      label: "Give her the interview.",
      meters: { reputation: "+l", suspicion: "+m" },
      cast: { lotte: { bond: -1 } },
      result: "The profile runs on a Saturday. By Monday three people at the Service are returning your calls, and the Directorate has a new photograph for its file."
    },
    right: {
      label: "Ask her to praise your section.",
      meters: { reputation: "+l", assets: "-m" },
      result: "{lotte} writes about the section and never names you. Your officers are delighted. Two of them are poached by the capital within the month."
    }
  },
  {
    id: "life_vos_vouches",
    kind: "lifeline",
    title: "Vos Vouches",
    intercepts: { meter: "trust", edge: "min" },
    when: { cast: { vos: { status: "active", bond: { min: 2 } } } },
    speaker: "vos",
    background: "bg.office",
    text: "The car to the country house comes Monday. {vos} says she can stop it by putting her own name on yours, in writing, which she's never done. If you're wrong about yourself, [[she goes too|she goes first|it ends her]]. Sitting the interview costs your sources.",
    left: {
      label: "Let her sign for you.",
      meters: { trust: "+l", reputation: "-m" },
      cast: { vos: { bond: -1 } },
      result: "The car is cancelled. {vos} doesn't mention it again, but she starts reading your cables before they go out, every one."
    },
    right: {
      label: "Sit the interview first.",
      meters: { trust: "+l", assets: "-s" },
      result: "Two weeks, one country house, the same forty questions. You answer them all, and come back to find your sources reassigned."
    }
  }
]);
