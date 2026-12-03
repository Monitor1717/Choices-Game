// The Merchant's Daughter's own cards (DESIGN.md 25.4). New money, a father who wants a
// return, and a court that counts its debts in front of you. Your father's wool deal
// leads to The Ledger; losing the Queen's notice leads to The Counting House.
Game.pack("court").cards([

  {
    id: "md_the_wool_contract",
    title: "The Wool Contract",
    tags: ["money", "household"],
    when: { origin: "merchants_daughter", flags: { has: ["md_mentioned_father"] }, since: { md_mentioned_father: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.town",
    text: "Your father has the Crown's wool contract, and wants to bring Morrow wool in under the court's seal, duty free, and call it Ardell's. Helping him makes the family a fortune. Refusing costs you his money, and his letters.",
    left: {
      label: "Lend him the court's seal.",
      meters: { purse: "+l", repute: "-s" },
      set: ["md_seal"],
      result: "Bales arrive every month with the court's seal on them. Your allowance triples. You stop reading the bills of lading."
    },
    right: {
      label: "Refuse to use the seal.",
      meters: { repute: "+s", purse: "-m" },
      result: "Your father calls you ungrateful in a letter your mother adds a postscript to. The postscript says she's proud of you."
    }
  },
  {
    id: "md_the_customs_men",
    title: "The Customs Men",
    tags: ["money", "varga"],
    when: { origin: "merchants_daughter", flags: { has: ["md_seal"] }, since: { md_seal: { min: 4 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { officer: { person: "guard" } },
    background: "bg.river",
    text: "{officer} of the customs house has stopped a barge of your father's wool under the court's seal, and is reading the seal carefully. Giving him the true ledger saves you and ruins your father. Silence ties you to it.",
    left: {
      label: "Hand over the ledger.",
      meters: { grace: "+m", purse: "-xl" },
      cast: { home: { bond: -1 } },
      result: "Your father pays a fine that takes half the business. He doesn't write for a year. Your mother writes twice as often."
    },
    right: {
      label: "Say nothing.",
      meters: { purse: "+s", grace: "-s" },
      end: "the_ledger",
      result: "{officer.first} folds up the seal and puts it in his coat."
    }
  },
  {
    id: "md_the_poor_lady",
    title: "The Lady's Debts",
    tags: ["money", "allies"],
    when: { origin: "merchants_daughter", turn: { min: 3 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "lady",
    slots: { lady: { person: "lady" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.chamber",
    text: "{lady}, of a very old family, needs {sum} before her creditors meet, and you're the only one at court with money. Lending it buys you a friend and a debtor. Refusing costs you the friend.",
    left: {
      label: "Lend her the money.",
      meters: { allies: "+m", purse: "-m" },
      add: { style_generous: 1 },
      result: "{lady.first} repays you in introductions, which are worth more. She never repays the money, which you expected."
    },
    right: {
      label: "Say your father keeps the purse.",
      meters: { purse: "+s", allies: "-m" },
      result: "{lady.first} goes to {fenn}, who says yes with a smile. She tells everyone you're as close as your father's ledgers."
    }
  },
  {
    id: "md_the_suitor",
    title: "The Penniless Earl",
    tags: ["home", "money"],
    when: { origin: "merchants_daughter", turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "earl",
    slots: { earl: { person: "lord" }, estate: { pool: "estate" } },
    background: "bg.garden",
    text: "{earl}, Earl of {estate}, has no money and proposes to your dowry, very charmingly. Accepting makes you a countess, and your father pays for the title. Refusing costs you the title, and the court's interest.",
    left: {
      label: "Refuse the earl.",
      meters: { purse: "+s", grace: "-s", allies: "-s" },
      result: "{earl.first} marries a brewer's daughter the next spring, and is very happy, and drinks very well."
    },
    right: {
      label: "Become a countess.",
      meters: { grace: "+m", purse: "-m" },
      set: ["court_married"],
      result: "Your father pays off the earl's debts and weeps at the wedding, with joy and arithmetic. The court bows lower, and talks more."
    }
  },
  {
    id: "md_the_shop_sign",
    title: "The Shop Sign",
    tags: ["rivals", "name"],
    when: { origin: "merchants_daughter", turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.gallery",
    text: "Somebody has hung a shop sign from your father's warehouse in {town} over the door of your rooms. The gallery is delighted. Taking it down quietly costs you face. Hanging it in your parlor, proudly, costs you the ladies who meant it.",
    left: {
      label: "Take it down quietly.",
      meters: { allies: "+m", repute: "-l" },
      result: "It's gone by noon. It's back on Thursday, with a little bell added. Someone's having a lovely time."
    },
    right: {
      label: "Hang it in your parlor.",
      meters: { repute: "+l", allies: "-m" },
      add: { style_hardball: 1 },
      result: "Visitors see it and laugh, then stop laughing. {queen|cap} hears and asks to see it. She thinks it's very fine."
    }
  },
  {
    id: "md_the_fathers_visit",
    title: "Your Father Visits",
    tags: ["home", "queen"],
    when: { origin: "merchants_daughter", turn: { min: 7 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.throne",
    text: "Your father has come to court in [[a coat|a hat|a cloak]] too fine for him and wants to be presented to the Queen. Presenting him costs you the court's sniggering. Keeping him in your rooms costs you his feelings, which he pretends not to have.",
    left: {
      label: "Present him to the Queen.",
      meters: { grace: "+s", allies: "-s", repute: "-s" },
      cast: { home: { bond: 1 } },
      result: "He bows too low and talks about wool. {queen|cap} asks him six questions about sheep and seems to enjoy the answers."
    },
    right: {
      label: "Keep him in your rooms.",
      meters: { repute: "+s", allies: "-m" },
      cast: { home: { bond: -1 } },
      result: "He sees the court from your window and goes home a day early. Your mother writes that he talked about the window all week."
    }
  },
  {
    id: "md_the_accounts",
    title: "The Household Accounts",
    tags: ["household", "money"],
    when: { origin: "merchants_daughter", rank: { max: "courtier" }, turn: { min: 2 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "corrow",
    slots: { lord: { person: "lord" } },
    background: "bg.gallery",
    text: "{corrow} asks you, quietly, to check the Queen's household accounts. The errors are everywhere and all point to {lord}. Reporting them makes enemies in high places. Missing them costs you Lady Sabine.",
    left: {
      label: "Report every error.",
      meters: { grace: "+m", allies: "-m" },
      cast: { corrow: { bond: 1 } },
      result: "Three stewards lose their posts. {corrow} gives you more books to check. You're not invited to any of the stewards' suppers."
    },
    right: {
      label: "Report the small ones.",
      meters: { allies: "+m", grace: "-s" },
      result: "Two clerks are dismissed. The stewards are very kind to you after that. {corrow} looks at your report a long time."
    }
  },
  {
    id: "md_the_dancing_master",
    title: "The Dancing Master",
    tags: ["masque", "money"],
    when: { origin: "merchants_daughter", rank: { max: "courtier" } },
    weight: 30,
    maxPerRun: 1,
    speaker: "master",
    slots: { master: { person: "merchant" } },
    background: "bg.gallery",
    text: "{master}, the dancing master, says you dance like a woman counting stock, and offers lessons at an outrageous rate. Paying costs a season's allowance. Refusing costs you every ball, where ladies watch feet.",
    left: {
      label: "Pay for the lessons.",
      meters: { purse: "-m", grace: "+m" },
      result: "By midwinter you dance well enough that nobody watches your feet. They watch your necklace instead, which your father paid for."
    },
    right: {
      label: "Dance like yourself.",
      meters: { purse: "+s", repute: "-s" },
      result: "You dance the galliard like a woman counting stock. One old duke says it's the most honest dancing he's seen at court."
    }
  }
]);
