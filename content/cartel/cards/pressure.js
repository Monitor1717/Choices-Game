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
    speaker: "narrator",
    background: "bg.street",
    text: "A navy helicopter has flown over [[your mother's house|your street|the house you sleep in]] [[three mornings in a row|every morning this week|twice a day since Sunday]], low enough to blow the laundry off the line. The neighbors have started taking their laundry in early.",
    left: {
      label: "Stop all loads for a month.",
      meters: { heat: "-l", product: "-m", fear: "-s" },
      result: "You spend a month being boring. The helicopter gets bored first, but only just."
    },
    right: {
      label: "Wave at it. Keep working.",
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
    speaker: "narrator",
    slots: { shop: { pool: "business" } },
    background: "bg.street",
    text: "A man with a long lens has been sitting in a parked car outside {shop} for [[nine days|a week|eleven days]]. He says he's a bird photographer. There are no birds on that street, only you.",
    left: {
      label: "Move everything to the villages.",
      meters: { heat: "-l", product: "-m" },
      result: "You run the business from a different village every week. You learn the names of a lot of dogs."
    },
    right: {
      label: "Ignore him. Send him coffee.",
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
    speaker: "tavo",
    background: "bg.cantina",
    text: "{tavo} mentions, [[over a beer|while counting|on the drive back]], that every other runner on the coast has been stopped at the checkpoint at least once this year. You haven't. He isn't asking. He's mentioning.",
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
    speaker: "ines",
    background: "bg.office",
    text: "{ines} notices that none of your loads have been seized in [[a year|fourteen months|over a year]]. Every other route loses one load in ten to the navy. “That's a very lucky road,” she says, [[and writes it down|and underlines something|and turns a page]].",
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
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.home",
    text: "There's {sum} in the walls of a house in [[Boca Seca|La Salina|Tres Palmas]], and the walls are full. The money has started to smell of damp. The woman who lives there has started to look at you like [[a landlord|a weather report|a disease]].",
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
    speaker: "narrator",
    background: "bg.street",
    text: "Your cousin is wearing a gold watch [[the size of a coaster|with diamonds where the numbers go|that you paid for]]. He wears it to [[church|the bank|his parole meeting]]. People in Puerto Garza have started to say your family name a little more quietly, and a little more often.",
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
    speaker: "tavo",
    background: "bg.road",
    text: "You have nothing to move. The boats came back empty, the warehouse is empty, and the payment to the Company is due [[Friday|on the first|in nine days]] whether anything moved or not. {tavo} asks how you plan to fill a truck with air.",
    left: {
      label: "Borrow against next month.",
      meters: { product: "+l", loyalty: "-m" },
      result: "{ines} lends it to you at a rate she describes as family. You'd hate to see what she charges strangers."
    },
    right: {
      label: "Hijack a Tailor truck.",
      meters: { product: "+l", fear: "+s", heat: "+m" },
      add: { style_violent: 1 },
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
    speaker: "captain",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.docks",
    text: "{captain}, who owns the {boat}, carried your last load and hasn't been paid for it. {captain.he|cap} [[has five children|has a sick wife|has a bank loan]] and has started telling the whole fish market so.",
    left: {
      label: "Sell your truck to pay him.",
      meters: { product: "+m", fear: "-m" },
      result: "You sell your truck and pay him. He thanks you. Everyone at the fish market hears that you sold your truck."
    },
    right: {
      label: "Threaten him on his boat.",
      meters: { product: "+m", fear: "+m", loyalty: "-s" },
      add: { style_violent: 1 },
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
    speaker: "narrator",
    background: "bg.cantina",
    text: "A band from up the coast has written a song about you. It has [[accordion|a tuba|a twelve-string guitar]] and three verses, and [[the second|the third|every]] verse is about how even the Company is afraid of you. It's playing in the cantina right now.",
    left: {
      label: "Pay the band to stop.",
      meters: { fear: "-l", product: "-s" },
      result: "They take the money and stop singing it. The cantina hums it instead."
    },
    right: {
      label: "Pay them to play it again.",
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
    speaker: "narrator",
    background: "bg.street",
    text: "When you walk down Calle Real now, [[the shutters come down|the street empties|the old men on the benches find somewhere else to be]]. Children are called inside. A woman crosses herself. The Company likes respect. The Company doesn't like competition for it.",
    left: {
      label: "Pay for the church roof.",
      meters: { fear: "-l", product: "-m" },
      add: { style_generous: 1 },
      result: "{anselmo} thanks you from the pulpit, by name. The shutters stay up the next time you walk by. Mostly."
    },
    right: {
      label: "Enjoy the quiet.",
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
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.rooftop",
    text: "{kid}, one of the youngest lookouts, has started [[mocking you|singing about you|calling you by your first name]] on the Company's radio. Everybody on the channel heard it. Everybody on the channel is waiting to hear what you say back.",
    left: {
      label: "Make an example of {kid.him}.",
      meters: { fear: "+l", heat: "+m" },
      add: { style_violent: 1 },
      result: "You take {kid.first}'s radio and {kid.his} front teeth, in that order. The channel is very polite for a year."
    },
    right: {
      label: "Laugh it off.",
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
    speaker: "owner",
    slots: { owner: { person: "townie" }, shop: { pool: "business" } },
    background: "bg.street",
    text: "{owner}, at {shop}, has paid you short three weeks running and told the whole street {owner.he} is doing it. {owner.he|cap} isn't even pretending to have an excuse. {owner.he|cap} is just waiting to see.",
    left: {
      label: "Break something expensive.",
      meters: { fear: "+l", heat: "+m" },
      add: { style_violent: 1 },
      result: "You break the front window and the cash register, and leave the family photo on the wall untouched. {owner.first} pays early after that."
    },
    right: {
      label: "Cover it yourself.",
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
    speaker: "tavo",
    background: "bg.cantina",
    text: "The navy is going to seize a load next week, a planned one, for the newspapers. The Company needs a name to go with it. {tavo} says everyone upstairs agrees you're the most loyal person they know. He doesn't say the rest of the sentence.",
    left: {
      label: "Offer someone else's name.",
      meters: { loyalty: "-l", fear: "+s" },
      result: "You suggest a runner who has been talking to the police. It turns out you were right. Nobody thanks you for being right."
    },
    right: {
      label: "Ask how long you'd serve.",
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
    speaker: "narrator",
    background: "bg.church",
    text: "You're godparent to [[four|five|six]] children of Company men now, all born this year. At every baptism the fathers hug you a little too long, and look at you the way you look at [[an umbrella|a life jacket|a spare tire]].",
    left: {
      label: "Refuse the next one.",
      meters: { loyalty: "-l", fear: "+s" },
      result: "You say no to the next father, politely. He takes it well, then tells everybody how well he took it."
    },
    right: {
      label: "Say yes to all of them.",
      meters: { loyalty: "+s", product: "-m" },
      add: { style_generous: 1 },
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
    speaker: "narrator",
    background: "bg.home",
    text: "Your pager hasn't gone off in [[nine days|eleven days|two weeks]]. The men who drive you've started arriving late, then early, then with someone new in the back seat who says he's a cousin. Nobody has a cousin like that.",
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
    speaker: "narrator",
    background: "bg.cantina",
    text: "At {ines}'s niece's wedding you're seated at table twelve, behind a pillar, between [[a deaf uncle|the photographer|the bride's dentist]] and the kitchen door. Everyone from the Company is watching to see if you notice where they put you.",
    left: {
      label: "Give a very large gift.",
      meters: { loyalty: "+l", product: "-m" },
      result: "Your envelope is the thickest on the table. By the cake you've been moved to table four."
    },
    right: {
      label: "Leave before the toast.",
      meters: { fear: "+s", loyalty: "-m" },
      result: "You leave before the toast. Somebody else gives one, and mentions how much they'll miss you."
    }
  }
]);
