// The Second Son's own cards (DESIGN.md 25.4). An allowance, a brother who will have
// everything, and a father with plans for you. The brother's illness leads to The Heir
// After All; running out of friends leads to The Spare.
Game.pack("court").cards([

  {
    id: "son_the_thrift_letter",
    title: "A Letter About Thrift",
    tags: ["home", "money"],
    when: { origin: "second_son", flags: { has: ["son_begged"] }, since: { son_begged: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "home",
    slots: { guest: { person: "courtier" } },
    background: "bg.home",
    text: "{home} writes that your brother read your begging letter aloud at supper, to {guest}. Writing him a cold answer costs you the quarter allowance. Saying nothing costs you pride each time the story is told.",
    left: {
      label: "Send a cold answer.",
      meters: { repute: "+m", purse: "-m" },
      result: "Your answer is three lines long and perfectly polite. Your brother stops the allowance. {home} writes that he read that one aloud too."
    },
    right: {
      label: "Let it go.",
      meters: { purse: "+s", repute: "-m" },
      result: "The money keeps coming, a quarter of it. So does the story, which improves with every supper your brother gives."
    }
  },
  {
    id: "son_the_commission",
    title: "A Commission",
    tags: ["home", "honor"],
    when: { origin: "second_son", turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.home",
    text: "Your father offers to buy you a captain's commission in the regiment at {town}, as second sons are meant to have. Accepting costs you the court, for good. Refusing costs you his patience, and he controls the purse.",
    left: {
      label: "Thank him and stay at court.",
      meters: { grace: "+s", purse: "-m" },
      result: "He sells the commission to a neighbor's boy, at a profit, and writes to say he hopes you know what you're doing. You don't, entirely."
    },
    right: {
      label: "Ask for the money instead.",
      meters: { purse: "+m", grace: "-s", allies: "-s" },
      add: { style_greedy: 1 },
      result: "He sends half the price, with a note about younger sons. You spend it on a coat and a horse. The court thinks you're richer than you are."
    }
  },
  {
    id: "son_the_heiress",
    title: "The Heiress",
    tags: ["home", "money"],
    when: { origin: "second_son", turn: { min: 6 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "lady",
    slots: { lady: { person: "lady" }, estate: { pool: "estate" } },
    background: "bg.garden",
    text: "{lady}, heiress to {estate}, is [[forty|thirty-eight|forty-five]] and has decided a second son will do. Courting her costs you the court's laughter and your freedom. Declining costs you the only fortune ever offered you.",
    left: {
      label: "Court the heiress.",
      meters: { purse: "+m", repute: "-m" },
      set: ["court_married"],
      result: "You marry at {estate} in the rain. {lady.first} is sharper than anyone at court, and pays your debts on the wedding morning."
    },
    right: {
      label: "Decline as gently as you can.",
      meters: { repute: "+s", purse: "-s", allies: "-s" },
      result: "She marries a third son instead, and buys him a seat in the Assembly. He votes against you on everything, on principle."
    }
  },
  {
    id: "son_the_brothers_illness",
    title: "Your Brother's Cough",
    tags: ["home"],
    when: { origin: "second_son", turn: { min: 8 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "home",
    slots: { doc: { person: "courtier" } },
    background: "bg.home",
    text: "{home} writes that your brother has a cough that won't go, and {doc}, the doctor, looks grave. Going home costs you a season at court. Sending court physic instead costs nothing, and he'll remember what you sent.",
    left: {
      label: "Ride home to him.",
      meters: { allies: "+s", grace: "-m" },
      cast: { home: { bond: 1 } },
      result: "You sit with him for a month. He recovers, and is irritable about it, and asks when you're leaving. You go back to court thinner."
    },
    right: {
      label: "Send a basket from court.",
      meters: { grace: "+s", allies: "-s" },
      set: ["son_basket"],
      result: "You send oranges, wine, and a court physician's powders. Your sister writes that he took the powders, every one."
    }
  },
  {
    id: "son_the_letter_with_black_edges",
    title: "The Black-Edged Letter",
    tags: ["home", "money"],
    when: { origin: "second_son", flags: { has: ["son_basket"] }, since: { son_basket: { min: 4 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.estate",
    text: "A black-bordered letter: your brother is dead, and the house, the land, and the title are yours. The coroner asks about your powders. Going home to answer costs you court. Staying away costs you the benefit of the doubt.",
    left: {
      label: "Go home and face the coroner.",
      meters: { grace: "-m", repute: "+s" },
      set: ["son_heir"],
      result: "The coroner is a neighbor and very polite. He finds nothing, and writes that he found nothing, in a careful hand that will be read again."
    },
    right: {
      label: "Stay at court and write.",
      meters: { grace: "+s", repute: "-m" },
      set: ["son_heir"],
      result: "Your letter to the coroner is excellent. The village reads it in the church porch, and decides you didn't come home for the funeral."
    }
  },
  {
    id: "son_the_inquest",
    title: "The Inquest",
    tags: ["home", "varga"],
    when: { origin: "second_son", flags: { has: ["son_heir"] }, since: { son_heir: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "varga",
    background: "bg.prison",
    text: "{varga} says your brother's body has been opened, and somebody has written to the Guard naming you. The inquest sits on Thursday. Going costs you the title if they find anything. Not going settles what everyone will believe.",
    left: {
      label: "Go to the inquest.",
      meters: { grace: "-m", allies: "+s" },
      result: "The surgeon finds nothing he can name. The jury takes an hour. You walk out the heir of everything, and every eye in the hall follows you."
    },
    right: {
      label: "Stay away from it.",
      meters: { allies: "-m", purse: "+s" },
      end: "the_heir_after_all",
      result: "The jury takes ten minutes without you."
    }
  },
  {
    id: "son_the_younger_sons",
    title: "The Younger Sons",
    tags: ["allies", "rivals"],
    when: { origin: "second_son", turn: { min: 3 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "friend",
    slots: { friend: { person: "lord" } },
    background: "bg.night",
    text: "{friend} invites you to a supper of younger sons, who drink to their elder brothers' bad health. Joining costs you your name if word gets out. Refusing costs you the only friends at court who understand.",
    left: {
      label: "Join the younger sons.",
      meters: { allies: "+m", repute: "-s" },
      result: "They're the best company at court, and none of them has any money. You laugh more that winter than you have in years."
    },
    right: {
      label: "Make your excuses.",
      meters: { repute: "+s", allies: "-s" },
      result: "{friend.first} shrugs. The suppers go on without you. You hear about them every Monday, and they sound wonderful."
    }
  },
  {
    id: "son_the_family_portrait",
    title: "The Family Portrait",
    tags: ["home", "name"],
    when: { origin: "second_son", turn: { min: 10 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "home",
    background: "bg.estate",
    text: "{home} writes that your father had the family painted for the hall, and you're in it, at the edge, half behind [[a dog|a pillar|your brother's horse]]. Paying the painter to move you costs money and a quarrel. Leaving it costs you a little, every visit home.",
    left: {
      label: "Pay to be moved forward.",
      meters: { repute: "+m", purse: "-m" },
      result: "The painter moves you forward and the dog back. Your brother notices, and has himself painted a little taller in the next one."
    },
    right: {
      label: "Leave it as it is.",
      meters: { allies: "+s", repute: "-s" },
      cast: { home: { bond: 1 } },
      result: "{home} writes that the dog is very handsome. You decide this is the nicest thing anyone in your family has said about you."
    }
  }
]);
