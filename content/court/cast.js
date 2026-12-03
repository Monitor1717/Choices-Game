// The recurring characters (DESIGN.md 25.5). Bond runs from -3 to +3. An origin can
// change any bond, status, or one-line role at the start of a career (origins.js).
// The memories ending in _last_one carry into the next career (pack.js succession).
Game.pack("court").cast([
  {
    id: "queen",
    name: "Queen Maren",
    short: "the Queen",
    line: "The sovereign, sharp and tired",
    pronoun: "she",
    portrait: "cast.queen",
    bond: 0,
    memories: {
      crossed_her:      { grudge: "the day you told her no in front of the court" },
      saved_her_face:   { favor: "the day you took the blame that was hers" },
      the_last_one:     { grudge: "the last favorite who forgot whose favor it was" },
      for_the_last_one: { favor: "the last one who made her laugh in a bad year" }
    }
  },
  {
    id: "vell",
    name: "Lord Ambrose Vell",
    short: "Vell",
    line: "The Lord Chancellor, who has outlasted everyone",
    pronoun: "he",
    portrait: "cast.vell",
    bond: 0,
    memories: {
      went_over_him:    { grudge: "the letter you took straight to the Queen" },
      kept_his_secret:  { favor: "the secret of his you never used" },
      the_last_one:     { grudge: "the last one who wanted his seals" },
      for_the_last_one: { favor: "the last one who waited their turn" }
    }
  },
  {
    id: "corrow",
    name: "Lady Sabine Corrow",
    short: "Lady Sabine",
    line: "The Queen's confidante, who keeps the letters",
    pronoun: "she",
    portrait: "cast.corrow",
    bond: 1,
    memories: {
      read_her_letters: { grudge: "the letter of hers you opened" },
      burned_one:       { favor: "the letter you burned for her" },
      the_last_one:     { grudge: "the last one she trusted with a letter" },
      for_the_last_one: { favor: "the last one who could keep a secret" }
    }
  },
  {
    id: "ansel",
    name: "Prince Ansel",
    short: "Prince Ansel",
    line: "The heir, impatient for a crown that isn't his yet",
    pronoun: "he",
    portrait: "cast.ansel",
    bond: 0,
    memories: {
      told_his_mother:  { grudge: "the thing you told his mother" },
      paid_his_debts:   { favor: "the debts of his you quietly paid" },
      the_last_one:     { grudge: "the last one who treated him like a boy" },
      for_the_last_one: { favor: "the last one who called him Highness when nobody else did" }
    }
  },
  {
    id: "hale",
    name: "Bishop Aldous Crane",
    short: "Bishop Crane",
    line: "Blesses whoever is winning",
    pronoun: "he",
    portrait: "cast.hale",
    bond: 0,
    memories: {
      embarrassed_him:  { grudge: "the sermon you made him take back" },
      found_his_vote:   { favor: "the vote you found for his bill" }
    }
  },
  {
    id: "fenn",
    name: "Master Tobias Fenn",
    short: "Fenn",
    line: "The Crown's moneylender, who smiles at everyone the same",
    pronoun: "he",
    portrait: "cast.fenn",
    bond: 0,
    memories: {
      the_late_payment: { grudge: "the payment you were late with" },
      the_good_tip:     { favor: "the tip that made him a fortune" },
      the_last_one:     { grudge: "the last one who died owing him" },
      for_the_last_one: { favor: "the last one who paid on the day" }
    }
  },
  {
    id: "varga",
    name: "Captain Ilse Varga",
    short: "Captain Varga",
    line: "Of the Queen's Guard, loyal to the Queen and nobody else",
    pronoun: "she",
    portrait: "cast.varga",
    bond: 0,
    memories: {
      made_her_look_away: { grudge: "the door she was told to leave unwatched" },
      stood_with_her:     { favor: "the night you stood the watch with her" }
    }
  },
  {
    id: "ambassador",
    name: "the Ambassador of Morrow",
    short: "the Ambassador",
    line: "Gracious, generous, and always writing home",
    pronoun: "he",
    portrait: "cast.ambassador",
    bond: 0,
    memories: {
      refused_his_gift: { grudge: "the gift you sent back" },
      took_his_gift:    { favor: "the gift you kept, and he remembers" }
    }
  },
  {
    id: "pell",
    name: "Pell",
    short: "Pell",
    line: "The court fool, who hears everything",
    pronoun: "he",
    portrait: "cast.pell",
    bond: 0,
    memories: {
      the_joke:         { grudge: "the joke you made at his expense" },
      a_warm_coat:      { favor: "the coat you gave him in the cold winter" },
      the_last_one:     { grudge: "the last one who kicked the fool" },
      for_the_last_one: { favor: "the last one who laughed at the right places" }
    }
  },
  {
    id: "home",
    name: "Annis",
    short: "Annis",
    line: "The one at home, who reads your letters for what isn't in them",
    pronoun: "she",
    portrait: "cast.home",
    bond: 1
  },
  {
    id: "assembly",
    name: "the Assembly",
    short: "the Assembly",
    line: "The lords who vote the Crown its taxes",
    portrait: "cast.assembly",
    bond: 0
  }
]);
