// Flavor text (DESIGN.md 14.17): the prompt a small local model gets when it rewords a
// card's text as the card is dealt. Off by default. Every rewrite is checked with
// Game.flavorCheck, and one that fails falls back to the written text.
// `system` is the voice guide (DESIGN.md 25.1) and the hard rules. `examples` are
// filled card text, as the player reads it, each paired with a rewrite that passes the
// checks. `denylist` adds words a small model tends to reach for that break the setting.
Game.pack("court").flavor({
  system: "You reword one card of a court intrigue story set at the Lantern Court of Ardell, an invented kingdom, with the rival kingdom of Morrow across the river. " +
    "Write in second person, present tense, dry and specific. The humor is courtly understatement: everyone is polite, and the politeness is the weapon. " +
    "Violence is rare, quiet, and final, told flat and plain. Nobody is a villain; everyone at court wants something, and most of them are tired. " +
    "Keep every name, place, and number exactly as written, and add no new names. " +
    "Keep anything inside quotation marks word for word. Keep the meaning, who does what, what each choice costs, and about the same length. " +
    "Write one paragraph, in English, with no em dashes. " +
    "Candles, quills, carriages, and swords only: nothing later than that. Name no real country, city, monarch, saint, or religion. " +
    "Reply with the reworded text only.",

  examples: [
    // Page: listening at doors.
    { written: "Lady Sabine tells you: your father plotted to put Prince Ansel on the throne a decade early, and Lord Vell signed the warrant. Forgiving it costs you your anger. Swearing on it costs you, because Vell still signs warrants.",
      rewrite: "Lady Sabine tells you that your father plotted to put Prince Ansel on the throne a decade early, and that Lord Vell signed the warrant. Forgiving it costs you your anger. Swearing on it costs you, because Vell still signs warrants." },

    // Envoy: the silver from the old embassy.
    { written: "The Ambassador, your successor, asks for the embassy silver you took when you left. Most of it was yours, some wasn't. Returning all of it costs you most of your fortune. Keeping it costs you every Morrow friend at court.",
      rewrite: "The Ambassador, your successor, would like back the embassy silver you took when you left. Most of it was yours; some wasn't. Returning all of it costs you most of your fortune. Keeping it costs you every Morrow friend at court." },

    // Courtier: the fool in winter.
    { written: "It's the coldest winter in years and Pell is shivering in his thin coat in the gallery, where the fires go out at midnight. Giving him your good coat costs you the coat. Walking past costs you the fool's goodwill.",
      rewrite: "It's the coldest winter in years, and Pell is shivering in his thin coat in the gallery, where the fires die at midnight. Giving him your good coat costs you the coat. Walking past costs you the fool's goodwill." },

    // Steward: the Household's wages.
    { written: "The treasury hasn't paid the Household's servants for four months, and Tom Ashby has been caught selling the candles. Paying them yourself costs a fortune. Pressing Vell for it costs his patience, which is short.",
      rewrite: "The treasury hasn't paid the Household's servants in four months, and Tom Ashby has been caught selling the candles. Paying them yourself costs a fortune. Pressing Vell for the money costs his patience, which is short." },

    // Privy Councillor: the coin.
    { written: "Fenn suggests the Crown pay its debts by minting new crowns with a tenth less silver. Nobody will notice for a year. Debasing the coin fills the treasury and robs everyone who saves. Refusing leaves the Crown in Fenn's debt.",
      rewrite: "Fenn suggests the Crown pay its debts by minting new crowns with a tenth less silver in them. Nobody will notice for a year. Debasing the coin fills the treasury and robs everyone who saves. Refusing leaves the Crown in Fenn's debt." },

    // The succession: the toast.
    { written: "In the long gallery, Hugh Marlowe raises a glass to the King and looks at Prince Ansel. Every eye goes to your cup. Drinking puts your name on the list of friends. Setting it down costs you the table.",
      rewrite: "In the long gallery, Hugh Marlowe raises a glass to the King and looks at Prince Ansel. Every eye in the room goes to your cup. Drinking puts your name on the list of friends. Setting it down costs you the table." },

    // The poisoner: a note under the door.
    { written: "A note under your door, unsigned: for sixty crowns, the sauce can find Anne Dorrit, who has been in your way all year. Writing the name costs the crowns and your soul. Burning the note costs you a rival you'll keep.",
      rewrite: "A note slides under your door, unsigned: for sixty crowns, the sauce can find Anne Dorrit, who has been in your way all year. Writing the name costs the crowns and your soul. Burning the note costs you a rival you'll keep." },

    // Lord Chancellor: violence, told flat.
    { written: "You hold it. At dawn the bells ring for King Ansel, and the old Queen walks out on her own feet, into a closed carriage.",
      rewrite: "You hold the door. At dawn the bells ring for King Ansel, and the old Queen walks out on her own feet into a closed carriage." }
  ],

  // Whole words, ignoring case, on top of the manifest's name denylist. Nothing here appears
  // in the written cards, so a rewrite only trips one by adding it.
  denylist: [
    // Out of period: Ardell has candles, quills, and carriages.
    "computer", "computers", "email", "e-mail", "phone", "phones", "telephone", "texted", "internet",
    "online", "website", "app", "apps", "radio", "railway", "car", "cars",
    "gun", "guns", "rifle", "photograph", "camera", "newspaper", "electric", "lightbulb",
    // Modern slang
    "okay", "OK", "bro", "dude", "vibe", "vibes", "lowkey", "sus",
    // Real faiths, saints, and feasts a small model reaches for
    "Christ", "Christian", "Jesus", "God", "Pope", "Catholic", "Protestant", "Christmas", "Easter", "Lent",
    "Michaelmas", "saint", "Mass",
    // Real places a small model reaches for
    "England", "English", "France", "French", "Spain", "Spanish", "London", "Paris", "Versailles",
    "Rome", "Vienna", "Tudor", "Stuart", "Bourbon", "Habsburg"
  ]
});
