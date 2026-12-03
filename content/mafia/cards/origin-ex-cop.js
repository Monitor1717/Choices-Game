// The Ex-Cop's own cards (DESIGN.md 19.5). Old colleagues, old arrests who remember
// you, and a family that uses what you know and never forgets where you learned it.
// Three of them form the arc that can end in Old Partner.
Game.pack("mafia").cards([

  // ---- Arc: Old Partner ----
  {
    id: "excop_prokop_in_trouble",
    title: "Your Old Partner",
    arc: "excop_partner",
    tags: ["law", "favors"],
    when: { origin: "ex_cop", turn: { min: 4 }, cast: { prokop: { status: "active" } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.booth",
    text: "{prokop} buys you [[breakfast|coffee and eggs]] at [[the diner|the lunch counter]] you used to stake out from. Internal Affairs is on him, the people who took your pension. His lawyer needs [[a few thousand|five thousand]]. Lending it [[costs money|costs cash|costs you money]]. Refusing costs face.",
    left: {
      label: "Lend him the money.",
      meters: { cash: "-m", loyalty: "-s" },
      set: ["arc_excop_lent"],
      cast: { prokop: { bond: 1 } },
      result: "You lend it. He cries a little into his eggs, the way he did the night you both shot at the same man and missed. [[Fourteen|Twelve|Sixteen]] years is a long time."
    },
    right: {
      label: "Refuse. You're out.",
      meters: { cash: "+s", respect: "-s" },
      set: ["arc_excop_lent"],
      cast: { prokop: { bond: -1 } },
      result: "You tell him you're out. He says nobody is out, you of all people should know that, and leaves you with the check."
    }
  },
  {
    id: "excop_prokop_asks",
    title: "Just Curious",
    arc: "excop_partner",
    tags: ["law", "crew"],
    when: { origin: "ex_cop", flags: { has: ["arc_excop_lent"] }, since: { arc_excop_lent: { min: 3 } },
            cast: { prokop: { status: "active" } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.street",
    text: "{prokop} keeps asking about the family [[lately|over every lunch]]: who runs [[which corner|which game|which pier]], who {crumbs} answers to. Just curious, like an old cop. You know that tone. Feeding him junk costs loyalty if it shows. Telling him nothing [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Feed him something useless.",
      meters: { loyalty: "-s", heat: "-s" },
      set: ["arc_excop_fed"],
      result: "You tell him something true and useless about a card game that closed in [[1979|1981|1977]]. He writes it down. He was never a good actor."
    },
    right: {
      label: "Tell him nothing.",
      meters: { loyalty: "+s", heat: "+s" },
      set: ["arc_excop_fed"],
      cast: { prokop: { bond: -1 } },
      result: "You tell him nothing, pleasantly, for [[an hour|two hours|a whole lunch]]. He stops asking. He doesn't stop calling, which is its own kind of answer."
    }
  },
  {
    id: "excop_under_the_bridge",
    title: "Under the Bridge",
    arc: "excop_partner",
    tags: ["law"],
    when: { origin: "ex_cop", flags: { has: ["arc_excop_fed"] }, since: { arc_excop_fed: { min: 3 } },
            cast: { prokop: { status: "active" } } },
    weight: 55,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.night",
    text: "{prokop} asks to meet under the Ferry Street bridge, where you met informants. He's sweating, in November. You taught him where to tape a microphone. Talking to him anyway is a risk. Walking away [[draws heat|brings heat|draws attention]] and costs loyalty.",
    left: {
      label: "Talk to him anyway.",
      meters: { loyalty: "+s", respect: "+s" },
      end: "old_partner",
      result: "You talk to him anyway. He was your partner. You look him in the eye the whole time, and never once at his chest."
    },
    right: {
      label: "Walk away.",
      meters: { loyalty: "-m", heat: "+m" },
      cast: { prokop: { bond: -2 } },
      result: "You walk away without a word. {prokop} stands under the bridge for a long time, alone, with the tape running."
    }
  },

  // ---- What you know ----
  {
    id: "excop_how_they_build_it",
    title: "How They Build It",
    tags: ["law", "orders"],
    when: { origin: "ex_cop" },
    weight: { base: 16, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 70 } }, mul: 2 }] },
    cooldown: 12,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} [[wants you|asks you|would like you]] to look at [[his phone, his car, and his bakery|his car, his bakery, and his phone|his bakery, his books, and his car]] and say how a cop would build a case on him. Teaching him [[costs face|costs you face|costs some face]]. Playing dumb [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Walk him through it.",
      meters: { heat: "-m", respect: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "You walk him through it: [[the pay phone, the trash, the brother-in-law|the trash, the bank, the girlfriend|the phone bill, the trash, the cousin]]. {crumbs} listens to every word and trusts you a little less for knowing."
    },
    right: {
      label: "Refuse. Play dumb.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You say you forget all that. {crumbs} says nobody forgets that. He's right. You remember all of it. It's all you have."
    }
  },
  {
    id: "excop_an_old_arrest",
    title: "You Remember Me",
    tags: ["rivals", "crew"],
    when: { origin: "ex_cop" },
    weight: { base: 16, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 70 } }, mul: 2 }] },
    cooldown: 10,
    speaker: "arrest",
    slots: { arrest: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{arrest} did six years on a warrant you wrote. Now he's made, at the next table, telling the Anchor Room about the cop who kicked his door in. Correcting him [[draws heat|brings heat|draws attention]]. Buying him a drink costs real face.",
    left: {
      label: "Buy him a drink.",
      meters: { respect: "-l", cash: "-s" },
      result: "You buy him a drink. He toasts “the good old days,” loudly. Everyone drinks to it. Nobody drinks to it more than he does."
    },
    right: {
      label: "Stand up and correct him.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You correct one detail, at length, out on the sidewalk. He never tells the story in your hearing again. He tells it everywhere else."
    }
  },
  {
    id: "excop_the_badge",
    title: "The Badge",
    tags: ["crew", "rituals"],
    when: { origin: "ex_cop" },
    weight: 14,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You never turned in your badge. You told IA you lost it [[in the move|in the move|at the shore]]. It's in [[a coffee can|a sock|a cigar box]] in your closet. Throwing it in the river [[costs face|costs you face|costs some face]]. Keeping it [[costs loyalty|costs you loyalty|costs some loyalty]], if [[the family|{crumbs}]] finds it.",
    left: {
      label: "Throw it in the river.",
      meters: { loyalty: "+m", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You drop it off the [[Ferry Street bridge|ferry slip|Kiln Street bridge]] at [[three|two|four]] in the morning. It doesn't even splash. Fourteen years, and it doesn't even splash."
    },
    right: {
      label: "Keep the badge hidden.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You keep it. Some nights you take it out and look at it. Once you use it to get out of [[a parking ticket|a speeding ticket|a tow]], which feels worse than anything."
    }
  },
  {
    id: "excop_the_retirement_party",
    title: "Somebody's Retirement",
    tags: ["law", "rituals"],
    when: { origin: "ex_cop" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 70 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { sergeant: { person: "cop" } },
    background: "bg.bar",
    text: "{sergeant} is retiring, and the invitation came to your old address. Everybody from the Fourth will be there, and half would like to know what you do now. Going [[draws heat|brings heat|draws the heat]]. Staying home [[costs face|costs you face|costs some face]], and the gossip.",
    left: {
      label: "Go. Pick up gossip.",
      meters: { loyalty: "+m", heat: "+m" },
      set: ["knows_precinct"],
      result: "You go. You drink their beer, and listen to their stories, and learn which judge is sick and which squad is being cut. Old habits."
    },
    right: {
      label: "Stay home.",
      meters: { respect: "-s", heat: "-s" },
      result: "You stay home. {sergeant.first} calls the next day and says they toasted you anyway, the half that would. It's more than you expected."
    }
  },
  {
    id: "excop_the_precinct_gossip",
    title: "What the Fourth Is Doing",
    tags: ["law", "money"],
    when: { origin: "ex_cop", flags: { has: ["knows_precinct"] }, since: { knows_precinct: { min: 2 } } },
    weight: 22,
    maxPerRun: 1,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.bakery",
    text: "{boss|cap} heard you were at a cop's retirement party, wants everything, starting with the sick judge, and calls the party a test either way. Telling all [[draws heat|brings heat|draws attention]]. Telling nothing costs loyalty.",
    left: {
      label: "Tell him nothing.",
      meters: { loyalty: "-m", respect: "+s" },
      clear: ["knows_precinct"],
      result: "You say it was a party, with cake. {boss|cap} smiles and says he loves cake. He asks about the cake for the rest of the year."
    },
    right: {
      label: "Tell him all of it.",
      meters: { loyalty: "+m", heat: "+s" },
      clear: ["knows_precinct"],
      result: "You tell him all of it. Two weeks later the sick judge recuses himself from a case for health reasons. Nobody thanks you. Everyone notices."
    }
  },
  {
    id: "excop_okoro_remembers",
    title: "Dirty",
    tags: ["law"],
    when: { origin: "ex_cop", cast: { okoro: { status: "active" } } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 70 } }, mul: 2 }] },
    cooldown: 14,
    speaker: "okoro",
    background: "bg.street",
    text: "{okoro} stops you [[outside the bakery|at a red light|in the church parking lot]]. She sent your file to Internal Affairs, she says, and kept [[a copy|copies]]. Needling her back [[draws heat|brings heat|draws attention]]. Saying nothing [[costs face|costs you face|costs some face]].",
    left: {
      label: "Say nothing.",
      meters: { heat: "+s", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You say nothing. You were a cop. You know saying nothing is the only thing that has never once been used against anyone."
    },
    right: {
      label: "Needle her back.",
      meters: { heat: "+m", respect: "+m" },
      cast: { okoro: { bond: -1 } },
      result: "You ask whether the government's pension is any good. She laughs, [[genuinely|for real|out loud]]. Then she writes something down."
    }
  },
  {
    id: "excop_the_test",
    title: "Prove It",
    tags: ["crew", "orders"],
    when: { origin: "ex_cop", turn: { min: 3 } },
    weight: 16,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { mark: { person: "wiseguy" } },
    background: "bg.night",
    text: "{crumbs} has a job for you: {mark} owes, and has stopped answering his door. Doing it ends any chance of going back, and [[draws heat|brings heat|draws the heat]]. Another way [[costs loyalty|costs you loyalty|costs some loyalty]]. {crumbs} knows that. That's the job.",
    left: {
      label: "Find another way.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You find his sister's address and his bookie's, and collect without touching him. {crumbs} gets his money and says it doesn't count."
    },
    right: {
      label: "Do the collection job.",
      meters: { loyalty: "+m", heat: "+m" },
      add: { style_violent: 1 },
      cast: { crumbs: { bond: 1 } },
      result: "You knock, the way you used to knock, and {mark.first} opens up, the way they always did. {crumbs} stops calling you “officer” after that."
    }
  }
]);
