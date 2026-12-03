// Milestone 5 shared core cards: collections. Debts, protection, late payers.
// Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "collect_the_new_owner",
    title: "New Management",
    tags: ["collections", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "owner",
    slots: { owner: { person: "civilian" }, business: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "{owner}, new at {business}, has never heard of an envelope and asks what the money is for. Explaining kindly [[looks soft|looks weak|reads as soft]]. Breaking something teaches fast and [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Explain it kindly.",
      meters: { respect: "-s", cash: "-s" },
      result: "You explain about broken windows and fires that start by themselves. {owner.first} pays, and asks for a receipt, and you write one."
    },
    right: {
      label: "Break something. Show {owner.him}.",
      meters: { cash: "+s", heat: "+m" },
      add: { style_violent: 1 },
      result: "A window breaks that night. {owner.first} understands perfectly in the morning, and pays, and will never forget you."
    }
  },
  {
    id: "collect_the_sick_day",
    title: "In Bed",
    tags: ["collections", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "debtor",
    slots: { debtor: { person: "townsman" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.home",
    text: "{debtor} owes {sum} and is in bed with pneumonia, which his wife shows you from the doorway. He might be faking. Collecting from her [[costs face|costs you face|costs some face]]. Waiting [[costs money|costs you money|costs cash]].",
    left: {
      label: "Collect from the wife.",
      meters: { cash: "+s", respect: "-m" },
      result: "You collect from his wife, out of her purse, in the doorway. The whole block watches you walk to your car."
    },
    right: {
      label: "Come back next week.",
      meters: { cash: "-s", respect: "-s" },
      result: "You come back next week. He's up, and pays, with a cough. His wife gives you soup in a jar, which you didn't want and eat."
    }
  },
  {
    id: "collect_the_dog",
    title: "Beware of Dog",
    tags: ["collections", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { debtor: { person: "townsman" } },
    background: "bg.street",
    text: "{debtor} has bought a very large dog that sits between you and the door on collection day, while he smiles behind the screen. A steak for the dog [[costs money|costs cash|costs you money]] and dignity. Getting rid of it [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Bring the dog a steak.",
      meters: { cash: "-s", respect: "-s" },
      result: "You bring the dog a steak. The dog loves you. {debtor.first} is betrayed by his own animal, and pays."
    },
    right: {
      label: "Get rid of the dog.",
      meters: { respect: "+s", heat: "+s" },
      add: { style_violent: 1 },
      result: "You deal with the dog. {debtor.first} pays on time, every week, and never looks you in the eye again."
    }
  },
  {
    id: "collect_the_kid_brother_pays",
    title: "The Brother Pays",
    tags: ["collections", "home"],
    when: { rank: { max: "soldier" } },
    speaker: "kid",
    slots: { kid: { person: "kid" }, debtor: { person: "townsman" } },
    background: "bg.street",
    text: "{kid}, fifteen, brings his hiding brother {debtor}'s debt in coins from a paper route, trying not to cry. Taking it costs you with anyone watching. Sending him home [[costs the money|costs the cash|loses the money]].",
    left: {
      label: "Take the kid's money.",
      meters: { cash: "+s", respect: "-s" },
      add: { style_greedy: 1 },
      result: "You take it, and count it on the corner. It's short by eleven cents. The kid says he'll bring the rest tomorrow, and he does."
    },
    right: {
      label: "Send him home.",
      meters: { cash: "-s", respect: "-s" },
      result: "You send him home with his money. You find the brother that night and explain how little you think of him."
    }
  },
  {
    id: "collect_the_bar_tab",
    title: "The Tab",
    tags: ["collections", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "bartender",
    slots: { bartender: { person: "townie" }, bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{bartender} at {bar} pays every week, and a made man from your crew drinks a free bottle every week. The tab now beats the envelope. Making him pay [[costs his goodwill|loses his goodwill|sours him on you]]. Paying it yourself [[costs money|costs cash|costs you money]].",
    left: {
      label: "Make the made man pay up.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You mention it to him, carefully. He pays, insulted. He also mentions you to your capo, in a tone."
    },
    right: {
      label: "Pay the tab yourself.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You pay the tab and say nothing. {bartender.first} is grateful. The made man keeps drinking, and you keep paying, it turns out."
    }
  },
  {
    id: "collect_the_cash_register",
    title: "The Register",
    tags: ["collections", "law"],
    when: { rank: { max: "soldier" } },
    speaker: "owner",
    slots: { owner: { person: "civilian" }, business: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "{owner} at {business} has started paying by check, made out to cash. {owner.he|cap} says the bank likes paper. Cashing it leaves a paper trail for a prosecutor. Refusing it costs a week's envelope.",
    left: {
      label: "Cash the check.",
      meters: { cash: "+s", heat: "+m" },
      result: "You cash it. The check, with the endorsement on the back, goes into a file at the district attorney's office."
    },
    right: {
      label: "Cash only, please.",
      meters: { cash: "-s", heat: "-s" },
      result: "You hand the check back and explain that the crew prefers cash. {owner.first} nods, and pays cash, and seems relieved."
    }
  },
  {
    id: "collect_the_funeral_day",
    title: "Bad Timing",
    tags: ["collections", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "debtor",
    slots: { debtor: { person: "townsman" } },
    background: "bg.church",
    text: "Collection day falls on the day {debtor} buries his father, and the envelope is in his pocket on the church steps. Collecting there costs you with the whole parish. Waiting costs a day's money.",
    left: {
      label: "Pay your respects.",
      meters: { cash: "-s", respect: "+s" },
      result: "You shake his hand, say a few words about his father, and leave. He brings the envelope to the club the next day, with extra."
    },
    right: {
      label: "Collect on the steps.",
      meters: { cash: "+s", respect: "-m" },
      result: "You collect on the steps. He hands it over without a word. The priest saw. So did everyone else at the funeral."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "collect_the_big_debtor",
    title: "Too Big to Hurt",
    tags: ["collections", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "debtor",
    slots: { debtor: { person: "townsman" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "{debtor} owes {sum} and owns three car dealerships. If you hurt him, the dealerships close, and the dealerships launder half of your crew's money. He knows this. He has started to say it.",
    left: {
      label: "Threaten him anyway.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You remind him that he can be replaced, in a car on the lot, after hours. He pays every dollar within a month."
    },
    right: {
      label: "Take a dealership.",
      meters: { cash: "+m", respect: "-s" },
      result: "You take the smallest dealership as payment, and keep him running the rest. He hates it. You own a car lot now, which is useful."
    }
  },
  {
    id: "collect_the_collector",
    title: "Skimming Off the Top",
    tags: ["collections", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.booth",
    text: "Your best collector, {soldier}, has skimmed every envelope for a year, and the owners are complaining. Making an example costs you your best collector. Making him pay it back keeps him, [[a little|a bit|slightly]] less eager.",
    left: {
      label: "Make an example.",
      meters: { respect: "+m", loyalty: "-m" },
      add: { style_violent: 1 },
      result: "You make an example of him in front of the crew. Your envelopes are honest for a long time. You need a new best collector."
    },
    right: {
      label: "Make him pay it back.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You make him pay back every dollar, from his own cut, over a year. He does it. He's a little less eager on the street."
    }
  },
  {
    id: "collect_the_restaurant_row",
    title: "Restaurant Row",
    tags: ["collections", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.street",
    text: "[[Six|Five|Seven|Eight]] restaurants on Ferry Street have stopped paying, saying {rival} will protect them for less. {rival|cap} hasn't been told yet. Warning them off costs a favor. Closing one restaurant brings heat.",
    left: {
      label: "Warn the rivals off.",
      meters: { cash: "-s", respect: "+s" },
      result: "You tell {rival} about their new customers. They laugh, and say no thanks. The restaurants pay you again, with an apology."
    },
    right: {
      label: "Close one restaurant.",
      meters: { cash: "+m", heat: "+s" },
      result: "One restaurant has a kitchen fire. The others start paying again the next morning, with back pay, and no apology."
    }
  },
  {
    id: "collect_the_widow_debt",
    title: "The Debt Outlived Him",
    tags: ["collections", "home"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "widow",
    slots: { widow: { pool: "name.town.f" }, sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.home",
    text: "A man who owed your crew {sum} has died, and his widow, {widow}, found your name in his book. She brings the money. Taking it costs your name in the parish. Tearing up the page costs the debt.",
    left: {
      label: "Tear up the page.",
      meters: { cash: "-m", respect: "+s" },
      add: { style_generous: 1 },
      result: "You tear the page out of the book and give it to her. She keeps it. She tells the whole parish, which is better than the money."
    },
    right: {
      label: "Take the envelope.",
      meters: { cash: "+m", respect: "-s" },
      result: "You take it. She thanks you for being honest about the amount. It's the least honest thing you've done all week."
    }
  },

  // ---- Boss ----
  {
    id: "collect_the_city_contract",
    title: "Two Percent",
    tags: ["collections", "money"],
    when: { rank: "boss" },
    speaker: "narrator",
    background: "bg.office",
    text: "A man in the comptroller's office collects your two percent on city contracts, and now takes three and keeps one. [[Letting it go|Letting it slide|Letting it pass]] invites others to skim. Punishing him [[brings heat|draws heat|brings the police]] to a city office.",
    left: {
      label: "Let him keep skimming.",
      meters: { cash: "-m", respect: "-s" },
      result: "You let him keep it. He buys a house in the suburbs. The other men in the city's pockets start doing their own rounding."
    },
    right: {
      label: "Punish him for skimming.",
      meters: { respect: "+m", heat: "+s" },
      result: "Your people correct his arithmetic, in his new house in the suburbs. He goes back to two percent, and stops answering the phone."
    }
  },
  {
    id: "collect_the_old_crew_debt",
    title: "What the Old Boss Was Owed",
    tags: ["collections", "rivals"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "In the old boss's papers is a list of men who owed him, {sum} at the top, and some now sit at the Table. Collecting pays hugely and makes them close ranks. Burning the list [[costs the money|costs the cash|loses the money]] and wins gratitude.",
    left: {
      label: "Start collecting.",
      meters: { cash: "+l", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "You start collecting, quietly, man by man. The money is enormous. The men on the list start meeting, quietly, about you."
    },
    right: {
      label: "Burn the list.",
      meters: { cash: "-s", respect: "+s" },
      result: "You burn the list in front of two of the men on it. They never forget the gesture, and treat you with a new kind of care."
    }
  }
]);
