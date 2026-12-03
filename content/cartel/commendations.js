// Commendations (DESIGN.md 14.26): recognition only, checked once when a career ends.
// A few for the first hour, most for a good career, three hard ones; one per origin,
// one per arc, the natural end, and the daily careers.
Game.pack("cartel").commendations([
  // ---- The first hour ----
  {
    id: "your_own_radio",
    title: "Your Own Radio",
    text: "Lieutenant. Other people sit on the rooftops now and call you.",
    hint: "Climb off the rooftop and keep climbing.",
    when: { rank: { min: "lieutenant" } }
  },
  {
    id: "nothing_to_declare",
    title: "Nothing to Declare",
    text: "Whitcomb slid her card across the table, and you tore it up in front of her.",
    hint: "An American will offer you a card. Know what to do with it.",
    when: { flags: ["arc_whit_cold"] }
  },

  // ---- One for each origin ----
  {
    id: "the_view_from_the_plaza",
    title: "The View From the Plaza",
    text: "The Lookout runs a plaza. The kid on the roof radios you now.",
    hint: "Bring the Lookout down off the roof, to a plaza of your own.",
    when: { origin: "lookout", rank: { min: "plaza_boss" } }
  },
  {
    id: "a_long_season",
    title: "A Long Season",
    text: "Twenty years since the Fisherman's boat first carried more than fish, and it still floats.",
    hint: "Keep the Fisherman's boat afloat a long time.",
    when: { origin: "fisherman", seasons: { min: 80 } }
  },
  {
    id: "out_of_the_lab",
    title: "Out of the Lab",
    text: "The Chemist runs a plaza. The precision is somebody else's job now.",
    hint: "Take the Chemist from the counter to the plaza.",
    when: { origin: "chemist", rank: { min: "plaza_boss" } }
  },
  {
    id: "badge_in_a_drawer",
    title: "Badge in a Drawer",
    text: "The Cop runs a plaza. The old station sends a fruit basket every Christmas.",
    hint: "Take the Cop all the way over to the other side.",
    when: { origin: "cop", rank: { min: "plaza_boss" } }
  },
  {
    id: "grounded",
    title: "Grounded",
    text: "The Pilot runs a plaza, and hasn't flown north in years. Other people know the strips now.",
    hint: "Land the Pilot somewhere permanent, and high.",
    when: { origin: "pilot", rank: { min: "plaza_boss" } }
  },
  {
    id: "her_fathers_ranch",
    title: "Her Father's Ranch",
    text: "The Daughter became the Patrón. Everyone at the ranch stopped counting.",
    hint: "Everyone at the ranch is waiting to see what the Daughter does.",
    when: { origin: "daughter", rank: { min: "patron" } }
  },

  // ---- One for each arc ----
  {
    id: "the_source_is_safe",
    title: "The Source Is Safe",
    text: "You warned Rosa Velarde in time, and she got somewhere safe.",
    hint: "A radio reporter is asking questions. Somebody will want her quiet.",
    when: { flags: ["rosa_protected"] }
  },
  {
    id: "truce",
    title: "Truce",
    text: "You and the Tailor gave each other your word, and the coast road went quiet.",
    hint: "The Tailor would rather sell than fight. Find a way.",
    when: { flags: ["tailor_truce"] }
  },

  // ---- The natural end ----
  {
    id: "the_long_afternoon",
    title: "The Long Afternoon",
    text: "You died of old age, in a hammock, in the shade. Nobody on this coast does that.",
    hint: "Grow old. It's rarer than it sounds.",
    when: { natural: true }
  },

  // ---- Hard ----
  {
    id: "patron",
    title: "Patrón",
    text: "The whole coast answers to you. Even the Company calls first.",
    hint: "There is one ranch above all the others.",
    when: { rank: { min: "patron" } }
  },
  {
    id: "forty_years_on_the_coast",
    title: "Forty Years on the Coast",
    text: "Forty years in the business. Every rooftop in Puerto Garza has a kid who has heard of you.",
    hint: "Outlast everyone.",
    when: { seasons: { min: 160 } }
  },
  {
    id: "a_name_for_a_song",
    title: "A Name for a Song",
    text: "Your legacy runs so long that the bands have stopped rhyming it.",
    hint: "Leave more behind you than anyone.",
    when: { legacy: { min: 600 } }
  },

  // ---- Daily careers ----
  {
    id: "todays_load",
    title: "Today's Load",
    text: "You ran the day's career to the end. Everyone on the coast drew the same one.",
    hint: "Play a daily career to the end.",
    when: { daily: true }
  },
  {
    id: "every_morning_this_week",
    title: "Every Morning This Week",
    text: "Seven daily careers, seven days running. The helicopter has started waving.",
    hint: "Come back every day for a week.",
    when: { streak: { min: 7 } }
  }
]);
