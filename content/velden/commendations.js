// Commendations (DESIGN.md 14.26): recognition only, checked once when a career ends.
// A few for the first hour, most for a good career, three hard ones; one per origin,
// one per arc, the natural end, and the daily careers.
Game.pack("velden").commendations([
  // ---- The first hour ----
  {
    id: "out_of_training",
    title: "Out of Training",
    text: "Five years in the Service, which is longer than the instructors gave you.",
    hint: "Last a few years.",
    when: { seasons: { min: 20 } }
  },
  {
    id: "a_section_of_your_own",
    title: "A Section of Your Own",
    text: "A door with your name on it, and six people who have to knock.",
    hint: "Climb past the field.",
    when: { rank: { min: "head_of_section" } }
  },

  // ---- A good career ----
  {
    id: "the_top_floor",
    title: "The Top Floor",
    text: "Chief of the Service. The lift goes all the way up now, and so does the blame.",
    hint: "There is one office above all the others.",
    when: { rank: { min: "chief" } }
  },
  {
    id: "the_soldiers_station",
    title: "Change of Uniform",
    text: "The Soldier ran a station, and never once saluted in it.",
    hint: "Take the Soldier a long way from the regiment.",
    when: { origin: "soldier", rank: { min: "station_chief" } }
  },
  {
    id: "the_professors_station",
    title: "Office Hours",
    text: "The Professor ran a station, and kept office hours for the people who mattered.",
    hint: "Give the Professor a bigger room than a lecture hall.",
    when: { origin: "professor", rank: { min: "station_chief" } }
  },
  {
    id: "the_defectors_years",
    title: "Naturalized",
    text: "Twenty-five years on this side, and nobody asks where you're from any more.",
    hint: "Let the Defector stay a long time.",
    when: { origin: "defector", seasons: { min: 100 } }
  },
  {
    id: "the_correspondents_station",
    title: "Off the Record",
    text: "The Correspondent ran a station, and filed nothing about it.",
    hint: "Keep the Correspondent out of the papers and in charge.",
    when: { origin: "correspondent", rank: { min: "station_chief" } }
  },
  {
    id: "the_verdict",
    title: "The Verdict",
    text: "You saw the hunt for the mole through to its end, whoever it found.",
    hint: "Somebody in the building is theirs. Find out who.",
    when: { ending: ["the_man_who_was_right", "the_open_door", "your_own_side", "the_wrong_man"] }
  },
  {
    id: "two_tickets",
    title: "Two Tickets",
    text: "You planned a crossing for Miriam and for her brother, at twice the price.",
    hint: "When Miriam asks for a way across, think of her family.",
    when: { flags: ["cx_both"] }
  },
  {
    id: "the_duel",
    title: "Won on Points",
    text: "You beat Reinholt at his own game, and found out what winning costs.",
    hint: "Play the colonel across the river to the end, and win.",
    when: { ending: ["the_colonel", "endgame"] }
  },
  {
    id: "runner_beans",
    title: "Runner Beans",
    text: "A pension, a cottage, and a garden. You lived long enough to be followed for fun.",
    hint: "Grow old in the Service.",
    when: { natural: true }
  },

  // ---- Hard ----
  {
    id: "from_the_basement",
    title: "From the Basement",
    text: "The Clerk who filed everyone's secrets became the one they're filed for.",
    hint: "Take the Clerk out of the registry, all the way up.",
    when: { origin: "clerk", rank: { min: "chief" } }
  },
  {
    id: "nobody_knew",
    title: "Nobody Knew",
    text: "The Illegal ran the whole Service, and the other side never learned the name.",
    hint: "The Illegal starts high. Go higher.",
    when: { origin: "illegal", rank: { min: "chief" } }
  },
  {
    id: "forty_years_in",
    title: "Forty Years In",
    text: "Forty years in the Service. Everyone who trained you is a file now.",
    hint: "Outlast everyone.",
    when: { seasons: { min: 160 } }
  },

  // ---- Daily careers ----
  {
    id: "todays_file",
    title: "Today's File",
    text: "You finished the day's career. Everyone else in Velden got the same one.",
    hint: "Play a daily career to the end.",
    when: { daily: true }
  },
  {
    id: "a_week_of_cables",
    title: "A Week of Cables",
    text: "Seven daily careers on seven days running. The night desk knows your hand.",
    hint: "Come back every day for a week.",
    when: { streak: { min: 7 } }
  }
]);
