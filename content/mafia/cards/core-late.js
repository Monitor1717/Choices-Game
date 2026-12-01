// Late cards: the life catching up. They only come after four years in (turn 16 or
// later) and show up more the longer a career runs. Most are forced moves at size l
// or xl: the meter moves either way, and the choice is about what else you pay.
// Until promotions arrive (Milestone 2) these are what raise the stakes over time.
Game.pack("mafia").cards([
  {
    id: "late_the_corkboard",
    title: "The Ninth Floor",
    tags: ["law"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "narrator",
    background: "bg.office",
    text: "A [[cousin|neighbor|nephew]] who [[cleans offices|mops floors|empties the trash]] in the federal building says your face is on a corkboard on the ninth floor now, with a [[red|green|blue]] string running from you to {crumbs}. The string is [[new|new this month|fresh|new since spring]]. The corkboard isn't.",
    left: {
      label: "Ignore it. Keep working.",
      meters: { heat: "+xl", respect: "+m" },
      result: "You tell the crew about the string, and they laugh, and it becomes a story. A man on the ninth floor hears the story too."
    },
    right: {
      label: "Cut back on everything.",
      meters: { heat: "+l", cash: "-m" },
      add: { style_quiet: 1 },
      result: "You stop doing anything worth a string. The money stops too. The corkboard stays up, a little dusty, waiting."
    }
  },
  {
    id: "late_the_take",
    title: "Same Road, Every Year",
    tags: ["scores"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "renzo",
    background: "bg.night",
    text: "{renzo} [[knows|plays cards with|drinks with]] a man in the racetrack counting room. The [[Labor Day|Fourth of July|Memorial Day]] take goes to the bank in one armored car, [[two guards|one guard|three guards]], [[same road|same route|same streets|same bridge]], every year. Nobody in Port Calder has ever done anything this big. That's the point.",
    left: {
      label: "Run the whole thing.",
      meters: { cash: "+xl", heat: "+l", respect: "+m" },
      add: { style_greedy: 1 },
      result: "Your plan, your crew, your night. It's the biggest score in the history of Port Calder, and everybody knows whose it was."
    },
    right: {
      label: "Take your end, quietly.",
      meters: { cash: "+l", heat: "+m" },
      result: "It goes perfectly. You take your end and spend none of it. Half the crew buys boats the same week and names them after horses."
    }
  },
  {
    id: "late_the_second_route",
    title: "The Docks Too",
    tags: ["money", "crew"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.docks",
    text: "{crumbs} is giving you the docks on top of what you have: [[the fish market|the fish auction|the ice house]], the bait shop, [[the chandlery|the net loft|the fuel dock]], and a [[crane operator|harbor pilot|tugboat captain]] who pays to be left alone. The money [[doubles|doubles, nearly|about doubles|more than doubles]]. So does everything else.",
    left: {
      label: "Take all of it.",
      meters: { cash: "+xl", heat: "+m" },
      add: { style_greedy: 1 },
      result: "Twice the stops, twice the envelopes. You buy a second coat for the second set of pockets. A man in a parked car counts your stops."
    },
    right: {
      label: "Give half to {renzo}.",
      meters: { cash: "+m", loyalty: "-s" },
      cast: { renzo: { bond: 1 } },
      result: "You hand {renzo} half the stops, and he nearly cries. {crumbs} raises an eyebrow at the charity and remembers it."
    }
  },
  {
    id: "late_kids_on_the_block",
    title: "They Comb Their Hair Like You",
    tags: ["crew"],
    when: { rank: { max: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "Kids on Mercer Street comb their hair like you and say your name the way you used to say {crumbs}'s. {kid}, sixteen, wants to work for you. Not for the crew. For you.",
    left: {
      label: "Put him to work.",
      meters: { respect: "+xl", loyalty: "-m", heat: "+s" },
      result: "He runs your slips, then your errands, then three of his friends do. {crumbs} counts your people and doesn't like the number."
    },
    right: {
      label: "Tell him to finish school.",
      meters: { respect: "+l", cash: "-s" },
      add: { style_generous: 1 },
      result: "You give him money for books and tell him to spend it on books. He tells the whole block, and your name gets bigger anyway."
    }
  },
  {
    id: "late_hold_this",
    title: "Somebody Who Can Hold Things",
    tags: ["orders"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} needs somebody to hold [[a gun that has been used|the second set of books|four hundred thousand in old bills|a dead man's ledger]] for [[a year|a while|six months]]. Somebody [[reliable|reliable|reliable, he says]]. He says reliable [[the way other men say beautiful|the way other men say amen|like other men say beautiful]].",
    left: {
      label: "Hold it at your place.",
      meters: { loyalty: "+xl", heat: "+s" },
      result: "It goes in the wall behind your [[water heater|furnace|kitchen cabinets]]. Every time a car slows down outside, you think about the wall."
    },
    right: {
      label: "Pay to stash it elsewhere.",
      meters: { loyalty: "+l", cash: "-s", heat: "+s" },
      result: "You rent [[a storage unit|a garage on Pell Street|a locker at the bus station]] under a dead man's name and pay a year up front. {crumbs} likes that. He likes it a little too much."
    }
  },
  {
    id: "late_a_bad_year",
    title: "Everybody's Envelope Is Light",
    tags: ["money"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "narrator",
    background: "bg.office",
    text: "The [[linen contract|trucking local|parking lots|union pension loans]] dried up over [[the winter|the spring|one bad season]], and [[the new mall|a new casino|the new highway]] across the bridge took what was left. Everybody's envelope is [[light|thin|short]]. Yours has to go up anyway.",
    left: {
      label: "Cover them yourself.",
      meters: { cash: "-xl", loyalty: "+m" },
      add: { style_generous: 1 },
      result: "Your runners get the same envelope as always. You eat at your mother's twice a week and sell the good watch."
    },
    right: {
      label: "Short your runners.",
      meters: { cash: "-l", loyalty: "-l" },
      add: { style_greedy: 1 },
      result: "You give your runners half and explain the economy. They listen politely. One of them starts running for somebody else."
    }
  },
  {
    id: "late_passed_over",
    title: "Thirty-One Years Old",
    tags: ["crew"],
    when: { rank: { max: "soldier" }, turn: { min: 24 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "younger",
    slots: { younger: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "{younger}, who's thirty-one and has never done a day inside, has been given the Dock Road crew. The whole street notices that it wasn't you. {crumbs} asks you to drive him around and show him the stops.",
    left: {
      label: "Send somebody else.",
      meters: { respect: "-m", loyalty: "-m" },
      result: "You send a kid. {younger.first} takes it the way you meant it. The street decides you're bitter, which is worse than passed over."
    },
    right: {
      label: "Show him the stops.",
      meters: { respect: "-xl", loyalty: "+m" },
      result: "You introduce him at every stop like a nephew. The owners look at you a little differently after. Softer."
    }
  },
  {
    id: "late_the_better_offer",
    title: "Why You",
    tags: ["rivals", "crew"],
    when: { rank: { max: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "tramontana",
    background: "bg.booth",
    slots: { bar: { pool: "bar" } },
    text: "Over lunch at {bar}, {tramontana} [[offered|has offered|is offering]] you your own crew across the bridge, a real end, and a car. You haven't said yes. You haven't said no. {crumbs} has already heard that he asked, and he's wondering why you.",
    left: {
      label: "Turn him down, loudly.",
      meters: { loyalty: "-s", respect: "+m" },
      cast: { tramontana: { bond: -1 } },
      result: "You tell him no at {bar}, loud enough to carry. {crumbs} hears that too. He still wants to know why they asked."
    },
    right: {
      label: "Take the meeting.",
      meters: { loyalty: "-xl", cash: "+m", respect: "+s" },
      cast: { tramontana: { bond: 1 } },
      result: "Lunch, then a ride in the car. You say you'll think about it. {crumbs} gets a full report, down to what you ordered."
    }
  },
  {
    id: "late_the_agent_retires",
    title: "A Different File",
    tags: ["law"],
    when: { rank: { max: "soldier" }, turn: { min: 24 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "The agent who carried your file for [[years|a decade|eleven years]] has retired to [[Arizona|Florida|a lake in Maine]]. [[The new one|His replacement|The new agent]] has a different file, and you aren't in it. For the first time since you started, nobody is watching you [[at all|that you know of|that you can see|at all, it seems]].",
    left: {
      label: "Ease up and enjoy it.",
      meters: { heat: "-xl", loyalty: "-m" },
      result: "You go to a ball game and sit in the sun. At the bakery they notice how relaxed you look, and wonder what you traded for it."
    },
    right: {
      label: "Stay careful anyway.",
      meters: { heat: "-m", cash: "-s" },
      add: { style_quiet: 1 },
      result: "You keep using payphones and buying alibis you no longer need. The habits cost money. You keep them anyway."
    }
  },
  {
    id: "late_the_will",
    title: "Gratitude, or Spite",
    tags: ["money"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "lindqvist",
    slots: {
      dead: { person: "townsman" },
      shop: { pool: "business", tags: ["protected"] }
    },
    background: "bg.office",
    text: "{dead}, who paid you three points a week for eleven years, has died and left you {shop} in his will. {lindqvist} can't tell whether it was gratitude or spite. The deed has your name on it, in full.",
    left: {
      label: "Sell it fast.",
      meters: { cash: "+xl", respect: "-s" },
      result: "You sell it to the first man with cash, at half what it's worth. The widow tells the whole parish what you did with the gift."
    },
    right: {
      label: "Keep it. Run it.",
      meters: { cash: "+l", heat: "+s" },
      result: "You own {shop} now, with your name on the license. You've never had your name on anything before. It feels like a mistake."
    }
  },
  {
    id: "late_kids_from_the_heights",
    title: "Nobody Told Them",
    tags: ["rivals", "disputes"],
    when: { rank: { max: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "narrator",
    background: "bg.street",
    text: "A crew of [[kids|teenagers|young punks|boys]] from the Heights has been sticking up your blocks: the pharmacy, [[the luncheonette|the shoe store|the deli]], [[the candy store|the bakery|the dry cleaner]]. Nobody told them whose blocks these are. [[Everybody is waiting|The whole street is waiting|The owners are waiting]] to see if somebody will.",
    left: {
      label: "Handle it yourself.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You find them in a basement with the pharmacy's register. Two go to the hospital and one goes to his aunt in Ohio. The blocks are yours."
    },
    right: {
      label: "Let {crumbs} handle it.",
      meters: { respect: "-l", loyalty: "+s" },
      result: "{crumbs} sends two of his own, who handle it in a day. The owners send their thanks to {crumbs}. Not to you."
    }
  },
  {
    id: "late_somebody_elses_trial",
    title: "Every Agent in the City",
    tags: ["law"],
    when: { rank: { max: "soldier" }, turn: { min: 16 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Another family's trial has [[every agent in the city|half the FBI|every agent in the state]] sitting in a courtroom downtown for the season. For [[three months|three months|a whole season]] nobody is watching anybody. {crumbs} [[says not to trust it|calls it a trap|smells a setup]], and then goes [[on vacation|to Florida|fishing]].",
    left: {
      label: "Do some business.",
      meters: { heat: "-l", cash: "+l", loyalty: "-s" },
      add: { style_greedy: 1 },
      result: "Three months of everything you've been putting off. Nobody follows you once. [[The agents come back tan from the courtroom lights.|The agents come back tired and pleased with themselves.|The agents come back with new haircuts.]]"
    },
    right: {
      label: "Stay home anyway.",
      meters: { heat: "-xl", cash: "-m" },
      add: { style_quiet: 1 },
      result: "You spend the season being boring on purpose. When the agents come back, your file hasn't grown a page. Your savings have shrunk a few."
    }
  },
  {
    id: "late_pop",
    title: "Pop",
    tags: ["crew", "disputes"],
    when: { rank: { max: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, maybe nineteen, calls you “Pop” in front of his friends on the corner. Not to be cute. He has no idea who you are, and neither do his friends, and none of them get up.",
    left: {
      label: "Teach them who you are.",
      meters: { respect: "-l", heat: "+m" },
      add: { style_violent: 1 },
      result: "He gets up. He gets up slowly, after. The corner learns your name, and also that you beat up teenagers now."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-xl", loyalty: "+s" },
      result: "You laugh and keep walking. By the weekend half the corner calls you Pop, and the other half is waiting to see if you mind."
    }
  },
  {
    id: "late_the_count_is_short",
    title: "One of Four Keys",
    tags: ["crew", "money"],
    when: { rank: { max: "soldier" }, turn: { min: 20 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 28 } }, mul: 2 }, { when: { turn: { min: 44 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }, { when: { turn: { min: 90 } }, mul: 2 }] },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "The count at [[the bakery|the club|the social club]] has come up short [[three|four|two]] weeks running, and you're one of [[four|five|three]] people with a key to the office. {crumbs} hasn't accused anyone. He has started counting [[with the door open|out loud|in front of everybody|with the door open, slowly]].",
    left: {
      label: "Find the thief yourself.",
      meters: { loyalty: "-m", respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "It's the nephew of the man who sweeps up. You bring him to {crumbs} by the collar. {crumbs} wonders how you knew where to look."
    },
    right: {
      label: "Let him look at your books.",
      meters: { loyalty: "-l", cash: "-s" },
      result: "He goes through your envelopes in front of the whole crew and finds nothing. He thanks you. The thank-you is worse than the looking."
    }
  }
]);
