// Milestone 5 shared core cards: vice. Card games, numbers, the book, loans, the
// after-hours rooms. Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "vice_the_floating_game",
    title: "The Floating Game",
    tags: ["vice", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "The crew's card game floats so the police never find it. This week it's upstairs at {bar}, and the owner wants rent nobody agreed to. Paying [[costs money|costs cash|costs you money]]. Leaning on him [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Pay the rent.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay what he asks. The game runs smooth all night. The owner tells his friends what he charged, and next week's room costs more."
    },
    right: {
      label: "Lean on the owner.",
      meters: { respect: "+m", heat: "+s" },
      result: "You explain, in his own stockroom, that the arrangement is the crew's. He agrees to it. The beer is free from then on."
    }
  },
  {
    id: "vice_the_numbers_runner",
    title: "Light Bag",
    tags: ["vice", "collections"],
    when: { rank: { max: "soldier" } },
    speaker: "runner",
    slots: { runner: { person: "kid" } },
    background: "bg.street",
    text: "{runner}, who carries [[the crew's|your crew's|the men's]] numbers slips, came in light two days running. He says the bag ripped. He has a new jacket. Docking his pay costs little. Taking the jacket shames him.",
    left: {
      label: "Take it from his pay.",
      meters: { cash: "-s", respect: "-s" },
      result: "You dock his pay and say nothing more. He keeps the jacket. The bag stops ripping, mostly."
    },
    right: {
      label: "Take his jacket as payment.",
      meters: { respect: "+s", loyalty: "-s" },
      add: { style_violent: 1 },
      result: "You take the jacket off his back on the corner, in front of everyone. It doesn't fit you. You wear it anyway, for a week."
    }
  },
  {
    id: "vice_the_sure_thing",
    title: "The Sure Thing",
    tags: ["vice", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "tipster",
    slots: { tipster: { person: "wiseguy" }, sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.bar",
    text: "{tipster} has a horse in the fifth that can't lose: the other jockeys have been spoken to. He wants {sum} to bet for both of you. A fixed race [[draws heat|brings heat|draws the heat]]. Passing [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Put it all in.",
      meters: { cash: "+m", heat: "+m" },
      result: "You put it in. The horse wins by a nose. The racing commission opens an inquiry into the fifth race, and into who bet on it."
    },
    right: {
      label: "Pass on the bet.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You pass. The horse wins by six lengths. {tipster.first} tells the story at the bar for a month, and you buy every round of it."
    }
  },
  {
    id: "vice_the_after_hours",
    title: "Four in the Morning",
    tags: ["vice", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { cop: { person: "townsman" } },
    background: "bg.bar",
    text: "At four in the morning {cop}, a patrolman in uniform, walks into the packed after-hours club and sits at the bar, waiting. Closing costs the night's take. Pouring him a drink starts a habit.",
    left: {
      label: "Close the bar.",
      meters: { cash: "-m", respect: "+s" },
      result: "You shut it down and send everyone home. {cop.first} watches them go. Your club is the only one on the block that's never raided."
    },
    right: {
      label: "Pour him a drink.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pour him a drink and put an envelope under the glass. He drinks it, and leaves, and comes back every Friday at four."
    }
  },
  {
    id: "vice_the_loan",
    title: "Five for Six",
    tags: ["vice", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "borrower",
    slots: { borrower: { person: "townie" }, trade: { pool: "trade" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.booth",
    text: "{borrower}, {trade}, needs {sum} until Friday and is shaking. The crew's rate is five for six a week, and will bury {borrower.him}. A friend's rate costs you the interest, and the crew can't know.",
    left: {
      label: "Charge the crew's rate.",
      meters: { cash: "+m", heat: "+s" },
      add: { style_greedy: 1 },
      result: "You lend it at the crew's rate. {borrower.first} pays the interest for eleven weeks before {borrower.he} pays any of the money."
    },
    right: {
      label: "Lend it at a friend's rate.",
      meters: { cash: "-s", loyalty: "-s" },
      add: { style_generous: 1 },
      result: "You lend it with no interest and tell nobody. {borrower.first} pays back on Friday, to the dollar, and brings you a cake."
    }
  },
  {
    id: "vice_the_bingo",
    title: "Bingo Night",
    tags: ["vice", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.church",
    slots: { day: { pool: "day" } },
    text: "The {day} bingo at Saint Brendan's pays the crew [[to make sure nobody robs it|to keep it safe|to watch the door]]. Tonight the priest asks, [[quietly|very quietly|between games]], whether the crew could also make sure that [[his card|the card he plays|his own card]] wins the blackout.",
    left: {
      label: "Keep it honest.",
      meters: { respect: "+s", cash: "-s" },
      result: "You keep the game straight. A grandmother from Kiln Street wins the blackout and cries. The priest pouts through the final prayer."
    },
    right: {
      label: "Fix it for Father.",
      meters: { cash: "+s", respect: "-m" },
      result: "You fix it. The priest wins the blackout for the third week running. The grandmothers know, and say so in church, loudly."
    }
  },
  {
    id: "vice_the_parlay_card",
    title: "Parlay Cards",
    tags: ["vice", "law"],
    when: { rank: { max: "soldier" }, season: "autumn" },
    speaker: "narrator",
    slots: { business: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "The crew's parlay cards go out through {business}, and the owner's son fills some out himself after the games end. Telling his father is gentle and [[costs money|costs cash|costs you money]]. Scaring the son [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Tell his father. Go easy.",
      meters: { respect: "-s", cash: "-s" },
      result: "You talk to the father, who talks to the son. The cards come back clean. The son finds a job at a gas station, and hates it."
    },
    right: {
      label: "Scare the son yourself.",
      meters: { respect: "+s", heat: "+s" },
      add: { style_violent: 1 },
      result: "You talk to the son, behind the store. He writes with his left hand now. The father pays his envelope early for a year."
    }
  },
  {
    id: "vice_the_card_cheat",
    title: "A Card Up the Sleeve",
    tags: ["vice", "disputes"],
    when: { rank: { max: "soldier" } },
    speaker: "cheat",
    slots: { cheat: { person: "townsman" } },
    background: "bg.bar",
    text: "{cheat} won nine hands at your game, and the ninth card came out of his cuff. The whole table saw. Breaking his wrist is a lesson, and a story for the emergency room. Refunding every pot comes out of the house.",
    left: {
      label: "Break his wrist.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You break the cuff and the wrist in it. Nobody cheats at your game again. Somebody tells a doctor at Saint Brendan's how it happened."
    },
    right: {
      label: "Give everyone their money back.",
      meters: { cash: "-m", respect: "-s" },
      result: "You refund every pot from the house money and send {cheat.first} home. The game goes on, a little poorer and a little more careful."
    }
  },
  {
    id: "vice_the_new_machine",
    title: "The Poker Machine",
    tags: ["vice", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "vendor",
    slots: { vendor: { person: "wiseguy" }, bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{vendor}, from another crew, wants a video poker machine in {bar}, which is on your route. Taking a cut without asking crosses {crumbs}. Asking first costs time, and the cut.",
    left: {
      label: "Take a cut.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You take a cut and say nothing upstairs. The machine earns well. {crumbs} finds out from the bartender, who wanted a cut too."
    },
    right: {
      label: "Ask Crumbs first.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You ask {crumbs}, who says no, then puts in his own machine a week later. It pays out a little less. Everyone notices."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "vice_the_book",
    title: "The Super Bowl",
    tags: ["vice", "money"],
    when: { rank: { min: "capo", max: "underboss" }, season: "winter" },
    speaker: "narrator",
    background: "bg.office",
    text: "Super Bowl week, and your book is heavy on one side. If the favorite covers, the crew pays out more than it made all year. Laying it off [[costs money|costs you money|costs cash]] and face. Riding it out [[draws heat|brings heat|draws the heat]].",
    left: {
      label: "Lay it off on another family.",
      meters: { cash: "-m", respect: "-s" },
      result: "You lay half of it off with a book across the river. The favorite covers. You lose a little instead of everything, and they know your book is soft."
    },
    right: {
      label: "Ride it out. Take the risk.",
      meters: { cash: "+l", heat: "+s" },
      result: "You ride it. The favorite fumbles twice in the fourth quarter. Your book has its best year, and three bettors want a word about the fumbles."
    }
  },
  {
    id: "vice_the_shylock",
    title: "The Shylock",
    tags: ["vice", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "lender",
    slots: { lender: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{lender}, who runs your loans, has a borrower in the hospital and two hiding. He wants to go harder. That collects, and sends someone to the DA. Writing off the worst costs money, and the street calls you soft.",
    left: {
      label: "Write off the worst.",
      meters: { cash: "-m", respect: "-s" },
      add: { style_generous: 1 },
      result: "You write off the three worst loans. {lender.first} sulks. The street starts saying your crew has gone soft, which is quieter."
    },
    right: {
      label: "Let him go harder.",
      meters: { cash: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You let him. Two of the three pay. The third goes to the district attorney, with photographs of the first."
    }
  },
  {
    id: "vice_the_casino_junket",
    title: "The Junket",
    tags: ["vice", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "A casino [[down the shore|in Atlantic City|down the shore]] runs a bus junket for high rollers, and wants your crew to fill it. The casino pays per head. The heads owe your crew {sum} between them and would all like to [[get even|get even|win it back]].",
    left: {
      label: "Fill the bus with civilians.",
      meters: { cash: "+s", respect: "-s" },
      result: "You fill the bus with dentists and grandmothers. The casino is satisfied. Your own degenerates are furious they didn't get to go."
    },
    right: {
      label: "Send the debtors.",
      meters: { cash: "+m", heat: "+s" },
      result: "You send the debtors, with a soldier to collect at the tables. Most of them lose. One wins big and gets off the bus in another state."
    }
  },
  {
    id: "vice_the_massage_parlor",
    title: "The Parlor",
    tags: ["vice", "law"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.street",
    text: "The [[massage parlor|health spa|“sauna”]] on [[Gantry Street|Dock Road|Pell Street]] pays well and costs nothing, until a councilman's [[son|nephew|brother-in-law]] is arrested there in a raid. The councilman would like to know who owns the building. So would the newspaper.",
    left: {
      label: "Lean on the councilman.",
      meters: { respect: "+s", heat: "+m" },
      result: "You remind him, through a friend, how often [[the boy|his relative|the young man]] visited before the raid. The councilman loses interest. The newspaper doesn't."
    },
    right: {
      label: "Close it.",
      meters: { cash: "-m", heat: "-l" },
      result: "You close it that night and sell the building through three companies. The newspaper finds two of them. The trail goes cold at the third."
    }
  },
  {
    id: "vice_the_degenerate",
    title: "Your Best Customer",
    tags: ["vice", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "gambler",
    slots: { gambler: { person: "wiseguy" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.bar",
    text: "{gambler}, one of your soldiers, owes your book {sum}, loses every game, and earns well on the street. Now he has a system. More credit [[costs money|costs you money|costs cash]]. Cutting him off [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Extend the line.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You extend the line. He loses that too, and then he works off every dollar on the street, for years, grateful and miserable."
    },
    right: {
      label: "Cut him off.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You cut him off. He takes his system to a book across the bridge, loses there instead, and gives them your street to settle the debt."
    }
  },
  {
    id: "vice_the_rival_book",
    title: "Lower Juice",
    tags: ["vice", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.office",
    text: "{rival|cap} opened a sports book on your side of the bridge with cheaper juice, and [[half your bettors|a third of your bettors|your best bettors]] moved. Closing it [[brings heat|draws heat|brings the police]]. Matching their price [[costs money|costs cash|costs you money]].",
    left: {
      label: "Close their book.",
      meters: { respect: "+m", heat: "+s" },
      result: "You close their book for them, one night, with a fire that the fire marshal calls electrical. Your bettors come back, and pay full price."
    },
    right: {
      label: "Match their price.",
      meters: { cash: "-m", respect: "-s" },
      result: "You lower your juice to match. The bettors come back. Your book earns less for a year, and then {rival} gets bored and leaves."
    }
  },

  // ---- Boss ----
  {
    id: "vice_the_new_product",
    title: "The New Product",
    tags: ["vice", "orders"],
    when: { rank: "boss" },
    speaker: "table",
    background: "bg.booth",
    text: "The Table is split on the powder business, and your vote decides it. Yes makes enormous money, and brings a federal task force. No keeps your hands clean and your soldiers poor, and two families go ahead anyway.",
    left: {
      label: "Vote yes.",
      meters: { cash: "+l", heat: "+m" },
      result: "You vote yes, and take a percentage. The money is unbelievable. So is the size of the task force the government builds to look at it."
    },
    right: {
      label: "Vote no.",
      meters: { cash: "-m", respect: "+s" },
      result: "You vote no. The two families who wanted in go ahead anyway, quietly. You keep your hands clean and your soldiers poor."
    }
  },
  {
    id: "vice_the_commission_tax",
    title: "Your Piece",
    tags: ["vice", "money"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.office",
    text: "Every game, book and loan in the city pays your family a piece. {rival|cap} has stopped, and [[three|four|two|five]] other operators are watching. A polite reminder looks soft. A lesson works, and draws heat.",
    left: {
      label: "Send a reminder.",
      meters: { cash: "-s", respect: "-s" },
      result: "You send a lawyer with a letter. {rival|cap} pays half. The other operators pay half too, as of next month."
    },
    right: {
      label: "Make it a lesson.",
      meters: { respect: "+l", heat: "+s" },
      add: { style_violent: 1 },
      result: "You make it a lesson the whole city can read. Everyone pays, on time, in full, for years, and nobody ever forgets who taught it."
    }
  },
  {
    id: "vice_the_lottery",
    title: "The State Lottery",
    tags: ["vice", "money"],
    when: { rank: { min: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    text: "The state's new numbers game has [[television drawings|a lady on television]] and better odds than yours, and your runners' bags get lighter. Letting your game die costs the runners. Booking the state's number risks heat.",
    left: {
      label: "Let the numbers die.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You let the numbers wind down. Forty runners need new work. Most of them find it in your other businesses, and some of them are bad at it."
    },
    right: {
      label: "Book the state's number.",
      meters: { cash: "+m", heat: "+s" },
      result: "You book the state's number, with better payouts and credit. The bags get heavy again. The state lottery commission isn't amused."
    }
  }
]);
