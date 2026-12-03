// Commendations (DESIGN.md 14.26): recognition only, checked once when a career ends.
// Port Calder has twelve origins and eight arcs, so it carries up to 24 (#338): one for
// getting made, one per origin, one per arc, the natural end, and the daily careers.
Game.pack("mafia").commendations([
  // ---- The first hour ----
  {
    id: "made",
    title: "Made",
    text: "You held the card, you said the words, and somebody burned a saint in your hand.",
    hint: "Get your button.",
    when: { rank: { min: "soldier" } }
  },

  // ---- One for each origin ----
  {
    id: "off_the_corner",
    title: "Off the Corner",
    text: "The Street Kid made capo. The corner you started on has a crew of its own now, and it's yours.",
    hint: "Get the Street Kid a crew to run.",
    when: { origin: "street_kid", rank: { min: "capo" } }
  },
  {
    id: "not_just_family",
    title: "Not Just Family",
    text: "The Nephew made underboss, and nobody says it was the uncle any more. Not out loud.",
    hint: "Take the Nephew past what the family name can buy.",
    when: { origin: "nephew", rank: { min: "underboss" } }
  },
  {
    id: "stayed_out",
    title: "Stayed Out",
    text: "Twenty years since Fresh Out walked through the gate, and never once back through it.",
    hint: "Keep Fresh Out on the right side of the wall a long time.",
    when: { origin: "fresh_out", seasons: { min: 80 } }
  },
  {
    id: "carry_the_one",
    title: "Carry the One",
    text: "The Accountant made capo. Now somebody else does the arithmetic, and checks it twice.",
    hint: "Promote the Accountant out of the back office.",
    when: { origin: "accountant", rank: { min: "capo" } }
  },
  {
    id: "hands_clean",
    title: "Clean Hands",
    text: "The Hitter made capo. Somebody else carries the bag to the river now.",
    hint: "Let the Hitter give the orders for a change.",
    when: { origin: "hitter", rank: { min: "capo" } }
  },
  {
    id: "the_back_seat",
    title: "The Back Seat",
    text: "The Driver made underboss, and rides in the back. The new kid takes the long way, like you taught him.",
    hint: "Get the Driver out from behind the wheel, and higher.",
    when: { origin: "driver", rank: { min: "underboss" } }
  },
  {
    id: "the_widows_chair",
    title: "Her Husband's Chair",
    text: "The Widow ran the whole Family. His friends call her Boss, and they mean it.",
    hint: "The Widow can go all the way to the top.",
    when: { origin: "widow", rank: { min: "boss" } }
  },
  {
    id: "other_side_of_the_desk",
    title: "Other Side of the Desk",
    text: "The Ex-Cop made capo. The precinct still has your picture up, in a different room.",
    hint: "Get the Ex-Cop a crew that trusts a former cop.",
    when: { origin: "ex_cop", rank: { min: "capo" } }
  },
  {
    id: "old_salt",
    title: "Old Salt",
    text: "Twenty years since the Dock Kid first stole off a pallet. The longshoremen still nod.",
    hint: "Keep the Dock Kid going a long time.",
    when: { origin: "dock_kid", seasons: { min: 80 } }
  },
  {
    id: "more_than_a_front",
    title: "More Than a Front",
    text: "The Front made capo. The business with your name on it was the least of what you ran.",
    hint: "Make the Front a real part of the Family.",
    when: { origin: "front", rank: { min: "capo" } }
  },
  {
    id: "never_found_out",
    title: "Never Found Out",
    text: "Twenty years as the CI, and nobody at the table ever looked at you twice.",
    hint: "Keep the CI's secret for a very long time.",
    when: { origin: "ci", seasons: { min: 80 } }
  },
  {
    id: "family_now",
    title: "Family Now",
    text: "The Orphan made underboss. The Family took you in, and you ended up holding it together.",
    hint: "Give the Orphan a Family, then take it high.",
    when: { origin: "orphan", rank: { min: "underboss" } }
  },

  // ---- One for each arc ----
  {
    id: "the_kitchen_table",
    title: "The Kitchen Table",
    text: "You and Bernie came to the end of it, at the kitchen table, one way or the other.",
    hint: "Bernie will ask a question one night. Be there to answer it.",
    when: { flags: ["arc_bernie_done"] }
  },
  {
    id: "five_years_at_kiln",
    title: "Five Years at Kiln",
    text: "Crumbs went inside, and you were still standing when the doors shut.",
    hint: "Stay with Crumbs until his luck runs out.",
    when: { flags: ["arc_crumbs_inside"] }
  },
  {
    id: "the_old_mans_coat",
    title: "The Old Man's Coat",
    text: "The Deacon stepped away from the chair, and you were in the room when he did.",
    hint: "Be close to the Deacon when he is ready to go.",
    when: { flags: ["arc_deacon_moved"] }
  },
  {
    id: "balanced_books",
    title: "Balanced Books",
    text: "Decimal's story came to an end, and the books came out even.",
    hint: "Borrow from Decimal, and see it through.",
    when: { flags: ["arc_decimal_done"] }
  },
  {
    id: "the_napkin",
    title: "The Napkin",
    text: "You signed Agnes Dunleavy's napkin, and the docks became a partnership.",
    hint: "Agnes Dunleavy runs the docks. She'd rather share than fight.",
    when: { flags: ["dock_ally"] }
  },
  {
    id: "cold_coffee",
    title: "Cold Coffee",
    text: "Special Agent Okoro asked nicely, and you gave her nothing but the coffee.",
    hint: "The FBI will want a word. Have nothing to say.",
    when: { flags: ["arc_okoro_cold"] }
  },
  {
    id: "end_of_watch",
    title: "End of Watch",
    text: "Prokop's story ended, and you were the one who decided how.",
    hint: "A detective on the payroll is a long story. Finish it.",
    when: { flags: ["arc_prokop_done"] }
  },
  {
    id: "ferry_street",
    title: "Ferry Street",
    text: "You and Renzo came to the end of the line together, whichever way you jumped.",
    hint: "Renzo always thinks it's fine. Stay with him to the end of it.",
    when: { flags: ["arc_renzo_done"] }
  },

  // ---- The natural end ----
  {
    id: "the_championship",
    title: "The Championship",
    text: "You died in your own bed, of old age. In this business, that's the title.",
    hint: "The hardest thing in this life is getting old.",
    when: { natural: true }
  },

  // ---- Daily careers ----
  {
    id: "the_daily_number",
    title: "The Daily Number",
    text: "You played the day's career to the end. Everybody in town drew the same numbers.",
    hint: "Play a daily career to the end.",
    when: { daily: true }
  },
  {
    id: "a_week_of_sundays",
    title: "A Week of Sundays",
    text: "Seven daily careers, seven days running. The bakery saves you a seat.",
    hint: "Come back every day for a week.",
    when: { streak: { min: 7 } }
  }
]);
