// Core cards for every rank. The card table, the fool, the moneylender, Morrow's gifts,
// and the names the court gives you for how you play.
Game.pack("court").cards([

  {
    id: "all_the_card_table",
    title: "The Card Table",
    tags: ["money", "rivals"],
    speaker: "rival",
    slots: { rival: { person: "courtier" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.chamber",
    text: "You're down {sum} to {rival} at [[primero|piquet|basset]], at two in the morning. Signing a marker keeps you at the table and in {rival.first}'s debt. Leaving now costs you the money tonight, and the room will say you ran.",
    left: {
      label: "Sign a marker and play on.",
      meters: { repute: "+m", purse: "-s" },
      schedule: [{ card: "csq_the_marker", in: [3, 6], chance: 0.6, carry: ["rival"], note: "You signed a marker to {rival.first}." }],
      result: "You win some of it back by dawn, not all. {rival.first} folds your marker into a very small square and puts it in a waistcoat pocket."
    },
    right: {
      label: "Pay up and go to bed.",
      meters: { purse: "-s", repute: "-m" },
      result: "You pay in full, and leave. Somebody says you've gone to count your candles. The room laughs. You hear it on the stairs."
    }
  },
  {
    id: "all_known_as_greedy",
    title: "Ten Percent",
    tags: ["money", "name"],
    when: { count: { style_greedy: { min: 2 } } },
    speaker: "narrator",
    slots: { room: { pool: "room" }, office: { pool: "office" } },
    background: "bg.gallery",
    text: "In {room} they say you take a tenth of everything, and a man wants to buy the office of {office} through you. Taking his cash keeps the name earned. Refusing costs the money, and nobody believes it.",
    left: {
      label: "Take your tenth.",
      meters: { purse: "+l", repute: "-l" },
      add: { style_greedy: 1 },
      result: "The money's in your hand and the office is in his. He tells his friends how reasonable you were, which brings more friends."
    },
    right: {
      label: "Send him to the Chancellor.",
      meters: { grace: "+l", purse: "-m" },
      result: "He goes, and pays {vell}'s secretary instead, who takes a fifth. The gallery says you've raised your prices."
    }
  },
  {
    id: "all_known_as_hard",
    title: "The Frost",
    tags: ["rivals", "name"],
    when: { count: { style_hardball: { min: 2 } } },
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.gallery",
    text: "{lady} burst into tears when you looked at her in the gallery, and the court is afraid of you now. Softening costs you that hold over your rivals. Staying cold costs you friends who'd rather not be seen with you.",
    left: {
      label: "Send her flowers.",
      meters: { allies: "+m", repute: "-s", purse: "-s" },
      add: { style_generous: 1 },
      result: "{lady.first} sends a thank-you note. The court decides you have a soft heart, and two rivals test it the same week."
    },
    right: {
      label: "Let them be afraid.",
      meters: { repute: "+m", allies: "-m" },
      add: { style_hardball: 1 },
      result: "The gallery parts for you like a river around a rock. Nobody sits beside you at supper unless they're told to."
    }
  },
  {
    id: "all_known_as_quiet",
    title: "Part of the Furniture",
    tags: ["letters", "name"],
    when: { count: { style_quiet: { min: 2 } } },
    speaker: "narrator",
    slots: { lord: { person: "lord" }, secret: { pool: "secret" } },
    background: "bg.chamber",
    text: "You're so quiet that {lord} talks about {secret} in front of you, as if you were a chair. Using what you heard makes you dangerous to know. Forgetting it keeps you furniture, and safe.",
    left: {
      label: "Use what you heard.",
      meters: { allies: "+m", repute: "-s" },
      result: "You use it gently, once. {lord.first} works out where it came from by midwinter, and stops talking in rooms with chairs."
    },
    right: {
      label: "Forget every word.",
      meters: { grace: "+m", allies: "-m" },
      add: { style_quiet: 1 },
      result: "You forget it, mostly. {lord.first} keeps talking in front of you all year. You keep forgetting, out of habit, and from fear."
    }
  },
  {
    id: "all_known_as_generous",
    title: "The Open Hand",
    tags: ["money", "name"],
    when: { count: { style_generous: { min: 2 } } },
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: "Word in {town} is that you never refuse a beggar, and they've started waiting at the palace gate in [[dozens|crowds|a long line]]. Giving keeps the name and empties your purse. Stopping costs you a name the city likes.",
    left: {
      label: "Keep giving.",
      meters: { repute: "+l", purse: "-l" },
      add: { style_generous: 1 },
      result: "You give away a fortune in a month, in coppers. The city loves you. The palace stewards complain about the smell at the gate."
    },
    right: {
      label: "Give through the Bishop.",
      meters: { purse: "-m", repute: "-m" },
      result: "{hale} takes the money and gives it out in his own name. The beggars go to his gate instead, and bless him."
    }
  },
  {
    id: "all_the_fish_course",
    title: "The Fish Course",
    tags: ["supper", "household"],
    speaker: "narrator",
    slots: { dish: { pool: "dish" }, lord: { person: "lord" } },
    background: "bg.kitchen",
    text: "The {dish} at supper smells wrong to you, and {lord} has already eaten [[two helpings|half of his|all of it]]. Sending it back insults the cook and the host. Eating it, smiling, risks a night you won't enjoy.",
    left: {
      label: "Send the dish back.",
      meters: { repute: "-s", grace: "+m" },
      result: "The host is mortified. {lord.first} is sick all night and three days after. {queen|cap} hears you have a good nose, and remembers."
    },
    right: {
      label: "Eat it and smile.",
      meters: { allies: "+m", purse: "-s" },
      result: "You and {lord.first} are sick together for three days, and become friends the way soldiers do. The doctor's bill is enormous."
    }
  },
  {
    id: "all_the_fools_joke",
    title: "The Fool's Joke",
    tags: ["pell", "queen"],
    speaker: "pell",
    slots: { room: { pool: "room" } },
    background: "bg.throne",
    text: "{pell} makes a joke about your [[nose|walk|coat]] in {room}, in front of the Queen, and she laughs out loud. Laughing too costs you some dignity. Answering with a sharper joke costs you the fool, and fools have long memories.",
    left: {
      label: "Laugh with the Queen.",
      meters: { grace: "+l", repute: "-m" },
      result: "You laugh hardest of all. {pell} winks. {queen|cap} says you're a good sport, and the joke follows you for a month, gently."
    },
    right: {
      label: "Answer him sharply.",
      meters: { repute: "+l", grace: "-m" },
      cast: { pell: { bond: -1, remember: "the_joke" } },
      result: "Your answer is better than his joke. The court roars. {pell} bows, and later sings a little song about you that's even better."
    }
  },
  {
    id: "all_the_fools_coat",
    title: "A Cold Winter",
    tags: ["pell", "home"],
    when: { cast: { pell: { bond: { max: 1 } } } },
    speaker: "pell",
    background: "bg.gallery",
    text: "It's the coldest winter in years and {pell} is shivering in [[motley|his thin coat|a borrowed cloak]] in the gallery, where the fires go out at midnight. Giving him your good coat costs you the coat. Walking past costs you the fool's goodwill.",
    left: {
      label: "Give Pell your coat.",
      meters: { purse: "-s", allies: "+m" },
      add: { style_generous: 1 },
      cast: { pell: { bond: 1, remember: "a_warm_coat" } },
      result: "{pell} wears it every day until spring, inside out so the lining shows, and tells everyone who gave it to him."
    },
    right: {
      label: "Walk past him.",
      meters: { purse: "+s", repute: "-s" },
      result: "You hear him coughing in the gallery all week. A kitchen maid gives him a blanket. He thanks her in a song."
    }
  },
  {
    id: "all_fenns_offer",
    title: "Master Fenn's Offer",
    tags: ["money", "fenn"],
    speaker: "fenn",
    background: "bg.town",
    text: "{fenn} offers to buy up all your small debts, [[the tailor|the glover|the wine man]] and the rest, and hold them himself at a kinder rate. It costs you one creditor who knows everything. Refusing costs you the interest, and his smile.",
    left: {
      label: "Let Fenn hold your debts.",
      meters: { purse: "+l", allies: "-m" },
      cast: { fenn: { bond: 1 } },
      result: "Your creditors stop calling. {fenn} calls instead, once a month, for a cup of chocolate and a chat about your prospects."
    },
    right: {
      label: "Keep your debts scattered.",
      meters: { allies: "+l", purse: "-m" },
      result: "You pay seven men instead of one, at seven rates. {fenn} smiles at you the same as ever, and lends to your rival."
    }
  },
  {
    id: "all_the_ambassadors_gift",
    title: "A Gift from Morrow",
    tags: ["morrow", "gifts"],
    speaker: "ambassador",
    slots: { gift: { pool: "gift" } },
    background: "bg.river",
    text: "{ambassador|cap} sends you {gift}, with a note in perfect Ardellish. Keeping it puts you in Morrow's debt, and the Guard counts gifts. Sending it back insults a man who writes home every night.",
    left: {
      label: "Keep the gift.",
      meters: { purse: "+l", grace: "-m" },
      cast: { ambassador: { bond: 1, remember: "took_his_gift" } },
      result: "It's lovely. {ambassador|cap} asks after it at every supper. {varga} writes it on a list that has your name at the top, today."
    },
    right: {
      label: "Send it back with thanks.",
      meters: { grace: "+m", allies: "-l" },
      cast: { ambassador: { bond: -1, remember: "refused_his_gift" } },
      result: "{ambassador|cap} receives it back with a little bow. The lords who kept theirs stop inviting you, in case you make them look bad."
    }
  },
  {
    id: "all_the_lawsuit",
    title: "The Boundary Stone",
    tags: ["home", "money"],
    speaker: "home",
    slots: { lord: { person: "lord" }, estate: { pool: "estate" } },
    background: "bg.home",
    text: "{home} writes that {lord} of {estate} has moved the boundary stone into the family's [[orchard|wheat field|pasture]]. Calling in a favor at court costs you a friend. Hiring a lawyer costs a season's money.",
    left: {
      label: "Call in a favor at court.",
      meters: { allies: "-m", repute: "+s" },
      cast: { home: { bond: 1 } },
      result: "A word from a friend of a friend, and {lord.first} moves the stone back in the night. {home} writes that the land looks bigger."
    },
    right: {
      label: "Hire a lawyer.",
      meters: { purse: "-s", allies: "+m" },
      result: "The case takes three years and costs more than the field. You win. {lord.first} sends you a bottle of wine, out of respect."
    }
  },
  {
    id: "all_the_new_roof",
    title: "The Chapel Roof",
    tags: ["chapel", "money"],
    speaker: "hale",
    slots: { clerk: { person: "cleric" } },
    background: "bg.chapel",
    text: "{hale} is collecting for a new chapel roof, [[plate by plate|in a velvet bag|at the door]], and has {clerk} read the givers' names aloud. A large gift costs you a season's money. A small one is read aloud too.",
    left: {
      label: "Give a token coin.",
      meters: { purse: "+l", repute: "-l" },
      cast: { hale: { bond: -1, remember: "embarrassed_him" } },
      result: "{hale} reads out your gift and pauses before the next name, just long enough. The roof still leaks over your pew."
    },
    right: {
      label: "Give generously.",
      meters: { purse: "-l", repute: "+l" },
      result: "Your name is read out second, after the Queen's. {hale} blesses you in a voice that carries to the back pews."
    }
  },
  {
    id: "all_the_search",
    title: "The Search",
    tags: ["varga", "guard"],
    speaker: "varga",
    slots: { gift: { pool: "gift" } },
    background: "bg.chamber",
    text: "{gift} is missing from the Queen's rooms, and {varga} wants to search yours, with the gallery watching. Allowing it costs you face. Refusing costs you the Captain's trust, and she'll search anyway.",
    left: {
      label: "Open every drawer.",
      meters: { grace: "+m", repute: "-m" },
      result: "She finds nothing but your letters, which she doesn't read, though her sergeant does. The gallery enjoys it enormously."
    },
    right: {
      label: "Refuse her the door.",
      meters: { repute: "+s", grace: "-m" },
      cast: { varga: { bond: -1, remember: "made_her_look_away" } },
      result: "She goes away and comes back with an order from the Queen. Now the search takes twice as long, and the gallery brings chairs."
    }
  },
  {
    id: "all_the_courant",
    title: "The Courant",
    tags: ["name", "town"],
    speaker: "printer",
    slots: { printer: { person: "merchant" } },
    background: "bg.town",
    text: "{printer} prints the Courant, the city's first newsletter, and wants a few words from you about [[the Assembly|the harvest|the Morrow trade]]. Speaking gets your name in print, and the palace reads it. Refusing lets someone else speak for you.",
    left: {
      label: "Give the Courant a quote.",
      meters: { repute: "+m", grace: "-s" },
      result: "Your words are on the front sheet, slightly improved. {queen|cap} reads the Courant at breakfast, and asks who gave you leave."
    },
    right: {
      label: "Shut the door on him.",
      meters: { grace: "+s", repute: "-m" },
      result: "The Courant prints a quote from you anyway, invented by {printer.first}, which is better than anything you'd have said."
    }
  },
  {
    id: "all_the_marriage_offer",
    title: "A Match",
    tags: ["home", "money"],
    speaker: "match",
    slots: { match: { person: "courtier" }, estate: { pool: "estate" } },
    background: "bg.garden",
    text: "The family of {match}, who owns {estate}, has proposed a marriage, and {match.first} doesn't seem to mind. Accepting brings land and in-laws who'll want favors. Refusing insults a family with a long memory.",
    left: {
      label: "Accept the match.",
      meters: { purse: "+l", allies: "+m", grace: "-l" },
      set: ["court_married"],
      result: "The wedding is in the royal chapel. {queen|cap} sends a gift, and a note asking why she wasn't consulted. {match.first} is good company."
    },
    right: {
      label: "Decline politely.",
      meters: { repute: "+s", allies: "-l" },
      result: "Your letter is a masterpiece of regret. {match.first}'s family reads it aloud at dinner, and toasts your health, unpleasantly."
    }
  },
  {
    id: "all_the_princes_debts",
    title: "A Loan to the Prince",
    tags: ["ansel", "money"],
    speaker: "ansel",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.stables",
    text: "{ansel} needs {sum} by Friday for [[a horse|a debt of honor|an actress]] and can't ask his mother. Lending it costs you the money, probably forever. Refusing costs you a friend who'll be king someday.",
    left: {
      label: "Say you haven't got it.",
      meters: { purse: "+l", grace: "-m", allies: "-m" },
      result: "He borrows it from {fenn} instead, at a rate that makes {fenn} smile. He doesn't speak to you for a season."
    },
    right: {
      label: "Lend the Prince the money.",
      meters: { purse: "-l", allies: "+l" },
      cast: { ansel: { bond: 1, remember: "paid_his_debts" } },
      result: "He embraces you in the stable yard and swears he'll never forget it. He forgets the amount by Monday, but not the favor."
    }
  },
  {
    id: "all_the_morrow_wine",
    title: "Morrow Wine",
    tags: ["morrow", "money"],
    speaker: "smuggler",
    slots: { smuggler: { person: "merchant" } },
    background: "bg.river",
    text: "{smuggler} has [[forty|sixty|a hundred]] casks of Morrow wine that never saw a customs house, at half price. Buying cheats the Crown's tax. Paying the duty on it costs double, and the duty men keep lists.",
    left: {
      label: "Buy it cheap.",
      meters: { purse: "+m", grace: "-s" },
      add: { style_greedy: 1 },
      result: "Your cellar is the best at court. Everyone drinks it and nobody asks, except {varga}, who asks where you got it, at your own table."
    },
    right: {
      label: "Pay the duty on it.",
      meters: { purse: "-s", grace: "+m" },
      result: "The customs house is so surprised it writes to the treasury. {vell} mentions your honesty in council, with an odd look."
    }
  },
  {
    id: "all_the_tax_vote",
    title: "The Tax Vote",
    tags: ["assembly", "queen"],
    speaker: "assembly",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{assembly|cap} is voting on the Queen's new tax on [[salt|windows|wool]], and {lord} asks you to tell her it will fail. Carrying bad news costs you her good mood. Lobbying the lords to pass it costs you friends among them.",
    left: {
      label: "Lobby the lords for her.",
      meters: { grace: "+l", allies: "-l" },
      result: "It passes by three votes. {queen|cap} thanks you. {lord.first} and his friends remember which three, and how."
    },
    right: {
      label: "Tell her it will fail.",
      meters: { allies: "+l", grace: "-l" },
      result: "It fails. {queen|cap} says she knew it would, and is short with you for a month, as if you'd voted against it yourself."
    }
  },
  {
    id: "all_pells_secret",
    title: "What the Fool Heard",
    tags: ["pell", "letters"],
    when: { cast: { pell: { bond: { min: 1 } } } },
    speaker: "pell",
    slots: { lord: { person: "lord" }, secret: { pool: "secret" } },
    background: "bg.gallery",
    text: "{pell} sits by your chair and sings, very softly, that {lord} keeps letters about {secret} in his boot. Acting on it puts the fool at risk if it's traced. Ignoring it costs you the edge.",
    left: {
      label: "Act on the fool's song.",
      meters: { allies: "+m", grace: "-s" },
      result: "It's true. You use it. {lord.first} looks around the room afterward and his eyes stop on {pell}, who is juggling, badly."
    },
    right: {
      label: "Thank him and do nothing.",
      meters: { grace: "+m", allies: "-s" },
      cast: { pell: { bond: 1 } },
      result: "{pell} nods. A fool who's listened to is a fool who'll sing again. He sings to you most weeks after, very softly."
    }
  },
  {
    id: "all_the_household_accounts",
    title: "The Spoon Count",
    tags: ["household", "money"],
    speaker: "clerk",
    slots: { clerk: { person: "servant" } },
    background: "bg.kitchen",
    text: "{clerk}, a Household clerk, says [[forty|thirty|sixty]] silver spoons are missing, and you were last seen near the plate room. Paying for them costs money and admits nothing. An inquiry costs a week of gossip.",
    left: {
      label: "Pay for the spoons.",
      meters: { purse: "-s", grace: "-m" },
      result: "You pay. The spoons turn up a month later in the Bishop's kitchen. Nobody pays you back, and you're still the spoon courtier."
    },
    right: {
      label: "Demand an inquiry.",
      meters: { repute: "+s", allies: "-m" },
      result: "The inquiry finds the spoons, and finds that {clerk.first} sold the forks. The servants' hall blames you for {clerk.first}'s dismissal."
    }
  }
]);
