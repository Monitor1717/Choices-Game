// Commendations (DESIGN.md 14.26): recognition only, checked once when a career ends.
// A few for the first hour, most for a good career, three hard ones; one per origin,
// one per arc, the natural end, and the daily careers.
Game.pack("cityhall").commendations([
  // ---- The first hour ----
  {
    id: "sworn_in",
    title: "Sworn In",
    text: "Alderman. Your own ward, your own desk, and a line outside it every Tuesday.",
    hint: "Win a seat on the council.",
    when: { rank: { min: "alderman" } }
  },
  {
    id: "lost_in_the_files",
    title: "Lost in the Files",
    text: "Ruth Halvorsen asked for your files, and you told her, with a straight face, that they were lost.",
    hint: "A federal prosecutor will ask for paperwork. Have none.",
    when: { flags: ["hal_cold"] }
  },

  // ---- One for each origin ----
  {
    id: "from_envelopes_to_the_gavel",
    title: "From Envelopes to the Gavel",
    text: "The Volunteer who licked the envelopes now runs the council.",
    hint: "Take the Volunteer from the phone bank to the head of the table.",
    when: { origin: "volunteer", rank: { min: "council_president" } }
  },
  {
    id: "point_of_order",
    title: "Point of Order",
    text: "The Shop Steward runs the council, and the meetings start on time now.",
    hint: "Give the Shop Steward a bigger meeting to run.",
    when: { origin: "steward", rank: { min: "council_president" } }
  },
  {
    id: "twenty_years_of_briefs",
    title: "Twenty Years of Briefs",
    text: "Twenty years in Port Calder politics, and the Lawyer never once needed one.",
    hint: "Keep the Lawyer in office, and out of court, a long time.",
    when: { origin: "lawyer", seasons: { min: 80 } }
  },
  {
    id: "off_the_beat",
    title: "Off the Beat",
    text: "Twenty years on the other side of the story. The Reporter still reads the paper first.",
    hint: "Keep the Reporter in politics a long time.",
    when: { origin: "reporter", seasons: { min: 80 } }
  },
  {
    id: "reform_from_the_chair",
    title: "Reform From the Chair",
    text: "The Reformer runs the council the Club built. Some of the reforms even passed.",
    hint: "Take the Reformer right to the head of the table.",
    when: { origin: "reformer", rank: { min: "council_president" } }
  },
  {
    id: "a_long_ministry",
    title: "A Long Ministry",
    text: "Twenty years since the Pastor left the pulpit for the council, and the congregation still votes.",
    hint: "Keep the Pastor's flock behind you for a long time.",
    when: { origin: "pastor", seasons: { min: 80 } }
  },

  // ---- One for each arc ----
  {
    id: "the_deciding_vote",
    title: "The Deciding Vote",
    text: "You voted down the waterfront deal, with Sal Benedetto in the front row.",
    hint: "The waterfront will come down to one vote. Make it yours.",
    when: { flags: ["wf_killed"] }
  },
  {
    id: "two_in_the_morning",
    title: "Two in the Morning",
    text: "You beat Gloria Ashby's slate everywhere but her own ward, and she came to your party to say so.",
    hint: "Gloria Ashby wants a reform slate. Beat it.",
    when: { flags: ["gl_won"] }
  },

  // ---- The natural end ----
  {
    id: "a_school_with_your_name",
    title: "A School With Your Name",
    text: "You retired, grew old, and they named a school after you. The children spell it wrong.",
    hint: "Last long enough to be honored for it.",
    when: { natural: true }
  },

  // ---- Hard ----
  {
    id: "hizzoner",
    title: "Hizzoner",
    text: "Mayor of Port Calder. Every ribbon in town is yours to cut.",
    hint: "There is one office at the top of the stairs.",
    when: { rank: { min: "mayor" } }
  },
  {
    id: "your_name_on_a_building",
    title: "Your Name on a Building",
    text: "Your legacy is long enough for a building. The Club argued about which one.",
    hint: "Leave a lot behind you.",
    when: { legacy: { min: 400 } }
  },
  {
    id: "forty_years_at_city_hall",
    title: "Forty Years at City Hall",
    text: "Forty years in office. The building's elevator was installed after you were.",
    hint: "Outlast everyone.",
    when: { seasons: { min: 160 } }
  },

  // ---- Daily careers ----
  {
    id: "todays_ballot",
    title: "Today's Ballot",
    text: "You finished the day's career. Everyone in Port Calder ran the same race.",
    hint: "Play a daily career to the end.",
    when: { daily: true }
  },
  {
    id: "perfect_attendance",
    title: "Perfect Attendance",
    text: "Seven daily careers, seven days running. Kubiak has started saving you a chair.",
    hint: "Come back every day for a week.",
    when: { streak: { min: 7 } }
  }
]);
