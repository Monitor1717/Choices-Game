// More of the Underboss and Boss decks (DESIGN.md 8.2), so a long career at the
// top does not run out of cards. Underboss: everything passes through your hands
// on its way to somebody else. Boss: everything stops with you.
Game.pack("mafia").cards([

  // ---- Underboss ----
  {
    id: "ub_the_fat_envelope",
    title: "A Fat Envelope",
    tags: ["money", "law"],
    when: { rank: "underboss" },
    cooldown: 12,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.office",
    text: "Every Friday the captains' envelopes pass through your hands. {capo}'s is twice as fat this week, and business is never that good. Passing it up makes you part of it. Asking [[costs his goodwill|loses his goodwill|sours him on you]].",
    left: {
      label: "Pass it up. Ask nothing.",
      meters: { heat: "+s", loyalty: "+s" },
      result: "You pass it up. The boss counts it twice and smiles. Somewhere in the federal building, so does somebody else."
    },
    right: {
      label: "Ask where it came from.",
      meters: { heat: "-m", loyalty: "-s" },
      result: "It came from a pharmacy that isn't a pharmacy. You hand it back, unopened. {capo.first} takes it back the way a man takes back a ring."
    }
  },
  {
    id: "ub_the_nephew",
    title: "The Boss's Nephew",
    tags: ["crew", "orders"],
    when: { rank: "underboss" },
    maxPerRun: 1,
    speaker: "boss",
    slots: { boss: { role: "superior" }, nephew: { person: "kid" } },
    background: "bg.linen",
    text: "{boss|cap} wants {nephew}, a nephew, to have a crew. {nephew.first} lost two cars, a truck, and a wedding ring in one month. A crew [[costs face|costs you face|costs some face]] when he fails. A restaurant instead [[costs money|costs you money|costs cash]].",
    left: {
      label: "Give him a crew.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "{nephew.first} gets four men and loses one of them by Easter, somewhere in Delaware. {boss|cap} calls it a learning experience."
    },
    right: {
      label: "Give him a restaurant instead.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You buy {nephew.first} a restaurant instead. He loves it. The veal is terrible. The family eats there every Sunday, out of duty."
    }
  },
  {
    id: "ub_the_dead_mans_book",
    title: "A Dead Man's Book",
    tags: ["disputes", "money"],
    when: { rank: { min: "underboss" } },
    cooldown: 14,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.booth",
    text: "A bookmaker died in his sleep, which nobody believes. {one} and {two} both claim his book, and so does his widow. Giving it to her costs a cut. Splitting it costs her.",
    left: {
      label: "Give it to the widow.",
      meters: { cash: "-s", respect: "+m" },
      result: "You give it to the widow, and send a man to keep her customers honest. The old women at Mass light a candle for you."
    },
    right: {
      label: "Split it between them.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You split it down the middle. {one.first} and {two.first} each think they were cheated, which means it was fair."
    }
  },
  {
    id: "ub_the_car",
    title: "The Car",
    tags: ["law", "crew"],
    when: { rank: { min: "underboss" } },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "Your lawyer would like you to stop talking in your car. He won't say how he knows. He gets a new car every year himself, and he has never once, in your hearing, turned on the radio.",
    left: {
      label: "Feed the bug nonsense.",
      meters: { heat: "+s", respect: "+s" },
      result: "You discuss a shipment that doesn't exist, at a pier that doesn't exist. Agents spend three nights at the wrong end of the harbor."
    },
    right: {
      label: "Sell the car.",
      meters: { cash: "-s", heat: "-m" },
      result: "You sell it to a dentist in Ferry Street, who never learns why the dashboard is so heavy. You walk everywhere. Your knees hate it."
    }
  },
  {
    id: "ub_new_names",
    title: "The Books Open",
    tags: ["rituals", "crew"],
    when: { rank: "underboss" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.linen",
    text: "The family is opening the books for the first time in three years: five names, and the captains have sent eleven. You make the list. Whoever you leave off will remember who made it.",
    left: {
      label: "Pick the earners.",
      meters: { cash: "+m", heat: "+s", loyalty: "-s" },
      result: "Five earners get made. Within a year three of them are earning so loudly that the FBI can hear it from Newark."
    },
    right: {
      label: "Pick the quiet ones.",
      meters: { heat: "-s", respect: "-s" },
      result: "Five quiet men get made. Nobody notices them, including the family. The six you left off notice you."
    }
  },
  {
    id: "ub_the_shore",
    title: "The Shore",
    tags: ["home", "crew"],
    when: { rank: { min: "underboss" }, season: "summer" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "Your family has rented a house at the shore for two weeks in August. The last underboss who went came back to a captain in his chair. Going leaves your chair empty. Staying costs you the house, and the family's August.",
    left: {
      label: "Go to the shore.",
      meters: { heat: "-s", respect: "-m" },
      result: "You go. You get a sunburn and a phone call every morning. When you come back, your chair is warm. Nobody admits to it."
    },
    right: {
      label: "Send them without you.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You send them without you, and pay for the house. They send a postcard of a pier, signed by everybody, which you keep in your desk."
    }
  },
  {
    id: "ub_the_informant",
    title: "Permission",
    tags: ["orders", "law"],
    when: { rank: { min: "underboss" } },
    cooldown: 14,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" }, soldier: { person: "wiseguy" } },
    background: "bg.night",
    text: "{capo} is sure {soldier} talks to the FBI. No proof, just a feeling and new shoes. He wants permission tonight. Approving may kill an innocent man. Refusing costs {capo.first}.",
    left: {
      label: "Demand proof first.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You want proof. {capo.first} says proof is what the government needs, and leaves unhappy. {soldier.first} sends you a fruit basket, which is suspicious."
    },
    right: {
      label: "Approve the killing.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "{soldier.first} goes for a drive. Two months later the FBI arrests somebody else entirely, who was the one talking. Nobody mentions the shoes."
    }
  },
  {
    id: "ub_two_funerals",
    title: "Two Funerals",
    tags: ["rituals", "crew"],
    when: { rank: "underboss" },
    cooldown: 16,
    speaker: "narrator",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.church",
    text: "Two funerals Saturday: {capo}'s mother, and the boss's barber of forty years. The boss goes to the barber's. The mother's honors {capo.first} and snubs the boss. The barber's snubs {capo.first}.",
    left: {
      label: "Attend the mother's funeral.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You carry {capo.first}'s mother's casket. {capo.first} will never forget it. Neither will the boss, who asks why the barber's pews were so empty."
    },
    right: {
      label: "Go to the barber's funeral.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You stand behind the boss at the barber's funeral. {capo.first} sees the flowers you sent his mother, and counts them."
    }
  },

  // ---- Boss ----
  {
    id: "boss_the_mayor",
    title: "The Mayor",
    tags: ["favors", "law"],
    when: { rank: "boss" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "The mayor wants a large contribution that never came from you, and sends a man who calls you “our friend.” Making him ask in person costs his pride, and maybe yours. A front [[costs money|costs cash|costs you money]], quietly.",
    left: {
      label: "Make him ask in person.",
      meters: { respect: "+m", cash: "-s" },
      result: "The mayor comes to the restaurant himself, through the kitchen, and asks. You make him wait for the dessert course. Everyone hears about the dessert."
    },
    right: {
      label: "Give quietly, through a front.",
      meters: { cash: "-s", heat: "-s" },
      result: "The contribution comes from a florist, a bakery, and a widows and orphans fund. The mayor wins by a lot. He never once looks at you in public."
    }
  },
  {
    id: "boss_the_feast",
    title: "The Feast",
    tags: ["rituals", "money"],
    when: { rank: "boss", season: "summer" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.church",
    text: "The boss has always paid for the harbor fireworks at the Feast of Saint Brendan, and everybody knows it. This year they're [[very|awfully|quite]] expensive. Paying [[costs money|costs cash|costs you money]]. Skipping them [[costs face|costs you face|costs some face]].",
    left: {
      label: "Pay for the fireworks.",
      meters: { cash: "-s", respect: "+m" },
      result: "The fireworks go on for forty minutes. Old women cry. A man from the FBI, watching from a van, says the finale is the best he has ever seen."
    },
    right: {
      label: "Skip them this year.",
      meters: { cash: "+s", respect: "-m" },
      result: "The harbor is dark on the Feast for the first time since 1946. Nobody says why. Everybody knows, and they look at you at Mass."
    }
  },
  {
    id: "boss_a_courtesy",
    title: "A Courtesy",
    tags: ["rivals", "orders"],
    when: { rank: "boss" },
    cooldown: 14,
    speaker: "table",
    background: "bg.booth",
    text: "Another family would like to kill a man in your territory, and asks first, as a courtesy. He owes them a great deal, and owes you too. Refusing costs their loyalty. Allowing it [[costs face|costs you face|costs some face]], and his debt.",
    left: {
      label: "Refuse the courtesy.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You refuse. The man lives, and pays you first, then them. {table|cap} notes that the new boss is particular about his territory."
    },
    right: {
      label: "Allow it.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You allow it. The man goes missing on a Tuesday. His debt to you goes missing with him, which the other family considers your problem."
    }
  },
  {
    id: "boss_the_old_soldier",
    title: "Twenty Years",
    tags: ["crew", "money"],
    when: { rank: "boss" },
    maxPerRun: 1,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "{soldier} did twenty years upstate without a word and comes home to a family he doesn't know. A dead man promised him a great deal. Paying it [[costs a fortune|costs a small fortune|costs a great deal]]. A job instead [[costs his loyalty|loses his loyalty|costs you his loyalty]].",
    left: {
      label: "Pay what he was promised.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You pay all of it, with interest, in cash, in a bakery box. Every soldier in the family hears about it by dinner. Twenty years still means something."
    },
    right: {
      label: "Give him a job instead.",
      meters: { cash: "-s", loyalty: "-m" },
      result: "You give him a parking lot to run. He thanks you politely. He tells the story of the box he didn't get to every soldier who parks there."
    }
  },
  {
    id: "boss_the_driver",
    title: "Your Driver",
    tags: ["crew", "home"],
    when: { rank: "boss" },
    maxPerRun: 1,
    speaker: "driver",
    slots: { driver: { person: "wiseguy" } },
    background: "bg.street",
    text: "{driver} has driven you for nineteen years and wants to retire to Arizona, near his daughter. Keeping him one more year [[costs his goodwill|loses his goodwill|sours him on you]]. Letting him go puts a stranger at your wheel.",
    left: {
      label: "Ask for one more year.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "He stays one more year, and then another. He sends his daughter photographs of the inside of your car, which she finds very strange."
    },
    right: {
      label: "Let him go.",
      meters: { cash: "-s", heat: "+s" },
      result: "You give him a pension and a gold watch. The new driver is very nice and takes a different route every day, which turns out to be the problem."
    }
  },
  {
    id: "boss_the_park",
    title: "Walks in the Park",
    tags: ["law", "crew"],
    when: { rank: "boss", season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    text: "Every room in Port Calder is wired, so you meet walking in Riverside Park, in January. Your captains are sixty, in thin coats. Meeting indoors risks the wire. Walking on costs their goodwill.",
    left: {
      label: "Meet indoors, once.",
      meters: { heat: "+s", respect: "+s" },
      result: "You meet indoors at a social club, once. It's warm. The coffee is good. Somebody has drilled a very small hole in the ceiling."
    },
    right: {
      label: "Keep walking.",
      meters: { heat: "-m", respect: "-s" },
      result: "You keep walking. Two captains get pneumonia. The FBI gets a lot of photographs of men in hats, saying nothing anybody can hear."
    }
  },
  {
    id: "boss_the_new_product",
    title: "The Old Rule",
    tags: ["vice", "orders"],
    when: { rank: "boss" },
    cooldown: 14,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{capo}, a young captain, wants into something the old rules forbid. The money is enormous. Looking away makes you rich and brings heat. Keeping the rule costs that money, and the young captains' patience.",
    left: {
      label: "Look the other way.",
      meters: { cash: "+m", heat: "+s", loyalty: "-s" },
      add: { style_greedy: 1 },
      result: "You look the other way, and your envelope gets very heavy. The old captains stop toasting anyone. They just drink."
    },
    right: {
      label: "Keep the old rule.",
      meters: { cash: "-s", respect: "+s" },
      result: "You keep the rule. {capo.first} keeps it too, as far as you know. The old captains toast you. The young ones toast each other."
    }
  },
  {
    id: "boss_the_hospital_wing",
    title: "A Wing",
    tags: ["favors", "rituals"],
    when: { rank: "boss" },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "Saint Brendan's is building a children's wing, and the board would be honored by a gift, and more honored, privately, if the name on the wall were somebody else's. Your name costs more money. Anonymous costs less, and earns no face.",
    left: {
      label: "Put your name on it.",
      meters: { cash: "-m", respect: "+m" },
      result: "Your name goes up in brass. The newspaper runs a photograph of it, next to a photograph of you leaving a courthouse. The children love the wing."
    },
    right: {
      label: "Give anonymously.",
      meters: { cash: "-s", heat: "-s" },
      result: "The wing opens with a plaque that says “A Friend.” Every nurse in the building knows which friend. They're very nice to your mother."
    }
  },
  {
    id: "boss_the_tribute",
    title: "The Old Arrangement",
    tags: ["collections", "crew"],
    when: { rank: "boss" },
    cooldown: 16,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.office",
    text: "{capo} has stopped sending your share of his gambling, on the old boss's word, for services nobody will describe. Honoring a dead man's word [[costs money|costs cash|costs you money]]. Collecting costs {capo.first}.",
    left: {
      label: "Honor the old word.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You honor it. {capo.first} keeps his gambling. Three other captains discover that the old boss also gave them his word, in 1974."
    },
    right: {
      label: "Collect all of it.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You collect all of it, back to the funeral. {capo.first} pays in full, in a paper bag, and stops coming to Sunday dinner."
    }
  },
  {
    id: "boss_confession",
    title: "Confession",
    tags: ["rituals", "home"],
    when: { rank: "boss", turn: { min: 30 } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "The young priest at Saint Brendan's invites you to confession, with no idea who you are. Half the parish knows, and watches. Going in [[looks soft|looks weak|reads as soft]] to some. [[Refusing|Saying no|Turning it down]] looks like you have plenty to say.",
    left: {
      label: "Go to confession.",
      meters: { cash: "-s", respect: "-s" },
      result: "You confess to impatience, and to taking the Lord's name in vain on the turnpike. He gives you three Hail Marys and asks about the roof fund."
    },
    right: {
      label: "Turn the priest down.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You thank him and say some other Sunday. An old woman at the back of the church has seen you say it, and she tells the whole rosary society."
    }
  }
]);
