// Flavor text (DESIGN.md 14.17): the prompt a small local model gets when it rewords a
// card's text as the card is dealt. Off by default. Every rewrite is checked with
// Game.flavorCheck, and one that fails falls back to the written text.
// `system` is the voice guide (DESIGN.md 24.1) and the hard rules. `examples` are
// filled card text, as the player reads it, each paired with a rewrite that passes the
// checks. `denylist` adds words a small model tends to reach for that break the setting.
Game.pack("velden").flavor({
  system: "You reword one card of a spy story set in Velden, an invented city split by a river and a wall, in the long middle of the Cold War. " +
    "Write in second person, present tense, dry and specific. The humor is understatement; the narrator never winks. " +
    "Violence is rare, quiet, and final, told flat and plain. Neither side is the villain, and the people you run are full people with their own reasons. " +
    "Keep every name, place, and number exactly as written, and add no new names. " +
    "Keep anything inside quotation marks word for word. Keep the meaning, who does what, what each choice costs, and about the same length. " +
    "Write one paragraph, in English, with no em dashes. " +
    "No computers, mobile phones, or anything later than typewriters, telephones, film cameras, and radios. Name no real country, city, intelligence service, or spy. " +
    "Reply with the reworded text only.",

  examples: [
    // Clerk: the first step out of the basement.
    { written: "Vos comes down to the registry, which nobody from upstairs does, and sits on the corner of your desk. She has a source who will only talk to a stranger. Saying yes puts your face on the street. Saying no keeps you in the basement.",
      rewrite: "Vos comes down to the registry, where nobody from upstairs ever goes, and perches on the corner of your desk. She has a source who will only talk to a stranger. Saying yes puts your face on the street. Saying no keeps you in the basement." },

    // Defector: the same story, once more.
    { written: "Ashgrove would like to go over your story once more, for the file. It's the forty-first time. Telling it word for word looks rehearsed. Telling it differently gives him a thread to pull.",
      rewrite: "Ashgrove would like to hear your story once more, for the file. This is the forty-first time. Telling it word for word looks rehearsed. Telling it differently hands him a thread to pull." },

    // Defector: a letter from the other side.
    { written: "A letter arrives from your sister on Kalkstrasse, the first in four years. It's ordinary: weather, prices, a wedding. Answering it gives the Directorate an address. Ignoring it gives your sister the silence they warned her about.",
      rewrite: "The first letter in four years arrives from your sister on Kalkstrasse. It's ordinary: weather, prices, a wedding. Answering gives the Directorate an address. Ignoring it gives your sister the silence they warned her about." },

    // Case Officer: tradecraft, and a cost on each side.
    { written: "A chalk mark on a bus shelter on Brunnenweg means the drop in a hollow bench bolt is full, or a child had chalk. Clearing it today risks a watcher. Waiting a week risks the source thinking you've gone home.",
      rewrite: "A chalk mark on a bus shelter on Brunnenweg means the drop in a hollow bench bolt is full, or that a child had chalk. Clearing it today risks a watcher. Waiting a week risks the source deciding you've gone home." },

    // Case Officer: the café, and a warning.
    { written: "Frieda slides a note under your saucer: Miriam, a translator on Ostbahn, wants to come over. She has typed the Directorate's cables for nine years. Answering is a promise. Passing her on is safer, and ends it.",
      rewrite: "Frieda slips a note under your saucer: Miriam, a translator on Ostbahn, wants to come over. She has typed the Directorate's cables for nine years. Answering is a promise. Passing her on is safer, and ends it." },

    // Head of Section: a rival who sends a card.
    { written: "Reinholt sends a Christmas card to your flat: a snowy bridge, and inside, in green ink, the table you use at the station buffet. Answering opens a channel the Service can't see. Reporting it costs you the table.",
      rewrite: "Reinholt sends a Christmas card to your flat. On the front is a snowy bridge; inside, in green ink, is the table you use at the station buffet. Answering opens a channel the Service can't see. Reporting it costs you the table." },

    // Station Chief: the capital on the telephone.
    { written: "The capital wants the station's budget cut by a fifth before spring. Cutting sources saves the money and loses the product. Cutting officers, and the flat on Gartenstrasse, leaves too few to run them.",
      rewrite: "The capital wants the station's budget cut by a fifth before spring. Cutting sources saves the money and loses the product. Cutting officers, and the flat on Gartenstrasse, leaves too few people to run them." },

    // Chief: violence, told flat.
    { written: "He crosses in the boot of a diplomat's car, folded like a coat. When you open it he climbs out, brushes his knees, and offers his hand.",
      rewrite: "He crosses folded like a coat in the boot of a diplomat's car. When you open it, he climbs out, brushes off his knees, and offers his hand." },

    // Late years: what the job leaves.
    { written: "No pages this month at a cracked flowerpot, and no chalk mark. Frieda hears a translator was taken from her desk at lunch. Asking Reinholt for her costs you a favor and a man. Saying nothing costs her.",
      rewrite: "No pages at a cracked flowerpot this month, and no chalk mark. Frieda hears that a translator was taken from her desk at lunch. Asking Reinholt for her costs you a favor and a man. Saying nothing costs her." }
  ],

  // Whole words, ignoring case, on top of the manifest's name denylist. Nothing here appears
  // in the written cards, so a rewrite only trips one by adding it.
  denylist: [
    // Out of period: Velden has typewriters, telephones, and radios.
    "computer", "computers", "laptop", "email", "e-mail", "smartphone", "mobile phone", "cell phone",
    "cellphone", "texted", "texting", "internet", "online", "website", "app", "apps", "drone", "drones",
    "GPS", "satellite phone", "selfie", "Wi-Fi", "WiFi", "Bluetooth", "hacker", "hacked",
    // Modern slang
    "bro", "dude", "vibe", "vibes", "lowkey", "sus",
    // Spy-movie words the voice never uses
    "double-oh", "licence to kill", "license to kill", "gadget", "gadgets", "secret agent",
    "super spy", "superspy", "comrade", "tovarish", "da", "nyet", "Commie", "Commies", "Reds",
    // Real places a small model reaches for
    "Moscow", "Washington", "London", "Paris", "Vienna", "Prague", "Warsaw", "Soviet", "Russian",
    "American", "British", "German", "Germany", "Iron Curtain", "Cold War"
  ]
});
