// Flavor text (DESIGN.md 14.17): the prompt a small local model gets when it rewords a
// card's text as the card is dealt. Off by default. Every rewrite is checked with
// Game.flavorCheck, and one that fails falls back to the written text.
// `system` is the voice guide (DESIGN.md 3.4) and the hard rules. `examples` are filled
// card text, as the player reads it, each paired with a rewrite that passes the checks.
// `denylist` adds words a small model tends to reach for that break the setting.
Game.pack("mafia").flavor({
  system: "You reword one card of a crime story set in Port Calder, a harbor city in the American Northeast, around the year 2000. " +
    "Write in second person, present tense, dry and specific. The humor is understatement; the narrator never winks. " +
    "Violence is told flat and plain, never glamorous, never comic-book. Nobody is a hero or a cartoon. " +
    "Keep every name, nickname, place, and number exactly as written, and add no new names. " +
    "Keep anything inside quotation marks word for word. Keep the meaning, who does what, and about the same length. " +
    "Write one paragraph, in English, with no em dashes, no slang from after 2000, and no phones, apps, or brands that are not already in the text. " +
    "Reply with the reworded text only.",

  examples: [
    // Associate: a score, and a friend who wants it kept quiet.
    { written: "Renzo knows a card game on Tannery Row run by two brothers, protected by nobody, with nine thousand on the table most Thursdays. He wants to take it off, the two of you, and not mention it to Crumbs.",
      rewrite: "There is a card game on Tannery Row, run by two brothers and protected by nobody, with nine thousand on the table most Thursdays. Renzo wants the two of you to take it off and leave Crumbs out of it." },

    // Associate: loyalty, a line of dialogue kept as written.
    { written: "Crumbs takes the shoebox back and turns it over in his hands, looking at the tape. “You didn't look,” he says. It is almost a question.",
      rewrite: "Crumbs takes back the shoebox and turns it in his hands, checking the tape. “You didn't look,” he says. It is not quite a question." },

    // Soldier: violence, told flat.
    { written: "You hit him with the register drawer until he stops saying the number. Then you count what is in it. He was telling the truth.",
      rewrite: "You use the register drawer on him until he quits repeating the number. Afterwards you count the drawer. The number was right." },

    // Soldier: grief and profanity, the quote untouched.
    { written: "“Twenty-two years I carried that fat fuck,” Crumbs says. Then he goes to the funeral and cries like a child.",
      rewrite: "“Twenty-two years I carried that fat fuck,” Crumbs says. At the funeral he cries like a child." },

    // Any rank: the law, and fear.
    { written: "There is a sit-down on Thursday at the bakery, and Okoro wants you to wear a wire to it. Tape, a battery, a microphone like a coat button. “You'll forget it's there,” she says. You will not.",
      rewrite: "Okoro wants you wearing a wire to the sit-down at the bakery on Thursday. Tape, a battery, a microphone made up to look like a coat button. “You'll forget it's there,” she says. You won't." },

    // Capo: a dispute with a woman who does not raise her voice.
    { written: "Mrs. Dunleavy wants your crew off the loading dock at pier six. Your men have been taking a little off every pallet for ten years. She says ten years is a good run and this is not a request.",
      rewrite: "Mrs. Dunleavy wants your crew gone from the loading dock at pier six. For ten years your men have skimmed a little off every pallet. Ten years, she says, is a good run, and this is not a request." },

    // Underboss: understatement.
    { written: "Every captain sends a Christmas envelope up through you. This year three are thick, three are correct, and one is so thin you can read the card through it. That one is from a captain who is popular.",
      rewrite: "The captains' Christmas envelopes all come up through you. This year three are thick, three are correct, and one is thin enough to read the card through. It comes from a captain people like." },

    // Boss: a lawyer counting.
    { written: "A grand jury has been sitting for eight months, and Lindqvist has counted who goes in. Two of your captains. One of your drivers. A pastry chef. He would like a much larger retainer.",
      rewrite: "The grand jury has sat for eight months, and Lindqvist has kept count of who walks in. Two of your captains. One of your drivers. A pastry chef. He would like his retainer to be much larger." },

    // Late years: getting old in this line of work.
    { written: "There is a funeral every Saturday now: men you came up with, one at a time. At every wake the widows look at you the way you look at a calendar.",
      rewrite: "Every Saturday there is another funeral, one more of the men you came up with. At each wake the widows look at you the way you look at a calendar." }
  ],

  // Whole words, ignoring case, on top of the manifest's name denylist. Nothing here appears
  // in the written cards, so a rewrite only trips one by adding it.
  denylist: [
    // Out of period: Port Calder has pagers and payphones, no smartphones.
    "smartphone", "smartphones", "iPhone", "texted", "texting", "text message", "selfie",
    "app", "apps", "Wi-Fi", "WiFi", "Bluetooth", "social media", "Instagram", "Facebook",
    "Twitter", "TikTok", "YouTube", "Google", "googled", "Uber", "Venmo", "podcast", "emoji",
    // Modern slang
    "bro", "dude", "vibe", "vibes", "lowkey", "sus", "yeet", "OK boomer", "lol",
    // Movie mob talk the voice never uses
    "capisce", "capeesh", "fuhgeddaboudit", "badda bing", "bada boom", "goomba", "goombah",
    "paisan", "paisano", "mafioso", "Cosa Nostra", "omertà", "omerta", "consigliere",
    "sleep with the fishes", "sleeps with the fishes", "offer he can't refuse",
    // Real brands a small model likes to add for color
    "Rolex", "Gucci", "Armani", "Versace", "Starbucks", "McDonald's", "Coca-Cola", "Marlboro",
    "Jack Daniel's", "Ferrari", "Lamborghini", "Mercedes", "BMW"
  ]
});
