// The recurring characters (DESIGN.md 22.5). Bond runs from -3 to +3. An origin can
// change any bond, status, or one-line role at the start of a life (origins.js).
// The memories ending in _last_one carry into the next life (pack.js succession).
Game.pack("cartel").cast([
  {
    id: "evaristo",
    name: "Don Evaristo Garza",
    short: "Don Evaristo",
    line: "The Patrón",
    pronoun: "he",
    portrait: "cast.evaristo",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "what the last one cost the Company" },
      for_the_last_one: { favor: "the last one who never lied to him" }
    }
  },
  {
    id: "tavo",
    name: "Gustavo “Tavo” Leal",
    short: "Tavo",
    line: "Your first boss",
    pronoun: "he",
    portrait: "cast.tavo",
    bond: 1,
    memories: {
      short_count:      { grudge: "the count you came up short on" },
      went_over_him:    { grudge: "the day you went over his head" },
      covered_for_him:  { favor: "the night you covered for him" },
      the_last_one:     { grudge: "the last kid he vouched for" },
      for_the_last_one: { favor: "the last kid who made him look good" }
    }
  },
  {
    id: "ines",
    name: "Inés Barragán",
    short: "Inés",
    line: "The Company's accountant",
    pronoun: "she",
    portrait: "cast.ines",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "the last one's arithmetic" },
      for_the_last_one: { favor: "the last one who kept receipts" }
    }
  },
  {
    id: "ruelas",
    name: "Captain Abundio Ruelas",
    short: "Captain Ruelas",
    line: "Commands the navy base",
    pronoun: "he",
    portrait: "cast.ruelas",
    bond: 0,
    memories: {
      the_last_one:     { grudge: "the last one who haggled" },
      for_the_last_one: { favor: "the last one who paid on Tuesdays" }
    }
  },
  {
    id: "whitcomb",
    name: "Special Agent Dana Whitcomb",
    short: "Whitcomb",
    line: "The American agency",
    pronoun: "she",
    portrait: "cast.whitcomb",
    bond: 0,
    status: "absent"
  },
  {
    id: "rosa",
    name: "Rosa Velarde",
    short: "Rosa Velarde",
    line: "Reads the names of the dead on the radio",
    pronoun: "she",
    portrait: "cast.rosa",
    bond: 0
  },
  {
    id: "anselmo",
    name: "Father Anselmo",
    short: "Father Anselmo",
    line: "The parish priest",
    pronoun: "he",
    portrait: "cast.anselmo",
    bond: 0
  },
  {
    id: "peralta",
    name: "Mayor Rogelio Peralta",
    short: "Mayor Peralta",
    line: "Wants a new road and a second term",
    pronoun: "he",
    portrait: "cast.peralta",
    bond: 0
  },
  {
    id: "tailor",
    name: "Fernando “the Tailor” Ocampo",
    short: "the Tailor",
    line: "The other company's man",
    pronoun: "he",
    portrait: "cast.tailor",
    bond: -1,
    memories: {
      the_last_one:     { grudge: "what the last one did on the coast road" },
      for_the_last_one: { favor: "the truce the last one kept" }
    }
  },
  {
    id: "marisol",
    name: "Marisol",
    short: "Marisol",
    line: "The one waiting at home",
    pronoun: "she",
    portrait: "cast.marisol",
    bond: 0,
    status: "absent"
  },
  {
    id: "partners",
    name: "the Partners",
    short: "the Partners",
    line: "The families who own the routes north",
    portrait: "cast.partners",
    bond: 0
  },
  {
    id: "dunleavy",
    name: "Mrs. Dunleavy",
    short: "Mrs. Dunleavy",
    line: "Buys at the northern end, in Port Calder",
    pronoun: "she",
    portrait: "cast.dunleavy",
    bond: 0,
    status: "absent"
  }
]);
