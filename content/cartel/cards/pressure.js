// Pressure cards. Each one only appears while a meter is in the danger zone
// (20 or below, 80 or above). One choice pulls back from the edge at a price.
// The other leans in.
Game.pack("cartel").cards([

  // ---- Heat, high ----
  {
    id: "press_heat_the_helicopter",
    kind: "pressure",
    title: "The Helicopter",
    tags: ["law"],
    when: { meters: { heat: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { again_heat_the_helicopter: { min: 2 } } },
        say: "A second helicopter has joined the first, and they take turns. The street sets its clocks by them. Stopping loads again costs product you can't spare. Waving and working [[draws heat|brings heat]] from both of them." },
      { when: { count: { again_heat_the_helicopter: { min: 1 } } },
        say: "The navy helicopter is back over [[your street|your mother's house|the house you sleep in]], lower now, and the kids wave at it before you can. Another month of no loads [[costs product|costs you product]]. Waving and working [[draws heat|brings heat]]." },
      "A navy helicopter has flown low over [[your mother's house|your street|the house you sleep in]] [[three mornings running|every morning this week|twice a day since Sunday]]. A month of no loads [[costs product|costs you product|costs some product]]. Waving and working [[draws heat|brings heat|draws attention]]."
    ],
    left: {
      label: "Stop all loads for a month.",
      add: { again_heat_the_helicopter: 1 },
      meters: { heat: "-l", product: "-m", fear: "-s" },
      result: "You spend a month being boring. The helicopter gets bored first, but only just."
    },
    right: {
      label: "Wave at it. Keep working.",
      add: { again_heat_the_helicopter: 1 },
      meters: { fear: "+m", heat: "+m" },
      result: "The pilot waves back. Somebody in an office up north writes down that you waved."
    }
  },
  {
    id: "press_heat_the_photographer",
    kind: "pressure",
    title: "The Long Lens",
    tags: ["law", "town"],
    when: { meters: { heat: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { shop: { pool: "business" } },
    background: "bg.street",
    text: [
      { when: { count: { again_heat_the_photographer: { min: 2 } } },
        say: "Two men with long lenses now, outside {shop}, and one of them waves. Moving to the villages again costs product, and the villages are tired of you. Ignoring them [[draws heat|brings heat]] and fills a second file." },
      { when: { count: { again_heat_the_photographer: { min: 1 } } },
        say: "The man with the long lens is back outside {shop}, and now he photographs your car. Moving to the villages again [[costs product|costs you product]]. Ignoring him [[draws heat|brings heat]], and his file is getting thick." },
      "A man with a long lens has sat outside {shop} for [[nine days|a week|eleven days]]. He says birds. Moving to the villages [[costs product|costs you product|costs some product]]. Ignoring him [[draws heat|brings heat|draws attention]], and every photo goes in a file."
    ],
    left: {
      label: "Move everything to the villages.",
      add: { again_heat_the_photographer: 1 },
      meters: { heat: "-l", product: "-m" },
      result: "You run the business from a different village every week. You learn the names of a lot of dogs."
    },
    right: {
      label: "Ignore him. Send him coffee.",
      add: { again_heat_the_photographer: 1 },
      meters: { fear: "+s", heat: "+m", loyalty: "-s" },
      result: "He takes the coffee. His next photo of you is very good. It ends up in a file with your name on it."
    }
  },

  // ---- Heat, low ----
  {
    id: "press_heat_too_clean",
    kind: "pressure",
    title: "Nobody Stops You",
    tags: ["law", "crew"],
    when: { meters: { heat: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.cantina",
    text: "{tavo} mentions, [[over a beer|while counting|on the drive back]], that every runner but you got stopped this year. Getting stopped on purpose [[draws heat|brings heat|draws attention]] and [[costs product|costs you product|costs some product]]. Shrugging [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Get stopped on purpose.",
      meters: { heat: "+l", product: "-m" },
      result: "You drive through the checkpoint with a taillight out and a bottle open on the seat. Two nights in a cell. Everyone relaxes."
    },
    right: {
      label: "Say you're just careful.",
      meters: { loyalty: "-m", fear: "+s" },
      result: "“Careful,” {tavo} repeats, the way you repeat a word in a language you're learning. He writes something on his hand."
    }
  },
  {
    id: "press_heat_the_quiet_year",
    kind: "pressure",
    title: "A Quiet Year",
    tags: ["law", "orders"],
    when: { meters: { heat: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} notices that none of your loads have been seized in [[a year|fourteen months|over a year]], when every other route loses one in ten. “That's a very lucky road,” she says, [[and writes it down|and underlines something|and turns a page]]. Losing a load [[costs product|costs you product|costs some product]]. Luck [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Let the navy take a load.",
      meters: { heat: "+l", product: "-l" },
      result: "You tip off {ruelas} yourself. He takes the load, the photo for the newspaper, and a raise."
    },
    right: {
      label: "Change nothing.",
      meters: { loyalty: "-m", product: "+s" },
      result: "{ines} smiles and says she notices everything. It isn't a compliment. It's a job description."
    }
  },

  // ---- Product, high ----
  {
    id: "press_product_the_cash_house",
    kind: "pressure",
    title: "The Cash House",
    tags: ["money"],
    when: { meters: { product: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.home",
    text: "There's {sum} in the walls of a house in [[Boca Seca|La Salina|Tres Palmas]], and the walls are full. Washing it costs a third of the product. Buying another house [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Pay someone to wash it.",
      meters: { product: "-l", loyalty: "+s" },
      result: "A man in a good suit takes a third of it to make the rest clean. It comes back as a hotel you've never seen."
    },
    right: {
      label: "Buy another house.",
      meters: { product: "+s", heat: "+m" },
      add: { style_greedy: 1 },
      result: "You buy the house next door, with cash, from a man who hadn't planned to sell. The whole street watches the boxes go in."
    }
  },
  {
    id: "press_product_the_watch",
    kind: "pressure",
    title: "Gold",
    tags: ["money", "home"],
    when: { meters: { product: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "Your cousin wears a gold watch [[the size of a coaster|with diamonds for numbers|that you paid for]] to [[church|the bank|his parole meeting]]. Making him sell it [[costs product|costs you product|costs some product]] and loyalty. Buying one too [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Make him sell it.",
      meters: { product: "-m", loyalty: "-s", heat: "-s" },
      result: "He sells it for a tenth of what it cost and doesn't speak to you at the next three family lunches."
    },
    right: {
      label: "Buy yourself one too.",
      meters: { fear: "+s", heat: "+m" },
      add: { style_greedy: 1 },
      result: "It's heavy, and it keeps excellent time. A federal agent writes down the brand."
    }
  },

  // ---- Product, low ----
  {
    id: "press_product_the_empty_truck",
    kind: "pressure",
    title: "Empty",
    tags: ["loads", "orders"],
    when: { meters: { product: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "tavo",
    background: "bg.road",
    text: [
      { when: { count: { again_product_the_empty_truck: { min: 2 } } },
        say: "A third empty month. The Company has stopped asking when and started asking why. Borrowing from {ines} costs the last of her patience. Taking another Tailor truck [[draws heat|brings heat]] and turns a feud into a war." },
      { when: { count: { again_product_the_empty_truck: { min: 1 } } },
        say: "Empty again, and the Company's payment is due [[Friday|on the first|in nine days]] again. {ines} keeps a list of who borrows. Borrowing [[costs loyalty|costs you loyalty]]. Hitting another Tailor truck [[draws heat|brings heat]], and they guard their trucks now." },
      "Nothing to move, and the Company's payment is due [[Friday|on the first|in nine days]]. Borrowing from {ines} [[costs loyalty|costs you loyalty|costs some loyalty]]. Hijacking a Tailor truck [[draws heat|brings heat|draws attention]] and a war."
    ],
    left: {
      label: "Borrow against next month.",
      add: { again_product_the_empty_truck: 1 },
      meters: { product: "+l", loyalty: "-m" },
      result: "{ines} lends it to you at a rate she describes as family. You'd hate to see what she charges strangers."
    },
    right: {
      label: "Hijack a Tailor truck.",
      meters: { product: "+l", fear: "+s", heat: "+m" },
      add: { again_product_the_empty_truck: 1, style_violent: 1 },
      result: "You take one of the Tailor's trucks on the coast road. It's full of his product and one of his nephews."
    }
  },
  {
    id: "press_product_the_boat_payment",
    kind: "pressure",
    title: "The Boat Payment",
    tags: ["loads", "money"],
    when: { meters: { product: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "captain",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.docks",
    text: [
      { when: { count: { again_product_the_boat_payment: { min: 2 } } },
        say: "The fish market has a word for being unpaid by you, and {captain} uses it loudly. Paying from your own pocket costs more fear, since everyone knows you can't. Threatening {captain.him} costs loyalty. Captains talk." },
      { when: { count: { again_product_the_boat_payment: { min: 1 } } },
        say: "Another unpaid boat: {captain} [[has twins on the way|owes the bank|has a sick mother]] and tells the fish market twice a day. Selling what you own to pay [[costs fear|costs you fear]]. Threatening {captain.him} [[costs loyalty|costs you loyalty]]." },
      "{captain}, unpaid for your last load, [[has five children|has a sick wife|has a bank loan]] and tells the fish market so. Selling your truck [[costs fear|costs you fear|costs some fear]]. Threatening {captain.him} [[costs loyalty|costs you loyalty|costs some loyalty]]."
    ],
    left: {
      label: "Sell your truck to pay him.",
      add: { again_product_the_boat_payment: 1 },
      meters: { product: "+m", fear: "-m" },
      result: "You sell your truck and pay him. He thanks you. Everyone at the fish market hears that you sold your truck."
    },
    right: {
      label: "Threaten him on his boat.",
      meters: { product: "+m", fear: "+m", loyalty: "-s" },
      add: { again_product_the_boat_payment: 1, style_violent: 1 },
      result: "You remind him quietly, on his own boat. He stops telling the fish market anything at all."
    }
  },

  // ---- Fear, high ----
  {
    id: "press_fear_the_song",
    kind: "pressure",
    title: "The Song",
    tags: ["town", "rivals"],
    when: { meters: { fear: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.cantina",
    text: [
      { when: { count: { again_fear_the_song: { min: 2 } } },
        say: "There's a third song now, by a different band, and children sing it at school. Paying to stop it costs fear and product, and won't reach the children. Paying for more costs loyalty upstairs, where they've learned the words." },
      { when: { count: { again_fear_the_song: { min: 1 } } },
        say: "The band has a second song about you, faster, and the radio plays it [[on Sundays|after the news|at noon]]. Buying their silence [[costs fear|costs you fear]] and product. Buying them airtime [[costs loyalty|costs you loyalty]] with the Company." },
      "A band wrote a song, with [[accordion|a tuba|a twelve-string guitar]], about how even the Company fears you. Paying them to stop [[costs fear|costs you fear|costs some fear]] and product. Paying them to play it [[costs loyalty|costs you loyalty|costs some loyalty]] upstairs."
    ],
    left: {
      label: "Pay the band to stop.",
      add: { again_fear_the_song: 1 },
      meters: { fear: "-l", product: "-s" },
      result: "They take the money and stop singing it. The cantina hums it instead."
    },
    right: {
      label: "Pay them to play it again.",
      add: { again_fear_the_song: 1 },
      meters: { fear: "+m", loyalty: "-m" },
      result: "They play it twice more. Somebody calls the ranch to tell {evaristo} how good it sounds."
    }
  },
  {
    id: "press_fear_the_empty_street",
    kind: "pressure",
    title: "Empty Street",
    tags: ["town"],
    when: { meters: { fear: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { again_fear_the_empty_street: { min: 2 } } },
        say: "The whole town goes indoors when your car passes, and the Company has noticed whose town it is. Paying for the church roof again costs product and fear. Enjoying the quiet costs loyalty you can't spare." },
      { when: { count: { again_fear_the_empty_street: { min: 1 } } },
        say: "Calle Real empties again when you walk it, and now [[the market|the bus stop|the church steps]] does too. The priest says the roof leaks again. Paying for it [[costs product|costs you product]] and fear. Enjoying the quiet [[costs loyalty|costs you loyalty]]." },
      "On Calle Real now [[the shutters come down|the street empties|the old men leave the benches]]. The Company doesn't like rivals for respect. The church roof [[costs product|costs you product|costs some product]] and fear. Enjoying it [[costs loyalty|costs you loyalty|costs some loyalty]]."
    ],
    left: {
      label: "Pay for the church roof.",
      meters: { fear: "-l", product: "-m" },
      add: { again_fear_the_empty_street: 1, style_generous: 1 },
      result: "{anselmo} thanks you from the pulpit, by name. The shutters stay up the next time you walk by. Mostly."
    },
    right: {
      label: "Enjoy the quiet.",
      add: { again_fear_the_empty_street: 1 },
      meters: { fear: "+s", loyalty: "-m" },
      result: "You have the whole street to yourself. You start to notice how much that's like having nobody."
    }
  },

  // ---- Fear, low ----
  {
    id: "press_fear_the_radio",
    kind: "pressure",
    title: "On the Radio",
    tags: ["rivals", "watch"],
    when: { meters: { fear: { max: 20 } }, turn: { min: 8 } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.rooftop",
    text: [
      { when: { count: { again_fear_the_radio: { min: 1 } } },
        say: "Another lookout, {kid}, has picked up the joke and is [[singing it|repeating it|improving it]] on the Company radio. An example [[draws heat|brings heat]]. Laughing it off again [[costs fear|costs you fear]], and fewer people laugh with you." },
      "{kid}, one of the youngest lookouts, is [[mocking you|singing about you|calling you by your first name]] on the Company radio. An example [[draws heat|brings heat|draws attention]]. Laughing it off [[costs fear|costs you fear|costs some fear]]."
    ],
    left: {
      label: "Make an example of {kid.him}.",
      meters: { fear: "+l", heat: "+m" },
      add: { again_fear_the_radio: 1, style_violent: 1 },
      result: "You take {kid.first}'s radio and {kid.his} front teeth, in that order. The channel is very polite for a year."
    },
    right: {
      label: "Laugh it off.",
      add: { again_fear_the_radio: 1 },
      meters: { loyalty: "+s", fear: "-s" },
      result: "You laugh. {kid.first} laughs. The whole channel laughs, and keeps laughing after you have stopped."
    }
  },
  {
    id: "press_fear_the_short_payment",
    kind: "pressure",
    title: "Short on Purpose",
    tags: ["money", "rivals"],
    when: { meters: { fear: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "owner",
    slots: { owner: { person: "townie" }, shop: { pool: "business" } },
    background: "bg.street",
    text: [
      { when: { count: { again_fear_the_short_payment: { min: 1 } } },
        say: "Now {owner} at {shop} is paying short too, and says he learned it from the last one. Breaking something [[draws heat|brings heat]]. Covering it yourself [[costs product|costs you product]] and more fear." },
      "{owner} at {shop} has paid short three weeks running and told the street. Breaking something [[draws heat|brings heat|draws attention]]. Covering it [[costs product|costs you product|costs some product]] and more fear."
    ],
    left: {
      label: "Break something expensive.",
      meters: { fear: "+l", heat: "+m" },
      add: { again_fear_the_short_payment: 1, style_violent: 1 },
      result: "You break the front window and the cash register, and leave the family photo on the wall untouched. {owner.first} pays early after that."
    },
    right: {
      label: "Cover it yourself.",
      add: { again_fear_the_short_payment: 1 },
      meters: { product: "-m", fear: "-s" },
      result: "You make up the difference out of your own pocket. {owner.first} thanks you, and tells the street that, too."
    }
  },

  // ---- Loyalty, high ----
  {
    id: "press_loyalty_the_volunteer",
    kind: "pressure",
    title: "A Name for the Paper",
    tags: ["law", "orders"],
    when: { meters: { loyalty: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "tavo",
    background: "bg.cantina",
    text: [
      { when: { count: { again_loyalty_the_volunteer: { min: 1 } } },
        say: "The navy wants another load for the papers, and {tavo} says your name came up first again. Naming someone else [[costs loyalty|costs you loyalty]]. Asking how long you'd serve [[draws heat|brings heat]], and this time they may answer." },
      "The navy will seize a planned load for the papers, and the Company needs a name. {tavo} says you're the most loyal man they know. Naming someone else [[costs loyalty|costs you loyalty|costs some loyalty]]. Asking how long [[draws heat|brings heat|draws attention]]."
    ],
    left: {
      label: "Offer someone else's name.",
      add: { again_loyalty_the_volunteer: 1 },
      meters: { loyalty: "-l", fear: "+s" },
      result: "You suggest a runner who has been talking to the police. It turns out you were right. Nobody thanks you for being right."
    },
    right: {
      label: "Ask how long you'd serve.",
      add: { again_loyalty_the_volunteer: 1 },
      meters: { loyalty: "+s", heat: "+m" },
      result: "{tavo} says “not long,” very fast. Then he buys the beers, which he has never once done before."
    }
  },
  {
    id: "press_loyalty_the_godchild",
    kind: "pressure",
    title: "Godparent",
    tags: ["rituals", "home"],
    when: { meters: { loyalty: { min: 80 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.church",
    text: [
      { when: { count: { again_loyalty_the_godchild: { min: 1 } } },
        say: "[[Two|Three]] more Company babies are due, and the fathers have already told their wives it's you. Refusing [[costs loyalty|costs you loyalty]]. Saying yes [[costs product|costs you product]] in christening gifts and school shoes." },
      "You're godparent to [[four|five|six]] Company children this year, and the fathers look at you like [[an umbrella|a life jacket|a spare tire]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]]. Saying yes [[costs product|costs you product|costs some product]]."
    ],
    left: {
      label: "Refuse the next one.",
      add: { again_loyalty_the_godchild: 1 },
      meters: { loyalty: "-l", fear: "+s" },
      result: "You say no to the next father, politely. He takes it well, then tells everybody how well he took it."
    },
    right: {
      label: "Say yes to all of them.",
      meters: { loyalty: "+s", product: "-m" },
      add: { again_loyalty_the_godchild: 1, style_generous: 1 },
      result: "You pay for every christening gown on the coast. You'll be paying for school shoes until you die, or until you're inside."
    }
  },

  // ---- Loyalty, low ----
  {
    id: "press_loyalty_the_pager",
    kind: "pressure",
    title: "Silence",
    tags: ["crew", "orders"],
    when: { meters: { loyalty: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "Your pager hasn't gone off in [[nine days|eleven days|two weeks]], and a stranger rides in your back seat. Kissing the ring at the ranch [[costs fear|costs you fear|costs some fear]]. A new driver [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Go to the ranch. Kiss the ring.",
      meters: { loyalty: "+l", fear: "-m" },
      result: "{evaristo} lets you wait in the sun for three hours, then gives you five minutes. It's enough. Your pager goes off on the drive home."
    },
    right: {
      label: "Find a new driver.",
      meters: { fear: "+s", heat: "+m", loyalty: "-s" },
      result: "Your new driver is [[a nephew|a cousin|a boy from your street]] who has never worked for the Company. You don't know yet whether that's good."
    }
  },
  {
    id: "press_loyalty_the_wedding_seat",
    kind: "pressure",
    title: "Table Twelve",
    tags: ["rituals", "crew"],
    when: { meters: { loyalty: { max: 20 } } },
    weight: 40,
    cooldown: 10,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.cantina",
    text: [
      { when: { count: { again_loyalty_the_wedding_seat: { min: 1 } } },
        say: "Another Company wedding, and this time your seat is in the kitchen, by [[the cake|the band's coats|the dishwasher]]. A huge gift [[costs product|costs you product]]. Leaving before the toast [[costs loyalty|costs you loyalty]]." },
      "At {ines}'s niece's wedding you're at table twelve, behind a pillar, by [[a deaf uncle|the photographer|the bride's dentist]]. A huge gift [[costs product|costs you product|costs some product]]. Leaving early [[costs loyalty|costs you loyalty|costs some loyalty]]."
    ],
    left: {
      label: "Give a very large gift.",
      add: { again_loyalty_the_wedding_seat: 1 },
      meters: { loyalty: "+l", product: "-m" },
      result: "Your envelope is the thickest on the table. By the cake you've been moved to table four."
    },
    right: {
      label: "Leave before the toast.",
      add: { again_loyalty_the_wedding_seat: 1 },
      meters: { fear: "+s", loyalty: "-m" },
      result: "You leave before the toast. Somebody else gives one, and mentions how much they'll miss you."
    }
  }
]);
