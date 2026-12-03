// Core cards for the middle of the ladder: Steward of the Household and Privy Councillor.
// Seating plans, kitchens, lantern oil, votes at the council table, and Morrow at the door.
Game.pack("court").cards([

  {
    id: "mid_the_seating_plan",
    title: "The Seating Plan",
    tags: ["household", "rivals"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "narrator",
    slots: { lord: { person: "lord" }, other: { person: "lord" } },
    background: "bg.gallery",
    text: "{lord} and {other} both claim the seat at the Queen's right at the [[harvest|winter|spring]] supper, by [[ancient right|old custom|her promise]]. Choosing one makes an enemy of the other. Seating the Bishop offends both.",
    left: {
      label: "Seat {lord.first} at her right.",
      meters: { allies: "-m", grace: "+m" },
      result: "{lord.first} kisses your hand. {other.first} eats his soup in a silence that can be heard at the far end of the table."
    },
    right: {
      label: "Seat the Bishop there.",
      meters: { repute: "+m", allies: "-s", grace: "-s" },
      result: "{hale} is delighted, and says grace for twenty minutes. Both lords complain to the Queen, together, which is almost friendship."
    }
  },
  {
    id: "mid_the_head_cook",
    title: "The Head Cook",
    tags: ["household", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "cook",
    slots: { cook: { person: "servant" }, dish: { pool: "dish" } },
    background: "bg.kitchen",
    text: "{cook}, the head cook, skims a tenth off every order, and makes the only {dish} the Queen will eat. Dismissing {cook.him} saves a fortune and costs the Queen her supper. Keeping {cook.him} costs the money.",
    left: {
      label: "Dismiss the cook.",
      meters: { purse: "+l", grace: "-l" },
      result: "The accounts look wonderful. {queen|cap} sends back three suppers in a row and asks, at the fourth, what happened to {cook.first}."
    },
    right: {
      label: "Keep the cook on.",
      meters: { grace: "+l", purse: "-s" },
      result: "{queen|cap} eats well and is gentle all winter. {cook.first} sends you a pie every Friday, which is your tenth, apparently."
    }
  },
  {
    id: "mid_the_stable_fire",
    title: "Fire in the Stables",
    tags: ["household", "ansel"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "narrator",
    slots: { groom: { person: "servant" } },
    background: "bg.stables",
    text: "Fire in the stables. {groom} can lead out the Queen's [[grays|coach horses|old mare]] or {ansel}'s hunters, not both, before the roof goes. Saving hers costs the Prince's friendship. Saving his costs her horses.",
    left: {
      label: "Save the Queen's horses.",
      meters: { grace: "+l", allies: "-l" },
      cast: { ansel: { bond: -1 } },
      result: "Her horses are safe. {ansel} loses three hunters and says, at breakfast, that the Steward knows which side his bread is buttered."
    },
    right: {
      label: "Save the Prince's hunters.",
      meters: { allies: "+l", grace: "-l" },
      result: "{ansel} embraces you, smelling of smoke. {queen|cap} rides a borrowed horse for a month and asks after her own horses every time."
    }
  },
  {
    id: "mid_the_lantern_oil",
    title: "The Lantern Oil",
    tags: ["household", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "The lanterns that give the court its name burn [[a barrel|two barrels|three barrels]] of oil a night. Lighting only half of them saves a fortune and leaves {room} in the dark. Keeping every lantern lit costs the Household's money and yours.",
    left: {
      label: "Light half the lanterns.",
      meters: { purse: "+m", repute: "-m" },
      result: "The Household is in profit for the first time in years. The city calls it the Half Lantern Court, and makes up a rhyme."
    },
    right: {
      label: "Keep every lantern burning.",
      meters: { repute: "+m", purse: "-s" },
      result: "The court glitters from the river every night, and you pay for some of it yourself. A poet calls it a candle against the dark."
    }
  },
  {
    id: "mid_the_visiting_duke",
    title: "The Best Rooms",
    tags: ["morrow", "household"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "narrator",
    slots: { duke: { person: "morrow" }, lord: { person: "lord" } },
    background: "bg.chamber",
    text: "{duke}, a duke of Morrow, arrives for a month, and the only fit rooms are {lord}'s. Moving {lord.first} out costs you a lord's goodwill. The second-best rooms insult Morrow, who will write home.",
    left: {
      label: "Move {lord.first} out.",
      meters: { allies: "-m", grace: "+s" },
      cast: { ambassador: { bond: 1 } },
      result: "{duke.first} is charmed with the rooms and the view. {lord.first} sleeps over the kitchens for a month and smells of onions at council."
    },
    right: {
      label: "Give the duke the second best.",
      meters: { allies: "+s", grace: "-m" },
      result: "{duke.first} says the rooms are very quaint. {ambassador|cap} writes home that night, at length."
    }
  },
  {
    id: "mid_the_unpaid_wages",
    title: "The Wages",
    tags: ["household", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "vell",
    slots: { footman: { person: "servant" } },
    background: "bg.kitchen",
    text: "The treasury hasn't paid the Household's servants for [[three|four|five]] months, and {footman} has been caught selling the candles. Paying them yourself costs a fortune. Pressing {vell} for it costs his patience, which is short.",
    left: {
      label: "Pay them from your purse.",
      meters: { purse: "-s", allies: "+m" },
      add: { style_generous: 1 },
      result: "Every servant in the palace knows your name by Friday. Your rooms are the warmest in the palace, and your boots shine like glass."
    },
    right: {
      label: "Press Vell for the money.",
      meters: { allies: "+s", grace: "-s" },
      result: "{vell} finds half of it, from a fund he says doesn't exist. He mentions you to the Queen as a man who makes demands."
    }
  },
  {
    id: "mid_the_cook_who_writes",
    title: "Letters from the Kitchen",
    tags: ["morrow", "varga"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "varga",
    slots: { maid: { person: "servant" } },
    background: "bg.kitchen",
    text: "{varga} says {maid}, a pastry maid, writes to Morrow weekly about who eats what. Dismissing {maid.him} costs you a good pastry maid. Feeding {maid.him} false menus costs real suppers to keep it up.",
    left: {
      label: "Dismiss the maid quietly.",
      meters: { grace: "+m", allies: "-l" },
      cast: { varga: { bond: 1 } },
      result: "{maid.first} goes home to Morrow with a good reference you wrote. {varga} thanks you. The pastry is never as good again."
    },
    right: {
      label: "Feed the maid false menus.",
      meters: { grace: "+l", purse: "-s" },
      set: ["court_false_menus"],
      result: "For months you plan suppers that never happen, at real cost. Morrow learns the Queen eats swan nightly. She hasn't in years."
    }
  },
  {
    id: "mid_the_bridge_vote",
    title: "The Bridge at Tollbridge",
    tags: ["council", "morrow"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "ambassador",
    slots: { hawk: { person: "lord" } },
    background: "bg.council",
    text: "The council votes on a stone bridge to Morrow, half paid by Morrow. {ambassador|cap} wants it badly. Voting yes earns his gratitude and makes {hawk} and the war party your enemies. Voting no costs Ardell the trade.",
    left: {
      label: "Vote for the bridge.",
      meters: { purse: "+m", allies: "-m" },
      cast: { ambassador: { bond: 1 } },
      result: "It passes. Morrow's carts start rolling across by spring. The war party calls you the Ambassador's pet, at length, in the Assembly."
    },
    right: {
      label: "Vote against it.",
      meters: { allies: "+m", purse: "-s" },
      result: "It fails by one vote. {ambassador|cap} bows to you in the corridor, without warmth. The war party sends you a hogshead of ale."
    }
  },
  {
    id: "mid_the_widows_petition",
    title: "The Widows' Petition",
    tags: ["council", "name"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "widow",
    slots: { widow: { person: "lady" }, town: { pool: "town" } },
    background: "bg.council",
    text: "{widow} brings a petition from [[two hundred|four hundred|a hundred]] soldiers' widows in {town}, asking for pensions. Backing it costs the Queen money, and she'll know who spent it. Shelving it costs the city.",
    left: {
      label: "Back the petition.",
      meters: { repute: "+s", grace: "-s" },
      add: { style_generous: 1 },
      result: "It passes, narrowly. The widows send you a quilt with their husbands' names on it. {queen|cap} sends you the bill."
    },
    right: {
      label: "Shelve it for next year.",
      meters: { grace: "+s", repute: "-m" },
      result: "{widow.first} reads the council's answer aloud in the market at {town}. Your name is in it. The crowd remembers it."
    }
  },
  {
    id: "mid_the_sons_office",
    title: "A Vote for a Son",
    tags: ["assembly", "council"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "lord",
    slots: { lord: { person: "lord" }, office: { pool: "office" } },
    background: "bg.council",
    text: "{lord} will vote the Queen's taxes if his son is made {office}. The son is [[nineteen|a fool|in debt]]. Granting it buys the vote and puts a fool in office. Refusing costs the vote, and he has friends.",
    left: {
      label: "Make the son an officer.",
      meters: { allies: "+l", repute: "-m" },
      add: { style_greedy: 1 },
      result: "The tax passes. The son is a disaster in office and very grateful. His father votes your way for years."
    },
    right: {
      label: "Refuse the bargain.",
      meters: { repute: "+m", allies: "-l" },
      result: "{lord.first} votes against the tax, and so do his friends. {queen|cap} asks you, in council, what you said to him."
    }
  },
  {
    id: "mid_the_ambassadors_supper",
    title: "Above or Below the Salt",
    tags: ["morrow", "chapel"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "narrator",
    slots: { dish: { pool: "dish" } },
    background: "bg.gallery",
    text: "At the supper of {dish}, {ambassador} and {hale} both expect to sit nearer the Queen. Placing the Ambassador higher costs the Church's goodwill. Placing the Bishop higher costs Morrow's, by morning.",
    left: {
      label: "Seat the Ambassador higher.",
      meters: { purse: "+s", allies: "-m" },
      cast: { ambassador: { bond: 1 }, hale: { bond: -1 } },
      result: "{ambassador|cap} is charming all evening. {hale} preaches the next Sunday on pride, and looks at you during the part about pride."
    },
    right: {
      label: "Seat the Bishop higher.",
      meters: { allies: "+m", grace: "-s" },
      result: "{hale} blesses the meal, then the room, then you. {ambassador|cap} eats very little and writes very much."
    }
  },
  {
    id: "mid_the_queens_fever",
    title: "The Queen's Fever",
    tags: ["queen", "council"],
    when: { rank: { min: "steward" } },
    speaker: "narrator",
    background: "bg.chamber",
    text: "{queen|cap} has had a fever for [[three|four|five]] days, and only you, her physician, and {corrow} know. Telling the council is honest and starts the succession talk. Keeping it secret costs you the council's trust if she gets worse.",
    left: {
      label: "Tell the council.",
      meters: { allies: "+l", grace: "-l" },
      result: "The council is grateful, then busy. By evening three lords have visited {ansel}. The Queen recovers, and asks who told."
    },
    right: {
      label: "Keep her secret.",
      meters: { grace: "+l", allies: "-l" },
      cast: { corrow: { bond: 1 } },
      result: "She recovers in a week, and thanks you with her eyes. {vell} finds out a month later, and never forgets he wasn't told."
    }
  },
  {
    id: "mid_the_spouse",
    title: "A Place for Your Spouse",
    tags: ["home", "household"],
    when: { rank: { min: "steward" }, flags: { has: ["court_married"] } },
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.chamber",
    text: "Your spouse would like a place in the Queen's household, and the only one open belongs, informally, to {lady}'s daughter. Getting it costs you {lady.first}'s family. Refusing costs you peace at home for a long [[season|winter|year]].",
    left: {
      label: "Get your spouse the place.",
      meters: { allies: "-m", grace: "+m" },
      result: "Your spouse is charming at court and tells you everything that happens in the Queen's rooms. {lady.first}'s family tells everyone else."
    },
    right: {
      label: "Say the place is spoken for.",
      meters: { allies: "+s", repute: "-s" },
      result: "Supper at home is very quiet for a long time. {lady.first} sends you a note of thanks, which you hide from your spouse."
    }
  },
  {
    id: "mid_the_printers_license",
    title: "Licensing the Printers",
    tags: ["council", "town"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "vell",
    slots: { town: { pool: "town" } },
    background: "bg.council",
    text: "{vell} wants every printer in {town} licensed by the Crown, after the Courant printed [[a rude verse|a council vote|the Queen's age]]. Supporting it pleases the palace and makes the presses hate you. Opposing it costs you Vell.",
    left: {
      label: "Support the licenses.",
      meters: { grace: "+m", repute: "-s" },
      cast: { vell: { bond: 1 } },
      result: "The printers queue for licenses. The Courant prints only the weather for a month, then a verse about you, about the weather."
    },
    right: {
      label: "Oppose the licenses.",
      meters: { repute: "+s", grace: "-s" },
      result: "It fails. The printers toast you. {vell} sees you in the corridor and says he hopes you enjoy your new friends."
    }
  },
  {
    id: "mid_the_river_toll",
    title: "The River Toll",
    tags: ["morrow", "money"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.river",
    text: "Morrow has doubled the river toll at {town}, and Ardell's wool barges are rotting at the wharf. Raising Ardell's toll back costs you Morrow's friendship. Paying it costs the merchants of Ardell, who vote in the Assembly.",
    left: {
      label: "Double Ardell's toll too.",
      meters: { allies: "+m", grace: "-s" },
      cast: { ambassador: { bond: -1 } },
      result: "The merchants cheer. The river stops moving in both directions. {ambassador|cap} visits you three times in a week, very politely."
    },
    right: {
      label: "Pay Morrow's toll.",
      meters: { purse: "+s", allies: "-m" },
      result: "The barges move. The wool merchants send a deputation to the Assembly about you, with a very long scroll."
    }
  },
  {
    id: "mid_the_princes_household",
    title: "The Prince's Household",
    tags: ["ansel", "money"],
    when: { rank: { min: "steward", max: "privy_councillor" } },
    speaker: "ansel",
    slots: { estate: { pool: "estate" } },
    background: "bg.estate",
    text: "{ansel} wants his own household at {estate}, with his own servants, his own budget, and his own friends. Backing him costs you the Queen's goodwill, since it's her money. Opposing it costs you the heir.",
    left: {
      label: "Back the Prince's household.",
      meters: { allies: "+l", grace: "-l" },
      result: "He gets it. His friends move in by summer, and the bills come to you. {queen|cap} asks who thought this was wise."
    },
    right: {
      label: "Advise the Queen against it.",
      meters: { grace: "+l", allies: "-l" },
      cast: { ansel: { bond: -1, remember: "told_his_mother" } },
      result: "{queen|cap} says no. {ansel} finds out whose advice it was within the hour. He knows where the Steward's rooms are."
    }
  }
]);
