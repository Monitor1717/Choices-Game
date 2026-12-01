// Flavor text (DESIGN.md 14.17): the prompt a small local model gets when it rewords a
// card's text as the card is dealt. Off by default. Every rewrite is checked with
// Game.flavorCheck, and one that fails falls back to the written text.
// `system` is the voice guide (DESIGN.md 3.4 and 22) and the hard rules. `examples` are
// filled card text, as the player reads it, each paired with a rewrite that passes the
// checks. `denylist` adds words a small model tends to reach for that break the setting.
Game.pack("cartel").flavor({
  system: "You reword one card of a crime story set on La Costa, a fictional fishing coast around the town of Puerto Garza, around the year 2000. " +
    "Write in second person, present tense, dry and specific. The humor is understatement; the narrator never winks. " +
    "Violence is told flat and plain, never glamorous, never comic-book. Nobody is a hero or a cartoon, and ordinary people stay full people. " +
    "Keep every name, nickname, place, and number exactly as written, and add no new names. " +
    "Keep anything inside quotation marks word for word. Keep the meaning, who does what, and about the same length. " +
    "Write one paragraph, in English, with no em dashes. Add no Spanish words that are not already in the text. " +
    "No phones other than pagers and radios, no slang from after 2000, and no brands that are not already in the text. " +
    "Reply with the reworded text only.",

  examples: [
    // Lookout: a test nobody calls a test.
    { written: "Tavo gives you a gym bag with forty thousand dollars in it to carry up to the ranch. He did not count it in front of you. You know he counted it. He knows you know. It is a kind of test.",
      rewrite: "Tavo hands you a gym bag with forty thousand dollars in it for the ranch. He did not count it while you watched. You know he counted it, and he knows you know. It is a kind of test." },

    // Lookout: family, and a quiet kitchen.
    { written: "Your mother finds a roll of dollars under your bed while she is changing the sheets. She puts it back exactly where it was. Then she sits at the kitchen table and waits for you, with the light off.",
      rewrite: "Changing the sheets, your mother finds a roll of dollars under your bed. She puts it back exactly where it was. Then she sits at the kitchen table in the dark and waits for you." },

    // Runner: the law, and a price that goes up.
    { written: "Captain Ruelas is for sale on Tuesdays, and the price has gone up again. He explains that the navy has new radar, and that it makes him nervous, and nerves are expensive. He offers you coffee while he explains.",
      rewrite: "On Tuesdays Captain Ruelas is for sale, and his price has gone up again. The navy has new radar, he explains, it makes him nervous, and nerves are expensive. He pours you coffee while he explains." },

    // Lieutenant: a priest, and a line kept as written.
    { written: "Father Anselmo preaches on Sunday about the money that is rotting Puerto Garza. On Monday he comes to see you about the clinic's roof. “I know where it comes from,” he says. “So does God. It still rains.”",
      rewrite: "On Sunday Father Anselmo preaches about the money rotting Puerto Garza. On Monday he comes to you about the clinic's roof. “I know where it comes from,” he says. “So does God. It still rains.”" },

    // Lieutenant: a rival who sends a bottle.
    { written: "The Tailor sends word, through a dentist you both use, that the coast road is wide enough for two companies. He proposes a split: his trucks on odd days, yours on even. He sends a very good bottle with the offer.",
      rewrite: "Through a dentist you both use, the Tailor sends word that the coast road is wide enough for two companies. His trucks on odd days, he proposes, yours on even. The offer comes with a very good bottle." },

    // Plaza Boss: the radio, and a pause.
    { written: "Every Friday Rosa Velarde reads the names of the dead on the radio. This Friday three of the names were your men, and she said, on air, who they worked for. She did not say your name. She paused where it would have gone.",
      rewrite: "On Fridays Rosa Velarde reads the names of the dead on the radio. This week three of them were your men, and she said on air who they worked for. She did not say your name. She left a pause where it would have gone." },

    // Plaza Boss: violence, told flat.
    { written: "The family's boats burn at their moorings on a Sunday. The other families send you very warm Christmas cards.",
      rewrite: "On a Sunday the family's boats burn at their moorings. That Christmas the other families send you very warm cards." },

    // Patrón: a buyer who does not raise her voice.
    { written: "Mrs. Dunleavy, who buys at the northern end in Port Calder, has come down herself, in a raincoat, in the heat. She would like a better price. She mentions that the Tailor's people have offered one, and does not raise her voice once.",
      rewrite: "Mrs. Dunleavy, who buys at the northern end in Port Calder, has come down in person, wearing a raincoat in the heat. She would like a better price. She mentions that the Tailor's people have offered one, without once raising her voice." },

    // Late years: getting old in this line of work.
    { written: "You call your driver by the name of a man who has been dead for twenty years. He answers to it, politely. Then he goes outside and makes a phone call you can see through the window.",
      rewrite: "You call your driver by the name of a man twenty years dead. He answers to it, politely. Then he steps outside to make a phone call, and you watch him make it through the window." }
  ],

  // Whole words, ignoring case, on top of the manifest's name denylist. Nothing here appears
  // in the written cards, so a rewrite only trips one by adding it.
  denylist: [
    // Out of period: La Costa has pagers, radios, and payphones, no smartphones.
    "smartphone", "smartphones", "iPhone", "texted", "texting", "text message", "selfie",
    "app", "apps", "Wi-Fi", "WiFi", "Bluetooth", "social media", "Instagram", "Facebook",
    "Twitter", "TikTok", "YouTube", "Google", "googled", "Uber", "WhatsApp", "podcast", "emoji",
    // Modern slang
    "bro", "dude", "vibe", "vibes", "lowkey", "sus", "yeet", "lol",
    // Cartel-movie words the voice never uses
    "narco", "narcos", "narcocorrido", "sicario", "sicarios", "plata o plomo", "kingpin",
    "drug lord", "drug lords", "cartel", "cartels", "gringo", "gringos", "hombre", "amigo",
    "señor", "muy", "ay", "caramba", "loco",
    // Real brands a small model likes to add for color
    "Rolex", "Gucci", "Versace", "Corona", "Tecate", "Modelo", "Cristal", "Coca-Cola",
    "Marlboro", "Ferrari", "Lamborghini", "Mercedes", "BMW", "Cadillac", "Ford", "Chevrolet"
  ]
});
