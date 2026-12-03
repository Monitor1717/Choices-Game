// Flavor text (DESIGN.md 14.17): the prompt a small local model gets when it rewords a
// card's text as the card is dealt. Off by default. Every rewrite is checked with
// Game.flavorCheck, and one that fails falls back to the written text.
// `system` is the voice guide (DESIGN.md 3.4 and 23.1) and the hard rules. `examples` are
// filled card text, as the player reads it, each paired with a rewrite that passes the
// checks. `denylist` adds words a small model tends to reach for that break the setting.
Game.pack("cityhall").flavor({
  system: "You reword one card of a story about city politics, set in Port Calder, a fictional American city, around the year 2000. " +
    "Write in second person, present tense, dry and specific. The humor is understatement; the narrator never winks. " +
    "The crimes are kickbacks, ghost payrolls, rigged bids, and bought ballots. Violence is rare and never the point. " +
    "Voters, clerks, and reporters are full people with their own reasons. Neither the Club nor the reformers are villains. " +
    "Keep every name, nickname, place, and number exactly as written, and add no new names. " +
    "Keep anything inside quotation marks word for word. Keep the meaning, who does what, and about the same length. " +
    "Write one paragraph, in English, with no em dashes. " +
    "Name no real political party, politician, or scandal, and argue no current issue. " +
    "No smartphones or social media, no slang from after 2000, and no brands that are not already in the text. " +
    "Reply with the reworded text only.",

  examples: [
    // Volunteer: the Club notices you.
    { written: "Teddy stops you on the City Hall steps. His ward needs a stop sign, a small thing, and the traffic committee will not move without the Fourth Ward's vote. He says he would remember it. He says it like a man who does.",
      rewrite: "On the City Hall steps, Teddy stops you. His ward needs a stop sign, a small thing, and the traffic committee will not move without the Fourth Ward's vote. He says he would remember it, the way a man says it when he does." },

    // Captain: home, and a quiet kitchen.
    { written: "June keeps the parish books. Tonight she brings them home. The community center fund has paid six people who work at the school, and four who do not seem to work anywhere. One of them is Teddy's brother.",
      rewrite: "June keeps the parish books, and tonight she brings them home. The community center fund has paid six people who work at the school, and four who do not seem to work anywhere. One of the four is Teddy's brother." },

    // Captain: a license, and what the Club can lose.
    { written: "Bingo on Thursday pays for the heat in winter. This year the city says the parish needs a gaming license, which costs four hundred dollars and takes a year. Teddy says a license is a thing the Club can lose.",
      rewrite: "Thursday bingo pays for the heat in winter. This year the city says the parish needs a gaming license, at four hundred dollars and a year of waiting. Teddy points out that a license is a thing the Club can lose." },

    // Alderman: the Chairman, and a line kept as written.
    { written: "The Chairman says the Club is slating someone else for your ward this time: a dentist with a nice smile. He would be glad to have you back as a precinct captain. He says the precinct needs someone experienced.",
      rewrite: "This time, the Chairman says, the Club is slating someone else for your ward: a dentist with a nice smile. He would be glad to have you back as a precinct captain. The precinct, he says, needs someone experienced." },

    // Alderman: a reformer's diner.
    { written: "People keep finding you at the diner: a nurse from the Seventh, a shop teacher from the Twelfth, a retired fire captain from the Twentieth. They all want to do what you did. They all want you to show them how.",
      rewrite: "People keep finding you at the diner: a nurse from the Seventh, a shop teacher from the Twelfth, a retired fire captain from the Twentieth. Each of them wants to do what you did, and each wants you to show them how." },

    // Council President: two sermons in one pocket.
    { written: "It is the Sunday before the election. Teddy is in the third pew. You have two sermons in your pocket: one about the Good Samaritan, and one about the Club, the bakery, and the four names on the school's payroll.",
      rewrite: "It is the Sunday before the election, and Teddy is in the third pew. In your pocket are two sermons: one about the Good Samaritan, and one about the Club, the bakery, and the four names on the school's payroll." },

    // Mayor: someone else in the primary.
    { written: "The Chairman says the Club has polled the city, and the city has stopped liking you. He has a candidate for the primary. If you step aside, the council presidency is yours again, and the Club will say you chose it.",
      rewrite: "The Club has polled the city, the Chairman says, and the city has stopped liking you. He has a candidate for the primary. Step aside and the council presidency is yours again, and the Club will tell everyone you chose it." },

    // After a demotion: an old friend buys breakfast.
    { written: "Teddy buys you breakfast, which he has never done. He says it was nothing personal, that the Club has a long memory and a short temper, and that both pass. He wants to know if you are still with the Club.",
      rewrite: "Teddy buys you breakfast, which he has never done before. It was nothing personal, he says; the Club has a long memory and a short temper, and both pass. He wants to know if you are still with the Club." }
  ],

  // Whole words, ignoring case, on top of the manifest's name denylist. Nothing here appears
  // in the written cards, so a rewrite only trips one by adding it.
  denylist: [
    // Out of period: Port Calder has pagers, car phones, and fax machines, no smartphones.
    "smartphone", "smartphones", "iPhone", "texted", "texting", "text message", "selfie",
    "app", "apps", "Wi-Fi", "WiFi", "Bluetooth", "social media", "Instagram", "Facebook",
    "Twitter", "TikTok", "YouTube", "Google", "googled", "Uber", "WhatsApp", "podcast", "emoji",
    "tweet", "tweeted", "hashtag", "viral", "influencer", "Zoom",
    // Modern slang
    "bro", "dude", "vibe", "vibes", "lowkey", "sus", "yeet", "lol", "woke",
    // Real parties and political words that tie the story to a real place or argument
    "Democrat", "Democrats", "Democratic", "Republican", "Republicans", "GOP", "Libertarian",
    "liberal", "liberals", "conservative", "conservatives", "MAGA", "Congress",
    "congressman", "congresswoman", "senator", "White House",
    "Watergate", "impeach", "impeached", "impeachment",
    // Words for the Club the voice never uses
    "mob", "mafia", "mobster", "Godfather", "political machine",
    // Real brands a small model likes to add for color
    "Rolex", "Gucci", "Cadillac", "Lincoln", "Buick", "Ford", "Chevrolet", "Mercedes", "BMW",
    "Starbucks", "Coca-Cola", "Marlboro", "Budweiser"
  ]
});
