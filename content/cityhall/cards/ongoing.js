// Ongoing effects (DESIGN.md 14.16): choices that start something that runs every
// season, and the later cards that stop them. Each effect is named on its result
// line, ticks beside its meters, and sits in the Ledger's Running list.
// Starters come once a life. A stop card comes only while its effect runs.
Game.pack("cityhall").cards([

  // ---- The campaign loan: money now, money every season after ----
  {
    id: "ong_the_bank_loan",
    title: "The Bank on Gantry Street",
    tags: ["money", "precinct"],
    when: { rank: { max: "alderman" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { street: { pool: "street" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "The campaign is [[broke|three weeks from broke|behind on the printer]], and the election is not. The savings and loan on {street} will lend you {sum} against your house, at a rate the manager calls [[neighborly|very reasonable|a favor]].",
    left: {
      label: "Cut the mailers.",
      meters: { chest: "+s", approval: "-m" },
      result: "No mailers this year. You knock on the doors yourself instead. Some of them open."
    },
    right: {
      label: "Sign the loan.",
      meters: { chest: "+l", scandal: "+s" },
      ongoing: { id: "campaign_loan", label: "The campaign loan", per: { chest: -1 }, seasons: 10 },
      result: "You sign in three places. The mailers go out Tuesday. The payments start Friday, and keep starting every month."
    }
  },
  {
    id: "ong_the_second_mortgage",
    title: "Second Mortgage",
    tags: ["money", "home"],
    when: { rank: { min: "council_president" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.home",
    text: "A citywide race costs [[four|five|six]] times a ward race. Your house is paid off. The bank would be glad to change that.",
    left: {
      label: "Run on what you have.",
      meters: { chest: "-m", approval: "+s" },
      result: "You run a small campaign with a big heart. The papers call it scrappy, which means poor."
    },
    right: {
      label: "Mortgage the house.",
      meters: { chest: "+l", approval: "-s" },
      ongoing: { id: "campaign_loan", label: "The second mortgage", per: { chest: -1 }, seasons: 10 },
      result: "The money comes in a week. The payment comes every month, on the first, like a bill from someone who knows where you live."
    }
  },
  {
    id: "ong_stop_the_loan",
    title: "Paid Off",
    tags: ["money"],
    when: { running: ["campaign_loan"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "The loan officer [[retires|is transferred|is replaced by a nephew]], and the bank sends a letter: the rest of the loan could be paid now, at a small discount, if you like. You would like.",
    left: {
      label: "Keep paying monthly.",
      meters: { approval: "-s", scandal: "-s" },
      result: "You keep paying. The letter goes in a drawer with all the other letters that say you could have done better."
    },
    right: {
      label: "Pay it all off.",
      meters: { chest: "-m", approval: "+s" },
      stop: ["campaign_loan"],
      result: "You pay it at the counter, all of it, in one check. The teller stamps it paid and smiles. You keep the stub."
    }
  },

  // ---- The ghost: a name on the payroll nobody has seen ----
  {
    id: "ong_the_ghost",
    title: "A Name on the Payroll",
    tags: ["favors", "club"],
    when: { rank: { min: "captain" } },
    weight: 12, cooldown: 200,
    speaker: "teddy",
    slots: { job: { pool: "job" } },
    background: "bg.club",
    text: "{teddy} has a name, [[on a napkin|on a business card|on a matchbook]], he would like added to your payroll, as {job}. The name will never come to work. The name's paycheck will go to someone who did the Club [[a great favor|a quiet favor in 1986|a favor nobody discusses]].",
    left: {
      label: "Say the payroll is full.",
      meters: { party: "-m", scandal: "-s" },
      result: "{teddy} says he understands, and puts the name on someone else's payroll by Friday. He remembers whose was full."
    },
    right: {
      label: "Add the name.",
      meters: { party: "+m" },
      ongoing: { id: "ghost_payroll", label: "The ghost on the payroll", per: { scandal: 1 }, seasons: 14 },
      result: "The name goes on. Every two weeks a check is cut for someone who does not exist, and somebody in a basement files the stub."
    }
  },
  {
    id: "ong_stop_the_ghost",
    title: "Fire the Ghost",
    tags: ["favors", "law"],
    when: { running: ["ghost_payroll"] },
    weight: 30, cooldown: 8,
    speaker: "ada",
    background: "bg.office",
    text: "{ada} has noticed that one of your employees has never once used a sick day, a vacation day, or a door. She would like you to explain, or to fix it before she has to.",
    left: {
      label: "Take the name off.",
      meters: { party: "-m", scandal: "-s" },
      stop: ["ghost_payroll"],
      cast: { ada: { bond: 1 } },
      result: "The name comes off. {teddy} hears by noon. He does not call, which is how {teddy} says the worst things."
    },
    right: {
      label: "Ask her for a month.",
      meters: { scandal: "+s", party: "+s" },
      cast: { ada: { bond: -1 } },
      result: "She gives you a month and writes the date in a very small notebook. You have seen that notebook before."
    }
  },

  // ---- The radio hour: approval now, money every season ----
  {
    id: "ong_the_radio_hour",
    title: "Saturday Mornings",
    tags: ["press", "precinct"],
    when: { rank: { min: "alderman" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "A small AM station offers you an hour every Saturday morning: callers, complaints, and [[polka records|a cooking segment|the weather]] between. You would have to buy the airtime yourself.",
    left: {
      label: "Buy the hour.",
      meters: { approval: "+m", party: "-s" },
      ongoing: { id: "radio_hour", label: "Your radio hour", per: { chest: -1 }, seasons: 12 },
      result: "Every Saturday at eight you take calls about [[potholes|parking|the neighbors]]. Half the ward listens. The other half calls in."
    },
    right: {
      label: "Say no thanks.",
      meters: { approval: "-s", chest: "+s" },
      result: "The hour goes to a man who sells mattresses. He is very good on the radio."
    }
  },
  {
    id: "ong_stop_the_radio",
    title: "Off the Air",
    tags: ["press", "money"],
    when: { running: ["radio_hour"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.newsroom",
    text: "The station manager says the airtime is going up [[again|by half|in the new year]]. Your callers have become regulars, and the regulars have become a voting bloc.",
    left: {
      label: "End the show.",
      meters: { approval: "-m", chest: "+s" },
      stop: ["radio_hour"],
      result: "Your last show is a full hour of goodbyes. Stan cries on the air. The mattress man takes the slot back."
    },
    right: {
      label: "Keep the show.",
      meters: { chest: "-s", approval: "+s" },
      result: "You keep it. A caller named Stan has called every week for a year. You have started to look forward to Stan."
    }
  },

  // ---- The feud: Party every season, until you make up ----
  {
    id: "ong_the_feud",
    title: "In Front of Everyone",
    tags: ["club", "rivals"],
    when: { rank: { min: "captain" }, cast: { teddy: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "teddy",
    background: "bg.club",
    text: "At the Club's monthly dinner {teddy} tells a story about you, loudly, about [[your first precinct|your mother|the time you lost a ballot box]]. Everyone laughs. It is not a nice story, and some of it is true.",
    left: {
      label: "Answer him, louder.",
      meters: { approval: "+m", party: "-s" },
      ongoing: { id: "teddy_feud", label: "The feud with Teddy", per: { party: -1 } },
      cast: { teddy: { bond: -1 } },
      result: "You tell a better story about {teddy}, and it is all true. The room goes quiet. The feud starts with dessert."
    },
    right: {
      label: "Laugh along.",
      meters: { party: "+s", approval: "-m" },
      result: "You laugh harder than anyone. {teddy} claps you on the back. Later, alone, you write the story down, word for word."
    }
  },
  {
    id: "ong_stop_the_feud",
    title: "Making Up",
    tags: ["club", "rituals"],
    when: { running: ["teddy_feud"] },
    weight: 30, cooldown: 8,
    speaker: "teddy",
    background: "bg.diner",
    text: "{teddy}'s [[daughter is getting married|mother has died|bowling team has won the league]]. There is an envelope for you at the Club, with an invitation in it. It is not addressed in his handwriting.",
    left: {
      label: "Stay home.",
      meters: { party: "-s", approval: "+s" },
      result: "You send a card. He sends nothing back. The feud goes into its second year, like a marriage."
    },
    right: {
      label: "Go, and shake his hand.",
      meters: { party: "+m", approval: "-s" },
      stop: ["teddy_feud"],
      cast: { teddy: { bond: 1 } },
      result: "You shake his hand in front of two hundred people. He holds on a second too long, and says, “Okay.” That is the whole apology, from both of you."
    }
  },

  // ---- The tail: Scandal every season, for a while ----
  {
    id: "ong_the_gray_coat",
    title: "The Gray Coat",
    tags: ["law", "home"],
    when: { rank: { min: "alderman" }, meters: { scandal: { min: 40 } } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "The same man in a gray coat has been at the bus stop outside your house for [[a week|nine days|two weeks]]. He has never taken a bus. He is writing down who visits you, and the visitors are starting to notice.",
    left: {
      label: "Ignore him.",
      meters: { scandal: "-m", approval: "-m" },
      ongoing: { id: "the_tail", label: "The man in the gray coat", per: { scandal: 1 }, seasons: 8 },
      result: "You ignore him. He does not ignore you. He writes down who visits, and when, and how long they stay."
    },
    right: {
      label: "Bring him coffee.",
      meters: { scandal: "+m", party: "-m" },
      result: "He thanks you, sips it, and gets on the next bus, the first one he has ever taken. A woman in a blue coat replaces him."
    }
  },
  {
    id: "ong_stop_the_tail",
    title: "The Lawyer's Letter",
    tags: ["law", "money"],
    when: { running: ["the_tail"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "A lawyer you know says a letter on his firm's paper, to the right office downtown, would make the man in the gray coat find a different bus stop. Letters on his paper cost [[a great deal|more than you'd think|by the word]].",
    left: {
      label: "Wait it out.",
      meters: { approval: "-s", party: "+s" },
      result: "You wait. He waits. You both get to know the bus schedule very well."
    },
    right: {
      label: "Pay for the letter.",
      meters: { chest: "-m", scandal: "-s" },
      stop: ["the_tail"],
      result: "The letter goes out Monday. By Wednesday the bus stop is empty. By Friday you miss him a little."
    }
  },

  // ---- The retainer: money every season, and questions ----
  {
    id: "ong_the_retainer",
    title: "A Consulting Retainer",
    tags: ["money", "favors"],
    when: { rank: { min: "alderman" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { builder: { person: "builder" } },
    background: "bg.diner",
    text: "{builder} wants to pay you a monthly retainer as a [[community consultant|neighborhood advisor|liaison]]. Nothing illegal, he says. Just advice, about the neighborhood, whenever he asks for it.",
    left: {
      label: "Take the retainer.",
      meters: { chest: "+m", approval: "-s" },
      ongoing: { id: "the_retainer", label: "The retainer", per: { chest: 1, scandal: 1 }, seasons: 12 },
      result: "The check comes on the first of every month. {builder} asks for advice twice a year, about permits, mostly."
    },
    right: {
      label: "Turn it down.",
      meters: { chest: "-s", scandal: "-s" },
      result: "You turn it down. He hires your opponent's brother-in-law instead, for the same job."
    }
  },
  {
    id: "ong_stop_the_retainer",
    title: "The Disclosure Form",
    tags: ["money", "law"],
    when: { running: ["the_retainer"] },
    weight: 30, cooldown: 8,
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} has read your financial disclosure form and found the retainer. She would like to know what a liaison does, exactly, in your own words.",
    left: {
      label: "Explain it, at length.",
      meters: { scandal: "+s", approval: "-s" },
      result: "You explain for twenty minutes. She quotes eleven words of it. They are the worst eleven."
    },
    right: {
      label: "Resign the retainer.",
      meters: { chest: "-m", approval: "+s" },
      stop: ["the_retainer"],
      result: "You resign it that afternoon and say so in the story. {delia} prints that too, in the last paragraph, where fair things go."
    }
  }
]);
