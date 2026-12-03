// Origins: the career a run starts in (DESIGN.md 19 and 25.4). One entry each.
// To add an origin: add an entry here, two intro cards, two endings, its own cards,
// and an art key for the reveal screen.
Game.pack("court").origins([
  {
    id: "page",
    title: "The Page",
    blurb: "You are sixteen, with one good coat, and your family sent you to the Lantern Court because it could no longer afford to keep you. You carry letters, hold doors, and listen at them. Lady Sabine has asked for you by name.",
    weight: 10,
    art: "origin.page",
    player: { age: 16, pronoun: "any" },
    start: {
      rank: "attendant",
      meters: { grace: 45, purse: 45, allies: 45, repute: 48 },
      cast: {
        corrow:   { bond: 1, line: "Took you on as her page" },
        vell:     { bond: 0, line: "Has never once looked at you" },
        pell:     { bond: 1, line: "Shares his bread with the pages" },
        home:     { status: "active", line: "Your sister, who writes every week and asks for money" }
      }
    },
    intro: ["intro_page_1", "intro_page_2"],
    ends: { purse: { min: "sent_home" } },
    endings: ["sent_home", "the_back_stairs"]
  },
  {
    id: "second_son",
    title: "The Second Son",
    blurb: "Your elder brother will have the house, the land, and the title, so your father bought you a court coat and a letter of introduction. You are twenty-four. The court is where spare sons go to be useful, or to be forgotten.",
    weight: 10,
    art: "origin.second_son",
    player: { age: 24, pronoun: "he" },
    start: {
      rank: "courtier",
      meters: { grace: 50, purse: 50, allies: 50, repute: 48 },
      cast: {
        ansel:    { bond: 1, line: "Hunts with you, and calls you the spare" },
        fenn:     { bond: 0, line: "Lent your father the money for your coat" },
        home:     { status: "active", line: "Your sister, who writes what your brother won't" }
      }
    },
    intro: ["intro_second_son_1", "intro_second_son_2"],
    ends: { allies: { min: "the_spare" } },
    endings: ["the_spare", "the_heir_after_all"]
  },
  {
    id: "physician",
    title: "The Physician",
    blurb: "You are thirty-eight, physician to the Household, and you know what everyone at court is dying of, slowly or otherwise. You bleed lords, dose ladies, and keep your mouth shut. The Queen has started asking for you by name.",
    weight: 10,
    art: "origin.physician",
    player: { age: 38, pronoun: "any" },
    start: {
      rank: "courtier",
      meters: { grace: 50, purse: 56, allies: 45, repute: 48 },
      cast: {
        queen:    { bond: 1, line: "Trusts your hands, and only your hands" },
        hale:     { bond: -1, line: "Thinks your trade is half witchcraft" },
        varga:    { bond: 1, line: "You set her arm after the riot" },
        home:     { status: "active", line: "Your spouse, who asks who died today" }
      }
    },
    intro: ["intro_physician_1", "intro_physician_2"],
    ends: { repute: { min: "the_quack" } },
    endings: ["the_quack", "the_wrong_dose"]
  },
  {
    id: "merchants_daughter",
    title: "The Merchant's Daughter",
    blurb: "Your father made a fortune in wool, and paid a fortune more to place you in the Queen's household. You are twenty-two and better at sums than any lady at court. He expects a return on his money, and writes every week to ask about it.",
    weight: 10,
    art: "origin.merchants_daughter",
    player: { age: 22, pronoun: "she" },
    start: {
      rank: "attendant",
      meters: { grace: 45, purse: 60, allies: 40, repute: 45 },
      cast: {
        corrow:   { bond: 0, line: "Took your father's money, and you with it" },
        fenn:     { bond: 1, line: "Does business with your father" },
        home:     { status: "active", line: "Your mother, who wants to hear about the dresses" }
      }
    },
    intro: ["intro_merchants_daughter_1", "intro_merchants_daughter_2"],
    ends: { grace: { min: "the_counting_house" } },
    endings: ["the_counting_house", "the_ledger"]
  },
  {
    id: "envoy",
    title: "The Envoy",
    blurb: "You were Morrow's ambassador to the Lantern Court for nine years. When Morrow recalled you, you stayed. You are forty-one, Steward of the Queen's Household, and watched by both kingdoms at once, which is at least attention.",
    weight: 10,
    art: "origin.envoy",
    player: { age: 41, pronoun: "any" },
    unlock: { when: { rank: { min: "privy_councillor" } }, hint: "Somebody sat on the council. Somebody from Morrow wanted that seat." },
    start: {
      rank: "steward",
      meters: { grace: 48, purse: 56, allies: 50, repute: 46 },
      cast: {
        queen:      { bond: 1, line: "Kept you when Morrow called you home" },
        ambassador: { bond: -1, line: "Your successor, who lives in your old house" },
        varga:      { bond: -1, line: "Keeps a folder with your name on the spine" },
        home:       { status: "active", line: "Your mother in Morrow, whose letters arrive opened" }
      }
    },
    intro: ["intro_envoy_1", "intro_envoy_2"],
    ends: { grace: { min: "the_recall" } },
    endings: ["the_recall", "two_masters"]
  },
  {
    id: "ward",
    title: "The Ward",
    blurb: "Your parents fell from favor when you were a baby, and the Crown raised you in a corner of the palace. You are eighteen today. Everyone at court knows what your father did, except you.",
    weight: 10,
    art: "origin.ward",
    player: { age: 18, pronoun: "any" },
    unlock: { when: { ending: ["banished"], rank: { min: "steward" } }, hint: "Somebody high in the Household was sent to the country. Their children stayed." },
    start: {
      rank: "attendant",
      meters: { grace: 48, purse: 50, allies: 42, repute: 46 },
      cast: {
        queen:    { bond: 1, line: "Paid for your keep, and never says why" },
        vell:     { bond: -1, line: "Signed your father's warrant" },
        corrow:   { bond: 0, line: "Knew your mother, and changes the subject" },
        home:     { status: "active", line: "Annis, your old nurse, who knows the story" }
      }
    },
    intro: ["intro_ward_1", "intro_ward_2"],
    ends: { repute: { max: "your_fathers_friends" } },
    endings: ["your_fathers_friends", "the_old_warrant"]
  }
]);
