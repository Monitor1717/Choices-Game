// Core cards for every rank: home, the press, and the people who remember.
Game.pack("cityhall").cards([

  {
    id: "all_the_kitchen_table",
    title: "Dinner",
    tags: ["home"],
    when: { cast: { june: { status: "active" } } },
    speaker: "june",
    background: "bg.home",
    text: "{june} has kept dinner warm [[three nights|four nights|every night]] this week. Tonight the note on the plate says the dinner is in the dog. One more promise costs you at home. Skipping the Club's dinner costs Club favor.",
    left: {
      label: "Promise after the election.",
      meters: { party: "+s", approval: "-s", chest: "+s" },
      cast: { june: { bond: -1 } },
      result: "There is always another election. {june} knows this better than you do."
    },
    right: {
      label: "Skip the Club's dinner.",
      meters: { party: "-m", approval: "+s" },
      cast: { june: { bond: 1 } },
      result: "You stay home. Nobody at the Club says anything, which at the Club is saying something."
    }
  },
  {
    id: "all_kowal_the_light",
    title: "The Corner",
    tags: ["precinct", "favors"],
    when: { flags: { has: ["kowal_promised"] }, turn: { min: 6 }, cast: { kowal: { status: "active" } } },
    weight: 30,
    maxPerRun: 1,
    speaker: "kowal",
    background: "bg.street",
    text: "{kowal} waits on her porch, under the streetlight you promised her, still dark. She points at it the way you point at a dog that did something on the rug. Stalling costs the senior center's votes. A crew tonight costs money and a favor.",
    left: {
      label: "Say the city is working on it.",
      meters: { party: "+s", approval: "-m" },
      cast: { kowal: { bond: -2, remember: "the_promise" } },
      result: "She nods. She has heard it before. She tells everyone at the senior center that you are one of the ones who does not come back."
    },
    right: {
      label: "Get it fixed tonight.",
      meters: { approval: "+m", party: "-s", chest: "-s" },
      cast: { kowal: { bond: 2, remember: "kept_it" } },
      result: "It is on by nine. She turns her porch light off, since she does not need it now. The block hears about it by morning."
    }
  },
  {
    id: "all_the_endorsement",
    title: "The Endorsement",
    tags: ["press", "precinct"],
    when: {},
    speaker: "narrator",
    slots: { pol: { person: "press" } },
    background: "bg.newsroom",
    text: "{pol}, editor of [[the Polish weekly|the neighborhood weekly|the church bulletin]], will endorse you for a full page of ads. Thirty thousand readers. Buying [[costs money|costs cash|costs you money]]. Asking on merit [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Buy the page.",
      meters: { chest: "-s", approval: "+m" },
      result: "The endorsement runs on page one. The ad runs on page two. Everyone reads page one."
    },
    right: {
      label: "Ask for it on the merits.",
      meters: { approval: "-m", party: "+s", chest: "+s" },
      result: "{pol.first} endorses your opponent, on the merits, next to his full-page ad."
    }
  },
  {
    id: "all_the_old_friend",
    title: "An Old Friend",
    tags: ["favors", "home"],
    when: {},
    speaker: "voter",
    slots: { voter: { person: "voter" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.diner",
    text: "{voter} sat next to you in [[the fourth grade|homeroom|Sunday school]], and needs {sum} for the rent, rather than go to the man on Brewer's Row. Lending it costs {sum}. A program costs an old friend, and the block hears.",
    left: {
      label: "Lend it.",
      meters: { chest: "-m", approval: "+m" },
      add: { style_generous: 1 },
      result: "{voter.first} pays it back in six months, with a pie. The pie is better than the interest would have been."
    },
    right: {
      label: "Send {voter.him} to a program.",
      meters: { approval: "-m", party: "+m", chest: "+m" },
      result: "The program has a form and a waiting list. {voter.first} goes to the man on Brewer's Row instead."
    }
  },
  {
    id: "all_the_reform_debate",
    title: "The Debate",
    tags: ["rivals", "press"],
    when: { cast: { gloria: { status: "active" } } },
    speaker: "gloria",
    slots: { spot: { pool: "spot" } },
    background: "bg.chamber",
    text: "{gloria} challenges you to debate at {spot} on [[ghost payrolls|no-bid contracts|the Club's hiring list]], with [[charts|slides|a pointer]] and the Ledger's editors. A substitute [[costs votes|costs you votes|costs some votes]]. Debating [[risks scandal|invites scandal|risks a scandal]].",
    left: {
      label: "Send a substitute.",
      meters: { approval: "-m", party: "+s", scandal: "-s" },
      result: "Your substitute is a retired alderman who falls asleep during her closing. It is on the news."
    },
    right: {
      label: "Debate her.",
      meters: { scandal: "+s", approval: "+s" },
      result: "You lose on the facts and win on the jokes. The papers call it a draw. The Club calls it unnecessary."
    }
  },
  {
    id: "all_the_lindqvist_bill",
    title: "Billable",
    tags: ["law", "money"],
    when: { flags: { has: ["lawyer_hired"] } },
    speaker: "narrator",
    background: "bg.office",
    text: "Lindqvist bills [[forty|sixty-two|thirty-eight]] hours, including six of “reflection” and a lunch you don't recall. He never cuts a bill. Paying [[costs money|costs cash|costs you money]]. Sending it to the Club [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Pay it.",
      meters: { chest: "-m", scandal: "-s" },
      result: "You pay it. Lindqvist sends a note thanking you for your business, which he bills you for."
    },
    right: {
      label: "Ask the Club to pay it.",
      meters: { party: "-m", chest: "+s" },
      result: "The Club pays it. {kubiak|cap} adds a line to the small notebook he keeps about you."
    }
  },

  // ---- Reputation: what the precinct has decided about you ----
  {
    id: "all_the_reputation_greedy",
    title: "Known",
    tags: ["money", "favors"],
    when: { count: { style_greedy: { min: 2 } } },
    weight: 14,
    speaker: "builder",
    slots: { builder: { person: "builder" }, contract: { pool: "contract" } },
    background: "bg.diner",
    text: "Word is you [[can be reasoned with|are practical|understand how things work]]. {builder} buys breakfast, mentions {contract}, and offers a fundraiser [[he's holding|at his brother's|on his boat]]. Going [[risks scandal|invites scandal|risks a scandal]]. Paying your own [[costs money|costs cash|costs you money]].",
    left: {
      label: "Go to the fundraiser.",
      meters: { chest: "+l", scandal: "+m" },
      result: "It raises more than your last two campaigns together. Every check is legal. Every check has a name on it, too."
    },
    right: {
      label: "Pay for your own breakfast.",
      meters: { chest: "-s", scandal: "-m", party: "-s" },
      result: "{builder.first} looks hurt, then curious. He tells people you have changed. Nobody believes him yet."
    }
  },
  {
    id: "all_the_reputation_hardball",
    title: "Feared",
    tags: ["club", "rivals"],
    when: { count: { style_hardball: { min: 2 } } },
    weight: 14,
    speaker: "pol",
    slots: { pol: { person: "pol" } },
    background: "bg.club",
    text: "{pol} heard what you did to [[the last captain who crossed you|the print shop|a man who skipped a turkey]] and pledges {pol.his} precinct [[on everything|this spring|from now on]]. Reminding {pol.him} [[costs votes|costs you votes|costs some votes]]. Easing off [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Remind {pol.him} why.",
      meters: { party: "+m", approval: "-m", chest: "+s" },
      result: "You let {pol.first} pay for lunch and pick the restaurant. {pol.he|cap} picks the one you like. {pol.he|cap} has done some research."
    },
    right: {
      label: "Tell {pol.him} to relax.",
      meters: { approval: "+s", party: "-m" },
      result: "{pol.first} relaxes a little too much, and votes the wrong way in June. You were warned, by yourself."
    }
  },
  {
    id: "all_the_reputation_generous",
    title: "Soft Touch",
    tags: ["favors", "precinct"],
    when: { count: { style_generous: { min: 2 } } },
    weight: 14,
    speaker: "voter",
    slots: { voter: { person: "voter" }, spot: { pool: "spot" } },
    background: "bg.street",
    text: "A Saturday line at your door now. {voter}, first, needs [[a funeral|a roof|a lawyer for {voter.his} son]] paid. A benefit [[risks scandal|invites scandal|risks a scandal]]. Closing the door [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Hold a benefit for them.",
      meters: { chest: "+m", scandal: "+s" },
      result: "The benefit at {spot} covers {voter.first} and three others. Someone asks where the rest went. It went to the next three."
    },
    right: {
      label: "Close the door this once.",
      meters: { approval: "-m", chest: "+m", scandal: "-s" },
      result: "{voter.first} goes home. The line is shorter the next Saturday, and so is your welcome on the block."
    }
  }
]);
