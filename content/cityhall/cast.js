// The recurring characters (DESIGN.md 23.5). Bond runs from -3 to +3. An origin can
// change any bond, status, or one-line role at the start of a career (origins.js).
// The memories ending in _last_one carry into the next career (pack.js succession).
Game.pack("cityhall").cast([
  {
    id: "dorrance",
    name: "Mayor Francis “Frank” Dorrance",
    short: "Mayor Dorrance",
    line: "The Mayor, twenty years in the chair",
    pronoun: "he",
    portrait: "cast.dorrance",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "what the last one cost him downtown" },
      for_the_last_one: { favor: "the last one who never embarrassed him" }
    }
  },
  {
    id: "kubiak",
    name: "Walter Kubiak",
    short: "the Chairman",
    line: "Runs the Club from the room above the bakery",
    pronoun: "he",
    portrait: "cast.kubiak",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "the last one who went around the Club" },
      for_the_last_one: { favor: "the last one who delivered every time" }
    }
  },
  {
    id: "teddy",
    name: "Teddy Mulcahy",
    short: "Teddy",
    line: "Your ward boss",
    pronoun: "he",
    portrait: "cast.teddy",
    bond: 1,
    memories: {
      lost_precinct:    { grudge: "the precinct you lost him" },
      went_over_him:    { grudge: "the day you went over his head" },
      covered_for_him:  { favor: "the night you covered for him" },
      the_last_one:     { grudge: "the last kid he vouched for" },
      for_the_last_one: { favor: "the last kid who made him look good" }
    }
  },
  {
    id: "ada",
    name: "Ada Greaves",
    short: "Ada",
    line: "The city comptroller",
    pronoun: "she",
    portrait: "cast.ada",
    bond: 0,
    memories: {
      ghost_names: { grudge: "the names you added to her payroll" }
    }
  },
  {
    id: "delia",
    name: "Delia Lockridge",
    short: "Delia",
    line: "City Hall reporter for the Port Calder Ledger",
    pronoun: "she",
    portrait: "cast.delia",
    bond: 0,
    memories: {
      the_tip:     { favor: "the tip you gave her" },
      the_lie:     { grudge: "the thing you told her that was not true" }
    }
  },
  {
    id: "halvorsen",
    name: "Assistant U.S. Attorney Ruth Halvorsen",
    short: "Halvorsen",
    line: "The federal prosecutor's office",
    pronoun: "she",
    portrait: "cast.halvorsen",
    bond: 0,
    status: "absent"
  },
  {
    id: "gloria",
    name: "Councilwoman Gloria Ashby",
    short: "Gloria Ashby",
    line: "The reformers' best hope",
    pronoun: "she",
    portrait: "cast.gloria",
    bond: 0
  },
  {
    id: "benedetto",
    name: "Sal Benedetto",
    short: "Benedetto",
    line: "Wants the waterfront rezoned",
    pronoun: "he",
    portrait: "cast.benedetto",
    bond: 0,
    status: "absent"
  },
  {
    id: "kowal",
    name: "Mrs. Esther Kowal",
    short: "Mrs. Kowal",
    line: "Has never missed an election",
    pronoun: "she",
    portrait: "cast.kowal",
    bond: 0,
    memories: {
      the_promise: { grudge: "the promise you did not keep" },
      kept_it:     { favor: "the promise you kept" }
    }
  },
  {
    id: "june",
    name: "June",
    short: "June",
    line: "The one waiting at home",
    pronoun: "she",
    portrait: "cast.june",
    bond: 1
  },
  {
    id: "club",
    name: "the Club",
    short: "the Club",
    line: "The ward bosses of the Fifth Street Club",
    portrait: "cast.club",
    bond: 0
  },
  {
    id: "lindqvist",
    name: "Howard Lindqvist",
    short: "Lindqvist",
    line: "A lawyer who bills by the hour",
    pronoun: "he",
    portrait: "cast.lindqvist",
    bond: 0,
    status: "absent"
  }
]);
