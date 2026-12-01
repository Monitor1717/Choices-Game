// Earning cards for Capo and up (DESIGN.md 8.2). At the top, every choice is
// multiplied by the rank's stakes, and the shared deck drains cash faster than a
// captain can earn it. These are the rackets a captain or boss lives on: both
// sides earn, and the question is what the earning costs.
Game.pack("mafia").cards([

  {
    id: "top_the_vending_machines",
    title: "Cigarette Machines",
    tags: ["money", "vice"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 12,
    speaker: "narrator",
    background: "bg.bar",
    slots: { seller: { person: "townsman" } },
    text: "{seller}, a man with a [[warehouse|garage|basement]] full of cigarette machines would like a partner. Every bar in Port Calder needs one. Every bar in Port Calder will take one, if the right partner asks.",
    left: {
      label: "Push them on every bar.",
      meters: { cash: "+l", heat: "+m" },
      add: { style_greedy: 1 },
      result: "Three hundred machines by spring. One bar says no, and then it says yes. The quarters come in by the truckload."
    },
    right: {
      label: "Go in on a few bars.",
      meters: { cash: "+m", respect: "-m" },
      result: "Twelve machines, in twelve bars that were going to say yes anyway. The quarters add up slowly, and nobody notices."
    }
  },
  {
    id: "top_the_contract",
    title: "The Hospital Contract",
    tags: ["money", "favors"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.office",
    slots: { steward: { person: "townsman" }, day: { pool: "day" } },
    text: "The county is building [[a hospital|a high school|a courthouse|a parking garage]], and the concrete has to come from somebody. {steward}, the union steward, would like to know whose concrete. He'd like to know by {day}.",
    left: {
      label: "Take the whole concrete job.",
      meters: { cash: "+l", heat: "+m", loyalty: "-m" },
      result: "Your concrete goes into every floor. The hospital opens two years late and well over budget. Your envelope opens early."
    },
    right: {
      label: "Ask for no-show jobs only.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "Six men from your crew go on the payroll and never once see the hospital. They're very grateful, and very bored."
    }
  },
  {
    id: "top_the_garages",
    title: "The Garages",
    tags: ["money", "collections"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 12,
    speaker: "narrator",
    slots: { man: { person: "wiseguy" } },
    background: "bg.street",
    text: "{man} runs the cash booths at four parking garages downtown. Nobody counts the cars. He'd like to know how much of the uncounted money you'd like.",
    left: {
      label: "Skim heavy.",
      meters: { cash: "+l", loyalty: "-m" },
      result: "Half of every booth. {man.first} grumbles about his end. The garage owners start counting the cars."
    },
    right: {
      label: "Skim lightly.",
      meters: { cash: "+m", respect: "-m" },
      result: "A little from every booth, every night. The garages never notice. {man.first} thinks you're getting soft."
    }
  },
  {
    id: "top_the_carting",
    title: "The Carting Routes",
    tags: ["money", "rivals"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 16,
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.yard",
    text: "Garbage carting routes on the [[east|west|north|south]] side are coming up, and {rival} wants them too. Every restaurant pays for carting. Nobody shops around for a garbage man twice.",
    left: {
      label: "Take them all.",
      meters: { cash: "+l", respect: "+m", heat: "+m" },
      result: "You take every route. One of their trucks catches fire in a lot, which nobody can explain. The routes are yours."
    },
    right: {
      label: "Split the routes.",
      meters: { cash: "+m", respect: "-m" },
      result: "You split that side of town down Ferry Street. Half of the routes, and none of the trouble. The trucks run on time."
    }
  },
  {
    id: "top_the_supply",
    title: "Bread, Linen, Ice",
    tags: ["money", "protected"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 12,
    speaker: "narrator",
    background: "bg.linen",
    text: "Every restaurant in your territory buys [[bread, linen, and ice|bread, linen, and ice, every week|ice, linen, and bread]]. They could buy them from [[anybody|anyone at all|a dozen companies]]. They could also buy them from a company you own, at [[a price you set|your price|a price you choose]].",
    left: {
      label: "Sell them just the linen.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "Your linen goes on [[every table in the territory|every table from Kiln Street to the docks|every table you can see]]. The tablecloths are a little expensive. Nobody complains about tablecloths."
    },
    right: {
      label: "Sell them all three.",
      meters: { cash: "+l", heat: "+m" },
      add: { style_greedy: 1 },
      result: "You sell them all three, at your prices. The restaurants raise theirs. The newspaper notices the price of [[a sandwich|a plate of veal|a cup of coffee]]."
    }
  },
  {
    id: "top_the_buses",
    title: "The Buses",
    tags: ["vice", "money"],
    when: { rank: { min: "capo" } },
    weight: 8,
    cooldown: 14,
    speaker: "narrator",
    slots: { day: { pool: "day" } },
    background: "bg.street",
    text: "Buses leave Port Calder every {day} for the casinos down the shore, full of retirees with [[rolls of quarters|coin cups|their pension checks]]. The man who runs the buses would pay [[well|very well|handsomely|nicely|well, monthly]] for a friend.",
    left: {
      label: "Run the buses yourself.",
      meters: { cash: "+l", heat: "+m", loyalty: "-m" },
      result: "Your buses, your drivers, and a card game in the back seat on the way down. The retirees arrive broke and happy."
    },
    right: {
      label: "Take his money. Protect him.",
      meters: { cash: "+m", respect: "-m" },
      result: "You take a cut of every ticket. The retirees lose their quarters at the shore, and some of the loss finds its way to you."
    }
  },
  {
    id: "top_the_quiet_money",
    title: "Clean Money",
    tags: ["money", "law"],
    when: { rank: { min: "underboss" } },
    weight: 8,
    cooldown: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "Your accountant has found a car dealership, two laundromats, and a funeral home that would all like a silent partner. Silent partners pay taxes. Taxes are the one thing the government believes.",
    left: {
      label: "Go in clean. Pay the taxes.",
      meters: { cash: "+m", heat: "-m", respect: "-m" },
      result: "You pay every dollar the government asks for. Your accountant calls it the most expensive alibi in Port Calder. It works."
    },
    right: {
      label: "Skim the funeral home.",
      meters: { cash: "+l", heat: "+m" },
      result: "Funerals are a cash business, and grief doesn't ask for receipts. The money comes in black-bordered envelopes."
    }
  },
  {
    id: "top_the_tribute_week",
    title: "Tribute Week",
    tags: ["collections", "crew"],
    when: { rank: { min: "underboss" } },
    weight: 8,
    cooldown: 14,
    speaker: "narrator",
    background: "bg.linen",
    text: "Every captain's tribute comes in the same week[[| of December| before Christmas]], in envelopes, by hand. One captain sends a little extra and a note asking for [[a favor|a favor for his son|a favor, a small one]]. The others send exactly what they owe.",
    left: {
      label: "Keep it. Grant the favor.",
      meters: { cash: "+l", loyalty: "-m" },
      result: "You keep the extra and grant the favor. The next week three captains send extra, each with a note. You're a market now."
    },
    right: {
      label: "Return the extra.",
      meters: { cash: "+m", respect: "+m", loyalty: "-m" },
      result: "You send the extra back with no note. The captain understands. The others hear about it and stop sending notes at all."
    }
  }
]);
