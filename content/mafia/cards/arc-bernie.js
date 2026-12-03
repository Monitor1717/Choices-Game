// Bernie's arc, "Home" (DESIGN.md 11.3). What to tell the mother, the house, the
// cash in the ceiling, and the day Okoro rings the doorbell. Then partner, gone, or
// witness (Spousal Privilege). Bernie's pronouns come from data, so the text uses
// {bernie.he}, {bernie.him}, and {bernie.his}. Memories are in cast.js. Flags:
// arc_bernie_mother, arc_bernie_house, arc_bernie_ceiling, okoro_at_the_house,
// arc_bernie_done.
Game.pack("mafia").cards([

  {
    id: "bernie_my_mother",
    title: "What Do I Tell My Mother",
    arc: "bernie",
    tags: ["home"],
    when: { turn: { min: 4 }, cast: { bernie: { status: "active" } }, flags: { lacks: ["arc_bernie_mother"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie}'s mother is coming for [[Sunday dinner|Easter|her birthday dinner]], and she [[has started asking|keeps asking|is asking]] questions. {bernie} asks, while [[drying a glass|folding a napkin|wiping a plate]], what to tell her you do. A lie means keeping it up [[every Sunday|for years|every visit]]. The truth makes {bernie} [[part of it|an accomplice|a part of it]].",
    left: {
      label: "Lie. Say you're in linens.",
      meters: { loyalty: "+s" },
      set: ["arc_bernie_mother"],
      cast: { bernie: { bond: -1, remember: "lied_about_job" } },
      result: "{bernie} tells her linens. Her mother asks you about thread counts all through dinner, and you know more than you would like."
    },
    right: {
      label: "Tell {bernie.him} the truth.",
      meters: { heat: "+s", loyalty: "-s" },
      set: ["arc_bernie_mother"],
      cast: { bernie: { bond: 1, remember: "told_truth" } },
      result: "You tell {bernie.him} the truth, most of it. {bernie} puts the glass down. “Okay,” {bernie.he} says. “I'll tell her linens.”"
    }
  },
  {
    id: "bernie_the_house",
    title: "The House on Linden Street",
    arc: "bernie",
    tags: ["home", "money"],
    when: { flags: { has: ["arc_bernie_mother"], lacks: ["arc_bernie_house"] }, since: { arc_bernie_mother: { min: 3 } },
            cast: { bernie: { status: "active" } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    slots: { day: { pool: "day" } },
    text: "{bernie} found a house on Linden Street with [[a yard|a garden|a porch]] and a [[dining room|dining room and a pantry|dining room, finally|dining table]]. The owners [[want an answer|need an answer|want to hear]] by {day}. Paying cash puts money no bank could explain on a lawyer's desk. Saying no means {bernie} drives past it for years.",
    left: {
      label: "Buy the house.",
      meters: { cash: "-l", heat: "+s" },
      set: ["arc_bernie_house"],
      cast: { bernie: { bond: 1, remember: "bought_house" } },
      result: "You pay cash, in a paper bag, to a lawyer who doesn't count it in front of you. {bernie} cries in the empty dining room."
    },
    right: {
      label: "Say no to the house.",
      meters: { cash: "+s", respect: "-s" },
      set: ["arc_bernie_house"],
      cast: { bernie: { bond: -1, remember: "said_no_house" } },
      result: "Somebody else buys the house on Linden Street. {bernie} drives past it sometimes, on the way to nowhere in particular."
    }
  },
  {
    id: "bernie_the_ceiling",
    title: "The Ceiling",
    arc: "bernie",
    tags: ["home", "money"],
    when: { flags: { has: ["arc_bernie_house"], lacks: ["arc_bernie_ceiling"] }, since: { arc_bernie_house: { min: 3 } },
            cast: { bernie: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "Looking at a water stain on the ceiling, {bernie} found [[forty|thirty-five|forty-two]] thousand dollars in a [[cereal box|shoebox|coffee can]] between the joists. It's on the kitchen table now. The truth makes {bernie} a witness. A lie makes {bernie} wonder what else is up there.",
    left: {
      label: "Tell {bernie.him} everything.",
      meters: { heat: "+s", loyalty: "-s" },
      set: ["arc_bernie_ceiling"],
      cast: { bernie: { bond: 1, remember: "brought_in" } },
      result: "You tell {bernie.him} where it comes from and where it goes. {bernie} moves it to the freezer, behind the peas, which is smarter."
    },
    right: {
      label: "Say it belongs to {crumbs}.",
      meters: { respect: "-s" },
      set: ["arc_bernie_ceiling"],
      cast: { bernie: { bond: -1, remember: "the_ceiling_lie" } },
      result: "{bernie} says okay, in the voice {bernie.he} uses for okay when it isn't. The box goes back in the ceiling. The stain spreads."
    }
  },
  {
    id: "bernie_the_visitor",
    title: "A Nice Woman",
    arc: "bernie",
    tags: ["law", "home"],
    when: { flags: { has: ["arc_bernie_ceiling"], lacks: ["okoro_at_the_house"] }, since: { arc_bernie_ceiling: { min: 3 } },
            cast: { bernie: { status: "active" }, okoro: { status: "active" } } },
    weight: 75,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "While you were [[out|at the club|out on Tuesday]], a woman from the government came by the house. {okoro}. She was very nice. She knew where the freezer was, and she left a card. Burning it tells {bernie} not to ask. Listening means hearing everything she asked.",
    left: {
      label: "Tell {bernie.him} to burn the card.",
      meters: { heat: "+s" },
      set: ["okoro_at_the_house"],
      cast: { bernie: { bond: -1 } },
      result: "{bernie} burns the card in the sink while you watch. {bernie.he|cap} doesn't tell you {bernie.he} had already copied down the number."
    },
    right: {
      label: "Sit down and listen.",
      meters: { loyalty: "-s", heat: "-s" },
      set: ["okoro_at_the_house"],
      cast: { bernie: { bond: 1 } },
      result: "You sit, and {bernie} tells you everything she asked, in order. {bernie.he|cap} remembered all of it. {bernie.he|cap} is on your side, for now."
    }
  },

  // ---- Partner, gone, or witness ----
  {
    id: "bernie_privilege",
    title: "A Lawyer of Bernie's Own",
    tags: ["law", "home"],
    when: { flags: { has: ["okoro_at_the_house"], lacks: ["arc_bernie_done"] }, since: { okoro_at_the_house: { min: 2 } },
            cast: { bernie: { status: "active", bond: { max: -1 } } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie} has a lawyer now, a woman downtown who doesn't take your calls. Spousal privilege, she explains, belongs to the spouse who would testify. Making it right [[costs money|costs you money|costs cash]] and face. Trusting {bernie.him} risks heat.",
    left: {
      label: "Make it right with {bernie.him}.",
      meters: { cash: "-m", respect: "-s" },
      set: ["arc_bernie_done"],
      cast: { bernie: { bond: 2 } },
      result: "You make it right with a lot of money and more apologizing than you've done in your life. {bernie} fires the lawyer. Probably."
    },
    right: {
      label: "Trust {bernie} to stay quiet.",
      meters: { heat: "+m" },
      end: "spousal_privilege",
      result: "You tell everyone {bernie} would never. You're right for almost a year."
    }
  },
  {
    id: "bernie_leaves",
    title: "A Quiet House",
    tags: ["home"],
    when: { flags: { has: ["arc_bernie_ceiling"], lacks: ["okoro_at_the_house", "arc_bernie_done"] },
            since: { arc_bernie_ceiling: { min: 3 } }, cast: { bernie: { status: "active", bond: { max: -2 } } } },
    weight: 38,
    maxPerRun: 1,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie}'s suitcase is by the door, and {bernie.his} mother's car is idling outside. {bernie.he|cap} isn't angry, just done waiting. Begging {bernie.him} to stay costs your pride in front of {bernie.his} mother. Letting go costs the lawyers and the house.",
    left: {
      label: "Ask {bernie.him} to stay.",
      meters: { respect: "-m", loyalty: "-s" },
      cast: { bernie: { bond: 2 } },
      set: ["arc_bernie_done"],
      result: "You ask {bernie.him} to stay, in the doorway, in front of {bernie.his} mother. {bernie} stays. {bernie.his|cap} mother never forgives either of you."
    },
    right: {
      label: "Let {bernie.him} go.",
      meters: { cash: "-xl", loyalty: "+s" },
      set: ["arc_bernie_done"],
      cast: { bernie: { status: "gone" } },
      result: "The lawyers are civil and expensive. The house is very quiet after that. You keep setting two plates by accident."
    }
  },
  {
    id: "bernie_the_coffee_can",
    title: "The Coffee Can",
    tags: ["home", "money"],
    when: { cast: { bernie: { status: "active", bond: { min: 2 }, remembers: "brought_in" } } },
    weight: 14,
    cooldown: 16,
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie} keeps the books at home, in a coffee can and a notebook, and {bernie.his} numbers are better than the family accountant's. Letting {bernie.him} run them stops the leaks and ties {bernie.him} to the money. Keeping {bernie.him} out keeps the leaks.",
    left: {
      label: "Let {bernie.him} run the books.",
      meters: { cash: "+m", heat: "+s" },
      result: "{bernie} runs the books. Money stops disappearing. Some of it, you're fairly sure, now disappears in a more organized way."
    },
    right: {
      label: "Keep {bernie.him} out of it.",
      meters: { cash: "-s", heat: "-s" },
      cast: { bernie: { bond: -1 } },
      result: "You take the notebook back. {bernie} lets you, and goes back to crossword puzzles, which {bernie.he} also finishes in pen."
    }
  }
]);
