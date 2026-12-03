// The Page's own cards (DESIGN.md 25.4). Errands, doors, keyholes, and a family at
// home that needs money. Listening at the wrong door leads to The Back Stairs;
// running out of money leads to Sent Home.
Game.pack("court").cards([

  {
    id: "page_the_keyhole",
    title: "The Keyhole",
    tags: ["letters", "council"],
    when: { origin: "page", turn: { min: 3 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.council",
    text: "You're set to hold the door of {room} while {vell} meets [[the Ambassador|two lords from the Assembly|the Prince's tutor]] in private. The keyhole is at the height of your ear. Listening risks being caught. Stepping away means you never know.",
    left: {
      label: "Put your ear to the keyhole.",
      meters: { allies: "+m", grace: "-s" },
      set: ["page_listened"],
      result: "You hear numbers, a name, and the word Morrow, twice. A footman passing at the end of the corridor sees exactly what you're doing."
    },
    right: {
      label: "Step back and hum.",
      meters: { grace: "+m", allies: "-s" },
      result: "You hum the whole of a long ballad, badly. {vell} comes out, looks at you, and gives you a penny, for discretion or for the singing."
    }
  },
  {
    id: "page_what_you_heard",
    title: "What You Heard",
    tags: ["letters", "morrow", "money"],
    when: { origin: "page", flags: { has: ["page_listened"] }, since: { page_listened: { min: 4 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.gallery",
    text: "What you heard at the keyhole is worth {sum} to the Ambassador's secretary, who is very kind to pages lately. Selling it makes you rich, and his. Telling {corrow} instead costs the money, and buys her trust.",
    left: {
      label: "Sell it to the secretary.",
      meters: { purse: "+l", grace: "-s" },
      set: ["page_sold"],
      result: "The secretary pays in new coins and says you have a good memory. He says it as if it were a thing a person could lose."
    },
    right: {
      label: "Tell Lady Sabine.",
      meters: { grace: "+m", purse: "-s" },
      cast: { corrow: { bond: 1, remember: "burned_one" } },
      result: "{corrow} listens, burns the note you wrote it on, and tells you to forget it. Then she starts sending you on the better errands."
    }
  },
  {
    id: "page_the_back_stairs",
    title: "Someone Is Asking",
    tags: ["letters", "morrow"],
    when: { origin: "page", flags: { has: ["page_sold"] }, since: { page_sold: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "pell",
    background: "bg.night",
    text: "{pell} says someone has been asking which page listens at doors, and has asked you to meet them on the back stairs tonight, alone. Confessing to {varga} costs you your place. Going to the meeting risks the stairs.",
    left: {
      label: "Confess to Captain Varga.",
      meters: { grace: "-xl", repute: "-m" },
      cast: { varga: { bond: 1 } },
      result: "{varga} listens without blinking, takes the coins, and gives you a guardsman to sleep across your door for a month. The secretary goes home to Morrow."
    },
    right: {
      label: "Go to the back stairs.",
      meters: { allies: "+s", grace: "-s" },
      end: "the_back_stairs",
      result: "The stairs are dark, and someone has put out the lamp on the landing."
    }
  },
  {
    id: "page_the_undercook",
    title: "One Good Turn",
    tags: ["servants", "household"],
    when: { origin: "page", flags: { has: ["page_kitchen_friend"] }, turn: { min: 6 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { kid: { person: "servant" } },
    background: "bg.kitchen",
    text: "The undercook who fed you all winter wants a word to {corrow} for {kid}, a cousin who'd like to be a page. Asking costs you a favor of your own. Refusing costs you the kitchen, and the pie.",
    left: {
      label: "Put in a word for {kid.first}.",
      meters: { allies: "+m", grace: "-s" },
      result: "{kid.first} gets a place, and a coat, and follows you everywhere like a duckling. Lady Sabine says she'll hold you to {kid.his} manners."
    },
    right: {
      label: "Say you can't ask her.",
      meters: { grace: "+s", purse: "-s", allies: "-s" },
      result: "The kitchen door is shut to you from then on. You go back to cheese rinds. The undercook feeds the new page, who isn't you."
    }
  },
  {
    id: "page_the_older_pages",
    title: "The Older Pages",
    tags: ["household", "honor"],
    when: { origin: "page", rank: "attendant" },
    weight: 30,
    maxPerRun: 1,
    speaker: "bully",
    slots: { bully: { person: "lord" }, gift: { pool: "gift" } },
    background: "bg.stables",
    text: "{bully}, the oldest page, says new pages pay a toll to the old ones: your [[wages|supper|boots]] for a month, or a beating behind the stables. Paying costs you money you send home. Fighting costs you [[a tooth|an eye|a week in bed]], at least.",
    left: {
      label: "Pay the toll.",
      meters: { purse: "-s", allies: "+s" },
      result: "{bully.first} takes it and calls you a sensible fellow. The other pages stop tripping you on the stairs. Your sister gets a short letter that month."
    },
    right: {
      label: "Fight him behind the stables.",
      meters: { repute: "+m", grace: "-s" },
      add: { style_hardball: 1 },
      result: "You lose, thoroughly, but you lose for a long time. {bully.first} never troubles you again. You look terrible at chapel."
    }
  },
  {
    id: "page_the_glove",
    title: "The Glove",
    tags: ["letters", "favor"],
    when: { origin: "page", turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.chamber",
    text: "Clearing {lord}'s rooms, you find {corrow}'s glove under the bed, with her initials. Returning it costs her pride, and makes you a page who knows. Burning it costs you the one thing you'll ever have on her.",
    left: {
      label: "Return it to her privately.",
      meters: { grace: "+s", allies: "+s", purse: "-s" },
      cast: { corrow: { bond: 1 } },
      result: "She takes it, turns it over once, and thanks you as if you'd brought her a cup of water. You get a new coat at midwinter."
    },
    right: {
      label: "Burn it in the grate.",
      meters: { repute: "+s", allies: "-m" },
      result: "It burns slowly, smelling of violets. {corrow} spends a week looking for it. She never asks you. She never asks anyone."
    }
  },
  {
    id: "page_the_sisters_letter",
    title: "A Letter from Home",
    tags: ["home", "money"],
    when: { origin: "page", turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "home",
    slots: { town: { pool: "town" } },
    background: "bg.home",
    text: "{home} writes from {town}: the roof has fallen in over the [[kitchen|parlor|dairy]], and your mother pretends it hasn't. Sending your whole wage costs you a season's coats and suppers. Sending nothing costs you {home}'s letters.",
    left: {
      label: "Send your whole wage home.",
      meters: { purse: "-s", repute: "+s" },
      cast: { home: { bond: 1 } },
      result: "The roof is mended by spring. {home} sends a drawing of it, with your mother standing in front, pretending she isn't."
    },
    right: {
      label: "Send a kind letter instead.",
      meters: { purse: "+s", allies: "-s" },
      result: "Your letter is very kind and four pages long. {home}'s answer is one line, and it's the one you keep."
    }
  },
  {
    id: "page_the_fools_lesson",
    title: "The Fool's Lesson",
    tags: ["pell", "letters"],
    when: { origin: "page", rank: "attendant", turn: { min: 2 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "pell",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "{pell} offers to teach you the fool's trade in {room}: how to stand so people forget you, and how to [[juggle|tumble|sing badly]] while you listen. Learning it costs you your dignity in public. Refusing costs you his friendship, and his ears.",
    left: {
      label: "Learn to be forgotten.",
      meters: { allies: "+m", repute: "-s" },
      add: { style_quiet: 1 },
      cast: { pell: { bond: 1 } },
      result: "You drop eggs for a week. After a month, a duke finishes a very private sentence with you standing beside him, holding a lute."
    },
    right: {
      label: "Politely decline.",
      meters: { repute: "+s", allies: "-s" },
      result: "{pell} bows so low his bells ring, and says a page with dignity is a rare thing, and won't last. He teaches another page instead."
    }
  }
]);
