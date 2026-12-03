// Milestone 5 shared core cards: favors, asked of you and owed to you. Restraint on
// the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "favor_the_job_for_the_nephew",
    title: "A Job for the Boy",
    tags: ["favors", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "asker",
    slots: { asker: { person: "townie" }, business: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "{asker}, across the hall, has a nephew who needs a job, and knows {business} pays your crew. A word from you [[costs loyalty|costs you loyalty|costs some loyalty]] if the boy is lazy. Staying out [[costs face|costs you face|costs some face]] with the neighbors.",
    left: {
      label: "Stay out of it.",
      meters: { respect: "-s", heat: "-s" },
      result: "You say you have no idea what {asker.he} means. {asker.he|cap} nods slowly, and stops saying hello in the hall."
    },
    right: {
      label: "Put in a word.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You put in a word. The boy gets the job, and is late every day. The owner complains to you, every day, as if you were his father."
    }
  },
  {
    id: "favor_the_ticket_fix",
    title: "The Ticket",
    tags: ["favors", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "asker",
    slots: { asker: { person: "civilian" } },
    background: "bg.street",
    text: "{asker}, who runs the newsstand, got a speeding ticket that could cost {asker.his} license and the route. {asker.he|cap} heard you know people. A call [[costs money|costs you money|costs cash]] and a favor. Knowing nobody [[costs face|costs you face|costs some face]].",
    left: {
      label: "Make a call.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You make a call to a clerk who owes your capo. The ticket disappears. The newsstand saves you a paper every morning, forever."
    },
    right: {
      label: "Say you know nobody.",
      meters: { respect: "-s", heat: "-s" },
      result: "You say you don't know anybody. {asker.first} loses the license and the route. The newsstand stops saving you a paper."
    }
  },
  {
    id: "favor_the_wedding_band",
    title: "The Band",
    tags: ["favors", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "asker",
    slots: { asker: { person: "wiseguy" } },
    background: "bg.church",
    text: "{asker}'s daughter marries Saturday and the band has cancelled. Your cousin plays the accordion. Sending him costs his fee. Saying he's busy means the bride dances to a radio, and the club hears why.",
    left: {
      label: "Call your cousin.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "Your cousin plays for six hours, mostly the same four songs. The bride cries at all of them. {asker.first} owes you, and says so in a toast."
    },
    right: {
      label: "Say your cousin is busy.",
      meters: { loyalty: "-s", respect: "-s" },
      result: "Your cousin is busy. The daughter dances to a radio. {asker.first} mentions it at the club for a year, every time music plays."
    }
  },
  {
    id: "favor_the_hospital_bed",
    title: "A Bed by the Window",
    tags: ["favors", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { mother: { person: "civilian" } },
    background: "bg.church",
    text: "{mother}, who fed you when you were small, is on a cot in a hallway at Saint Brendan's. A nurse upstairs owes the crew money. Using the debt spends the crew's leverage on you. Flowers alone leave {mother.him} in the hallway.",
    left: {
      label: "Ask the nurse.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You ask the nurse. {mother.first} has a bed by the window within the hour, and a box of chocolates nobody can explain."
    },
    right: {
      label: "Visit, with flowers.",
      meters: { cash: "-s", respect: "-s" },
      result: "You visit with flowers and sit in the hallway with {mother.him} for two hours. {mother.he|cap} introduces you to everyone who passes."
    }
  },
  {
    id: "favor_the_landlord",
    title: "The Eviction",
    tags: ["favors", "collections"],
    when: { rank: { max: "soldier" } },
    speaker: "tenant",
    slots: { tenant: { person: "townie" }, landlord: { person: "civilian" } },
    background: "bg.street",
    text: "{landlord} is evicting {tenant}, who has lived there thirty years, to sell the building. Paying a month's rent costs you and only buys time. Persuading {landlord.first} works, and leaves a police report.",
    left: {
      label: "Pay a month's rent.",
      meters: { cash: "-m", respect: "+s" },
      add: { style_generous: 1 },
      result: "You pay the month. It buys time. {landlord.first} sells the building anyway, but the new owner is a friend of the crew."
    },
    right: {
      label: "Persuade the landlord.",
      meters: { respect: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "You persuade {landlord.first} in a parking garage. The eviction is cancelled. A police report is filed, then quietly withdrawn."
    }
  },
  {
    id: "favor_owed_back",
    title: "Remember Me",
    tags: ["favors", "crew"],
    when: { rank: { max: "soldier" }, turn: { min: 10 } },
    speaker: "asker",
    slots: { asker: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{asker} covered for you once, years ago, with a lie to a capo that could have cost him his ears. Tonight he asks for something. Yes before he asks may draw heat. Asking first [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Ask what it is first.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You ask first. He tells you, and is offended that you asked. He does it himself, and never asks you for anything again."
    },
    right: {
      label: "Say yes before he asks.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You do it without asking what it is. It's ugly, and it's done by morning. You're even now, and he shakes your hand on it."
    }
  },
  {
    id: "favor_the_school",
    title: "Saint Brendan's School",
    tags: ["favors", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "nun",
    slots: { nun: { pool: "name.first.f" } },
    background: "bg.church",
    text: "Sister {nun} says the furnace at Saint Brendan's School is dead, and the parish can't pay before the cold. She just looks at you. Buying one costs the crew real money. Finding one on someone's truck is free, and stolen.",
    left: {
      label: "Pass the hat.",
      meters: { cash: "-m", respect: "+s" },
      add: { style_generous: 1 },
      result: "You pass the hat at the club. The crew is generous, competitively. The furnace arrives in a week with no paperwork and works for thirty years."
    },
    right: {
      label: "Find a furnace.",
      meters: { cash: "+s", heat: "+s" },
      result: "You find a furnace on a truck that belonged to someone else. Sister {nun} doesn't ask where it came from. She prays for you, pointedly."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "favor_the_judge",
    title: "The Judge's Son",
    tags: ["favors", "law"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    slots: { judge: { pool: "name.town.last" } },
    text: "Judge {judge}'s [[son|grandson|nephew]] was caught with a bag of powder in his [[car|Mustang|dorm room]], and the judge would like it to go away. Your people can make it go away. The judge would owe your family, and he knows exactly what that means.",
    left: {
      label: "Make it go away.",
      meters: { respect: "+m", heat: "+s" },
      result: "The bag disappears from the evidence room. The judge sends a thank-you note with no signature. Two years later you collect."
    },
    right: {
      label: "Let it go to court.",
      meters: { respect: "-s", heat: "-s" },
      result: "You stay out of it. The boy pleads to a misdemeanor anyway, because he's family to a judge. The judge never knows you could have helped."
    }
  },
  {
    id: "favor_the_councilman",
    title: "The Councilman",
    tags: ["favors", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "councilman",
    slots: { councilman: { person: "townsman" } },
    background: "bg.office",
    text: "Councilman {councilman} is behind, and wants three wards brought out before the polls close, without knowing how. Doing it creatively is cheap and makes the papers. Doing it legally costs cars, gas and a day's work.",
    left: {
      label: "Get out the vote, creatively.",
      meters: { cash: "-s", heat: "+s" },
      result: "Several dead people vote, and some live people vote twice. He wins by nine thousand. The newspaper counts the dead people."
    },
    right: {
      label: "Get out the vote, legally.",
      meters: { cash: "-m", respect: "+s" },
      result: "You drive old people to the polls all day in your soldiers' cars. He wins by four hundred votes. He owes you, and he hates that."
    }
  },
  {
    id: "favor_the_priest",
    title: "The Monsignor",
    tags: ["favors", "rituals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The monsignor would like [[the crew's help|your help|the crew's help, quietly]] with a deacon who has been taking from the plate for [[years|six years|a decade]]. He doesn't want [[the police|a scandal|the bishop to hear]]. With interest [[costs face|costs you face|costs some face]]. Gently [[costs money|costs you money|costs cash]].",
    left: {
      label: "Get it back, with interest.",
      meters: { cash: "+m", respect: "-s" },
      add: { style_greedy: 1 },
      result: "You get it back with your crew's interest, and keep the interest. The monsignor finds out, and gives a sermon about moneylenders."
    },
    right: {
      label: "Get the money back, gently.",
      meters: { cash: "-s", respect: "+s" },
      result: "You visit the deacon at home with a ledger. He pays it all back from [[a coffee can|a mattress|a Bible, hollowed out]]. The monsignor says a Mass for your intentions."
    }
  },
  {
    id: "favor_the_out_of_town",
    title: "A Guest",
    tags: ["favors", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { guest: { person: "wiseguy" } },
    background: "bg.home",
    text: "A family in another city asks you to hide {guest} for a month. He's polite and brought a gun and a photo of his mother. Hiding him brings their trouble to your door. Refusing insults a family.",
    left: {
      label: "Refuse. Send him away.",
      meters: { respect: "-m", heat: "-s" },
      result: "You put him on a bus to Florida with a sandwich. His family remembers the sandwich, and not kindly."
    },
    right: {
      label: "Put him up.",
      meters: { loyalty: "+s", heat: "+m" },
      result: "You put him up in a room over the bakery. He stays two months. When he leaves, his family sends a case of wine and a debt."
    }
  },
  {
    id: "favor_the_contractor",
    title: "The Permit",
    tags: ["favors", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "builder",
    slots: { builder: { person: "townsman" } },
    background: "bg.yard",
    text: "{builder} needs a permit the city has sat on for a year, and every week costs him money. He has heard your family is good at finding lost paperwork. Finding it pays, and [[draws heat|brings heat|draws the heat]]. Staying out [[costs money|costs you money|costs cash]] and face.",
    left: {
      label: "Find it, for a fee.",
      meters: { cash: "+m", heat: "+s" },
      result: "The permit appears on the right desk by Friday. {builder.first} pays the fee and uses your concrete company. Everybody profits."
    },
    right: {
      label: "Stay out of it.",
      meters: { cash: "-s", respect: "-s" },
      result: "You decline. He goes to another family, who finds the permit faster and charges more. He tells everyone you were slow."
    }
  },

  // ---- Boss ----
  {
    id: "favor_the_cardinal",
    title: "The Cardinal",
    tags: ["favors", "rituals"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.church",
    text: "The cardinal is coming to Port Calder for the cathedral's anniversary, and the diocese asks whether your family could guarantee that nothing happens to anyone that week. A quiet week [[costs loyalty|costs you loyalty|costs some loyalty]]. Refusing [[costs face|costs you face|costs some face]].",
    left: {
      label: "Guarantee it.",
      meters: { loyalty: "-s", respect: "+m" },
      result: "You freeze every piece of business for a week. Nothing happens to anyone. The cardinal blesses the city. Your captains lose a week's money."
    },
    right: {
      label: "Refuse. Business as usual.",
      meters: { respect: "-m", cash: "+s" },
      result: "You keep things running. Nothing happens to the cardinal. Something happens to a bookmaker, and the cardinal reads about it on the plane home."
    }
  },
  {
    id: "favor_the_senator",
    title: "The Senator's Problem",
    tags: ["favors", "law"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "A state senator has a problem with a photographer who has photographs. He'd like the negatives, and the photographer gone, and he'll owe you a vote. Buying them [[costs money|costs you money|costs cash]]. Keeping them for yourself [[draws heat|brings heat|draws the heat]].",
    left: {
      label: "Buy the negatives.",
      meters: { cash: "-m", respect: "+s" },
      result: "You buy the negatives from the photographer for a fortune and a one-way ticket. The senator owes you a vote, and a fortune."
    },
    right: {
      label: "Keep the negatives.",
      meters: { cash: "-s", heat: "+m" },
      result: "You get the negatives, and keep copies. The senator votes the way you want for the rest of his career, which is long and miserable."
    }
  },
  {
    id: "favor_the_old_friend",
    title: "Your Oldest Debt",
    tags: ["favors", "crew"],
    when: { rank: { min: "underboss" }, turn: { min: 30 } },
    speaker: "asker",
    slots: { asker: { person: "townsman" } },
    background: "bg.booth",
    text: "{asker} gave you your first real money, when you were nobody. He has never asked for anything. Now his grandson is in trouble with your own crew. Forgiving the boy [[costs loyalty|costs you loyalty|costs some loyalty]]. Business as usual [[costs face|costs you face|costs some face]].",
    left: {
      label: "Forgive the grandson.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You forgive the grandson's debt. Your crew grumbles about a boss who plays favorites. {asker.first} cries, and says you were always good."
    },
    right: {
      label: "Business is business.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You tell him business is business. The grandson pays, slowly. {asker.first} never speaks to you again, and tells his grandson why."
    }
  }
]);
