// The recurring characters (DESIGN.md 24.5). Bond runs from -3 to +3. An origin can
// change any bond, status, or one-line role at the start of a career (origins.js).
// The memories ending in _last_one carry into the next career (pack.js succession).
Game.pack("velden").cast([
  {
    id: "haldane",
    name: "Sir Edmund Haldane",
    short: "Haldane",
    line: "The Chief, in the capital",
    pronoun: "he",
    portrait: "cast.haldane",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "the last one who put something in writing" },
      for_the_last_one: { favor: "the last one who never needed to be told twice" }
    }
  },
  {
    id: "vos",
    name: "Anna Vos",
    short: "Vos",
    line: "Head of Station in Velden",
    pronoun: "she",
    portrait: "cast.vos",
    bond: 1,
    memories: {
      went_over_her:    { grudge: "the cable you sent over her head" },
      covered_for_her:  { favor: "the file you lost for her" },
      the_last_one:     { grudge: "the last one she took on, and regretted" },
      for_the_last_one: { favor: "the last one who made her look clever" }
    }
  },
  {
    id: "ashgrove",
    name: "Rupert Ashgrove",
    short: "Ashgrove",
    line: "Head of counterintelligence",
    pronoun: "he",
    portrait: "cast.ashgrove",
    bond: 0,
    memories: {
      watched_him:      { grudge: "the night you had him followed" },
      vouched_for_him:  { favor: "the time you vouched for him" },
      the_last_one:     { grudge: "the last one who looked at him too long" },
      for_the_last_one: { favor: "the last one who stood up for him" }
    }
  },
  {
    id: "reinholt",
    name: "Colonel Teodor Reinholt",
    short: "Reinholt",
    line: "Your opposite number in the Directorate",
    pronoun: "he",
    portrait: "cast.reinholt",
    bond: 0,
    memories: {
      burned_his_man:   { grudge: "the man of his you burned" },
      gave_his_man_back:{ favor: "the man of his you sent home" },
      the_last_one:     { grudge: "the last one who beat him" },
      for_the_last_one: { favor: "the last one who played fair" }
    }
  },
  {
    id: "miriam",
    name: "Miriam Falk",
    short: "Miriam",
    line: "A translator in the East who wants to come over",
    pronoun: "she",
    portrait: "cast.miriam",
    bond: 0,
    status: "absent",
    memories: {
      left_her:   { grudge: "the night you did not come" },
      came_for_her: { favor: "the night you came for her" }
    }
  },
  {
    id: "frieda",
    name: "Frieda Lenz",
    short: "Frieda",
    line: "Owns the café that faces the wall",
    pronoun: "she",
    portrait: "cast.frieda",
    bond: 0,
    memories: {
      the_tab:       { grudge: "the tab you never settled" },
      kept_her_out:  { favor: "the trouble you kept off her doorstep" },
      the_last_one:  { grudge: "the last one who brought trouble to her tables" },
      for_the_last_one: { favor: "the last one who always paid" }
    }
  },
  {
    id: "kovac",
    name: "Inspector Pavel Kovac",
    short: "Kovac",
    line: "Velden police, who arrests both sides the same way",
    pronoun: "he",
    portrait: "cast.kovac",
    bond: 0,
    memories: {
      made_him_look_away: { grudge: "the body he was told to forget" },
      gave_him_one:       { favor: "the arrest you handed him" }
    }
  },
  {
    id: "lotte",
    name: "Lotte Brenner",
    short: "Lotte",
    line: "A reporter who is sure there is a mole",
    pronoun: "she",
    portrait: "cast.lotte",
    bond: 0,
    memories: {
      lied_to_her: { grudge: "the story you told her that was not true" },
      gave_her_one: { favor: "the true story you gave her" }
    }
  },
  {
    id: "home",
    name: "Clare",
    short: "Clare",
    line: "The one waiting at home, who knows not to ask",
    pronoun: "she",
    portrait: "cast.home",
    bond: 1
  },
  {
    id: "committee",
    name: "the Committee",
    short: "the Committee",
    line: "The ministers who fund the Service",
    portrait: "cast.committee",
    bond: 0
  }
]);
