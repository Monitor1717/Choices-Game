// Commendations (DESIGN.md 14.26): recognition only, checked once when a career ends.
// Two for the first hour, most for a good career, two hard ones; one per origin, one per
// arc, the natural end, and the daily careers.
Game.pack("court").commendations([
  // ---- The first hour ----
  {
    id: "five_years_at_court",
    title: "Five Years at Court",
    text: "Five years at the Lantern Court, which is four longer than your family's money lasted.",
    hint: "Last a few years.",
    when: { seasons: { min: 20 } }
  },
  {
    id: "the_keys",
    title: "The Keys",
    text: "Steward of the Household. Every door in the palace opens for you, and complains about it.",
    hint: "Climb into the Household.",
    when: { rank: { min: "steward" } }
  },

  // ---- A good career ----
  {
    id: "the_great_seals",
    title: "The Great Seals",
    text: "Lord Chancellor of Ardell. The seals are heavier than they look, and so is the chair.",
    hint: "There is one chair beside the throne.",
    when: { rank: { min: "chancellor" } }
  },
  {
    id: "from_the_pages_hall",
    title: "From the Pages' Hall",
    text: "The Page who carried the council's letters now sits at the council table and gets them.",
    hint: "Take the Page from the door to the table.",
    when: { origin: "page", rank: { min: "privy_councillor" } }
  },
  {
    id: "not_the_spare",
    title: "Not the Spare",
    text: "The Second Son sits on the Privy Council. Your brother writes, for the first time, to ask a favor.",
    hint: "Take the Second Son higher than his brother will ever go.",
    when: { origin: "second_son", rank: { min: "privy_councillor" } }
  },
  {
    id: "the_long_practice",
    title: "The Long Practice",
    text: "Twenty years as the court's physician, and nobody has yet proved anything.",
    hint: "Keep the Physician at court a long time.",
    when: { origin: "physician", seasons: { min: 80 } }
  },
  {
    id: "a_return_on_investment",
    title: "A Return on Investment",
    text: "The Merchant's Daughter sits on the Privy Council. Your father has the letter framed.",
    hint: "Give the Merchant's Daughter's father his money's worth.",
    when: { origin: "merchants_daughter", rank: { min: "privy_councillor" } }
  },
  {
    id: "the_succession_settled",
    title: "The Succession",
    text: "You were there when the question of the next reign was answered, one way or another.",
    hint: "When the Prince grows tired of waiting, take a side.",
    when: { ending: ["the_kingmaker", "the_failed_rising", "the_queens_shield", "in_the_way"] }
  },
  {
    id: "the_match",
    title: "The Match",
    text: "You saw the Morrow marriage to its end, at the altar or before it.",
    hint: "Morrow has a prince who would marry the Queen. Have an opinion.",
    when: { ending: ["the_river_wedding", "the_broken_match", "the_other_bride", "the_dowry"] }
  },
  {
    id: "the_fish_course",
    title: "The Sauce Boat",
    text: "You found out who was serving the fish, and what it cost you to know.",
    hint: "Lords keep dying after supper. Find out why.",
    when: { ending: ["the_tasters_chair", "the_fish_course", "the_wrong_cook", "the_poisoners_friend"] }
  },
  {
    id: "a_quiet_estate",
    title: "A House in the Country",
    text: "A house, a dog, and unopened letters. You outlived the court's interest in you.",
    hint: "Grow old at court.",
    when: { natural: true }
  },

  // ---- Hard ----
  {
    id: "both_banks",
    title: "Both Banks of the River",
    text: "Morrow's old ambassador became Ardell's Lord Chancellor. Both kingdoms are still checking the paperwork.",
    hint: "The Envoy starts in the Household. Go all the way.",
    when: { origin: "envoy", rank: { min: "chancellor" } }
  },
  {
    id: "the_chair_he_wanted",
    title: "The Chair He Wanted",
    text: "The Ward took the chair a traitor's child was never meant to sit in.",
    hint: "Take the Ward to the seals.",
    when: { origin: "ward", rank: { min: "chancellor" } }
  },
  {
    id: "forty_years",
    title: "Forty Years",
    text: "Forty years at court. You've outlasted three favorites, two bishops, and most of the furniture.",
    hint: "Stay a very long time.",
    when: { seasons: { min: 160 } }
  },

  // ---- Daily ----
  {
    id: "the_daily_audience",
    title: "The Daily Audience",
    text: "You finished the day's career. Everyone at court had the same day, and yours was yours.",
    hint: "Play the daily career to its end.",
    when: { daily: true }
  },
  {
    id: "a_week_at_court",
    title: "A Week at Court",
    text: "Seven daily careers, seven days running. The Queen has started to expect you.",
    hint: "Play the daily career seven days running.",
    when: { streak: { min: 7 } }
  }
]);
