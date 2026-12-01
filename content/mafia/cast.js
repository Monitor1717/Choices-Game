// The recurring characters. Bond runs from -3 to +3. An origin can change any bond,
// status, or one-line role at the start of a career (origins.js).
// Memories arrive in Milestone 2 with the character arcs.
Game.pack("mafia").cast([
  // The eight
  {
    id: "crumbs",
    name: "Cosimo “Crumbs” Passarelli",
    short: "Crumbs",
    line: "Your capo",
    pronoun: "he",
    portrait: "cast.crumbs",
    bond: 0,
    memories: {
      went_over_head:    { grudge: "the time you went to the Deacon" },
      kept_clean:        { grudge: "the witness you would not touch" },
      took_his_chair:    { grudge: "the Monday you sat in his chair" },
      swallowed_short:   { favor: "the short count you swallowed" },
      leaned_on_witness: { favor: "the laundromat witness" },
      named_by_him:      { favor: "the morning he said your name" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "what the last kid on his crew cost him" },
      for_the_last_one: { favor: "the last kid he brought up right" }
    }
  },
  {
    id: "renzo",
    name: "Renzo Scavone",
    short: "Renzo",
    line: "Your oldest friend",
    pronoun: "he",
    portrait: "cast.renzo",
    bond: 1,
    memories: {
      shorted_cut:     { grudge: "the truck thing" },
      took_credit:     { grudge: "the Tannery Row credit" },
      took_his_button: { grudge: "the year you took his button" },
      gave_him_up:     { grudge: "what you told the Deacon" },
      blamed_for_luck: { grudge: "what you told Crumbs about him" },
      shared_credit:   { favor: "the time you split the credit" },
      stepped_aside:   { favor: "the year you stepped aside for him" },
      kept_his_secret: { favor: "what you never told the Deacon" },
      took_your_beating: { favor: "the night on Ferry Street" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the business with the last one" },
      for_the_last_one: { favor: "the last friend he had in the life" }
    }
  },
  {
    id: "deacon",
    name: "Aurelio “the Deacon” Vescari",
    short: "the Deacon",
    line: "The boss",
    pronoun: "he",
    portrait: "cast.deacon",
    bond: 0,
    memories: {
      defied:        { grudge: "the Wednesday game" },
      counted_early: { grudge: "the votes you counted at Saint Brendan's" },
      took_his_chair: { grudge: "the night they asked for his coat" },
      obeyed:        { favor: "the card game you closed for him" },
      sat_with_him:  { favor: "the nights at Saint Brendan's" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the last one who forgot whose city it is" },
      for_the_last_one: { favor: "the last one who sat with him on Sundays" }
    }
  },
  {
    id: "okoro",
    name: "Special Agent Nadine Okoro",
    short: "Okoro",
    line: "FBI, organized crime",
    pronoun: "she",
    portrait: "cast.okoro",
    bond: 0,
    memories: {
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the last one who wasted her time" },
      for_the_last_one: { favor: "the last one who kept a deal with her" }
    }
  },
  {
    // Card text never uses a pronoun for Bernie, so this value can change freely.
    id: "bernie",
    name: "Bernie",
    short: "Bernie",
    line: "The one waiting at home",
    pronoun: "she",
    portrait: "cast.bernie",
    bond: 0,
    memories: {
      lied_about_job:  { grudge: "the linens story" },
      said_no_house:   { grudge: "the house on Linden Street" },
      the_ceiling_lie: { grudge: "the cereal box in the ceiling" },
      told_truth:      { favor: "the night you told the truth" },
      bought_house:    { favor: "the dining room on Linden Street" },
      brought_in:      { favor: "the coffee can" },
      took_the_can:    { grudge: "the empty coffee can" }
    }
  },
  {
    id: "decimal",
    name: "Desmond “Decimal” Hale",
    short: "Decimal",
    line: "Runs the crew's sports book",
    pronoun: "he",
    portrait: "cast.decimal",
    bond: 0,
    memories: {
      shorted_points: { grudge: "the four points" },
      got_points:     { favor: "the four points" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the last partner who shorted him" },
      for_the_last_one: { favor: "the last partner who paid him right" }
    }
  },
  {
    id: "dunleavy",
    name: "Agnes Dunleavy",
    short: "Mrs. Dunleavy",
    line: "Runs the dock union",
    pronoun: "she",
    portrait: "cast.dunleavy",
    bond: 0,
    memories: {
      refused_tax:      { grudge: "the public pier" },
      said_not_tonight: { grudge: "the christening" },
      paid_tax:         { favor: "the widows and orphans fund" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the last one who crossed the Local" },
      for_the_last_one: { favor: "the last one who stood with the Local" }
    }
  },
  {
    id: "prokop",
    name: "Detective Walt Prokop",
    short: "Prokop",
    line: "Sells quiet by the month",
    pronoun: "he",
    portrait: "cast.prokop",
    bond: 0,
    memories: {
      split_lip:    { grudge: "his lip" },
      no_raise:     { grudge: "the raise you would not pay" },
      let_him_fall: { grudge: "the night you hung up on him" },
      // Carried from the last career (DESIGN.md 14.9)
      the_last_one:     { grudge: "the last one who let him hang" },
      for_the_last_one: { favor: "the last one who paid him on time" }
    }
  },

  // Minor figures. They recur without arcs.
  {
    id: "lindqvist",
    name: "Howard Lindqvist",
    short: "Lindqvist",
    line: "A lawyer who bills by the hour",
    pronoun: "he",
    portrait: "cast.lindqvist",
    bond: 0
  },
  {
    // The region's bosses, speaking as a group. No pronoun: role text never uses one.
    id: "table",
    name: "the Table",
    short: "the Table",
    line: "The bosses of the region",
    portrait: "cast.table",
    bond: 0
  },
  {
    id: "tramontana",
    name: "Augusto “Handshakes” Tramontana",
    short: "Handshakes",
    line: "Captain of the crew across the bridge",
    pronoun: "he",
    portrait: "cast.tramontana",
    bond: 0
  },
  {
    id: "mazzeo",
    name: "Ermanno “Cufflinks” Mazzeo",
    short: "Cufflinks",
    line: "A made man with time on his hands",
    pronoun: "he",
    portrait: "cast.mazzeo",
    bond: 0
  },

  // Origin characters. Absent from every life except their own.
  {
    id: "rosalba",
    name: "Rosalba",
    short: "Rosalba",
    line: "Your mother, the Deacon's sister",
    pronoun: "she",
    portrait: "cast.rosalba",
    bond: 2,
    status: "absent"
  },
  {
    id: "marsh",
    name: "Glenda Marsh",
    short: "Marsh",
    line: "Your parole officer",
    pronoun: "she",
    portrait: "cast.marsh",
    bond: 0,
    status: "absent"
  },
  {
    id: "archie",
    name: "Archie Vassallo",
    short: "Archie",
    line: "Your bookie, and your first boss",
    pronoun: "he",
    portrait: "cast.archie",
    bond: 0,
    status: "absent"
  },
  {
    id: "nico",
    name: "Nico Bellanca",
    short: "Nico",
    line: "Vic's number two",
    pronoun: "he",
    portrait: "cast.nico",
    bond: 0,
    status: "absent"
  }
]);
