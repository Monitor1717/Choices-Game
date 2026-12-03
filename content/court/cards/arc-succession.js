// Arc: the succession (DESIGN.md 25.5). Prince Ansel is tired of waiting for his mother's
// crown. Ride with him and the road ends at her bedchamber door; tell the Queen and it
// ends at her council table. Four endings: The Kingmaker, The Failed Rising, The
// Queen's Shield, In the Way.
// Counters: sc_ties (what ties you to the Prince), sc_proof (what you can show the Queen).
Game.pack("court").cards([

  // ---- The invitation ----
  {
    id: "sc_the_hunting_party",
    title: "The King to Come",
    arc: "succession",
    tags: ["ansel", "succession"],
    when: { rank: { min: "courtier" }, turn: { min: 10 }, flags: { lacks: ["sc_open"] } },
    weight: 8,
    maxPerRun: 1,
    speaker: "ansel",
    slots: { lord: { person: "lord" } },
    background: "bg.stables",
    text: "{ansel} asks you to ride with his hunting party, where {lord} toasts [[the King to come|the next reign|the spring]] and nobody means the weather. Riding with them ties your name to his. Telling the Queen costs you the Prince.",
    left: {
      label: "Ride with the Prince.",
      meters: { allies: "+m", grace: "-m" },
      set: ["sc_open", "sc_prince"],
      add: { sc_ties: 1 },
      cast: { ansel: { bond: 1 } },
      result: "You kill nothing and drink a great deal. On the ride home {ansel} calls you one of his own, loudly, where the grooms can hear."
    },
    right: {
      label: "Tell the Queen about the toasts.",
      meters: { grace: "+m", allies: "-m" },
      set: ["sc_open", "sc_queen"],
      add: { sc_proof: 1 },
      cast: { ansel: { remember: "told_his_mother" } },
      result: "{queen|cap} hears you out without a word and asks you to keep listening. {ansel} wonders, for a week, who told her."
    }
  },

  // ---- The Prince's road ----
  {
    id: "sc_the_toast",
    title: "To the King",
    arc: "succession",
    tags: ["ansel", "supper"],
    when: { flags: { has: ["sc_prince"] }, since: { sc_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, room: { pool: "room" } },
    background: "bg.chamber",
    text: "In {room}, {lord} raises a glass to the King and looks at {ansel}. Every eye goes to your cup. Drinking puts your name on the list of friends. Setting it down costs you the table.",
    left: {
      label: "Set your cup down.",
      meters: { grace: "+s", allies: "-m" },
      cast: { ansel: { bond: -1 } },
      result: "The table goes quiet. {lord.first} says you must be unwell. You leave early, and the toasts go on behind the door."
    },
    right: {
      label: "Drink to the King.",
      meters: { allies: "+m", repute: "-s" },
      add: { sc_ties: 1 },
      result: "You drain the cup. {ansel} grips your shoulder. A footman with a good memory refills it, and remembers who drank."
    }
  },
  {
    id: "sc_the_muster_roll",
    title: "The Muster Roll",
    arc: "succession",
    tags: ["ansel", "varga"],
    when: { flags: { has: ["sc_prince"] }, count: { sc_ties: { min: 1 } }, since: { sc_open: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "ansel",
    background: "bg.night",
    text: "{ansel} wants the Guard's muster roll from {varga}'s office, to learn which [[captains|sergeants|gate wardens]] are his. Copying it crosses the Captain. Refusing tells the Prince you're a friend only at supper.",
    left: {
      label: "Copy the muster roll.",
      meters: { allies: "+m", grace: "-m" },
      add: { sc_ties: 1 },
      cast: { varga: { remember: "made_her_look_away" } },
      result: "You copy it by one candle. {ansel} reads it like a menu. Three names on it are underlined by morning."
    },
    right: {
      label: "Refuse the Prince.",
      meters: { grace: "+s", allies: "-m" },
      cast: { ansel: { bond: -1 } },
      result: "{ansel} laughs and says he only asked. Somebody else copies the roll that week, and the Prince stops asking you to ride."
    }
  },
  {
    id: "sc_the_ships",
    title: "Morrow's Ships",
    arc: "succession",
    tags: ["ansel", "morrow"],
    when: { flags: { has: ["sc_prince"] }, count: { sc_ties: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "ambassador",
    background: "bg.river",
    text: "{ambassador|cap} says Morrow would send [[three|four|six]] ships up the river to cheer a new king, if a friend of the Prince asked in writing. Writing puts your hand on the rising. Refusing leaves the Prince alone, and he notices.",
    left: {
      label: "Refuse to write.",
      meters: { grace: "+s", allies: "-m" },
      result: "{ambassador|cap} folds the paper away and says Morrow is patient. {ansel} hears you refused, and doesn't say anything at all."
    },
    right: {
      label: "Write to Morrow.",
      meters: { allies: "+m", grace: "-m" },
      add: { sc_ties: 1 },
      result: "You write it plainly and sign it. {ambassador|cap} blots it with care, and you realize he now owns the only copy."
    }
  },
  {
    id: "sc_the_fever_night",
    title: "The Bedchamber Door",
    arc: "succession",
    tags: ["ansel", "queen"],
    when: { rank: { min: "steward" }, flags: { has: ["sc_prince"] }, count: { sc_ties: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "ansel",
    background: "bg.night",
    text: "{queen|cap} has a fever, and {ansel} has the Great Seal in his hand and [[forty|thirty|sixty]] guards in the yard. He asks you to hold her chamber door till dawn. Holding it makes him King. Fetching Captain Varga ends the rising, and you in it.",
    left: {
      label: "Hold the door till dawn.",
      meters: { allies: "+xl", grace: "-xl" },
      end: "the_kingmaker",
      cast: { ansel: { remember: "paid_his_debts" } },
      result: "You hold it. At dawn the bells ring for King Ansel, and the old Queen walks out on her own feet, into a closed carriage."
    },
    right: {
      label: "Fetch Captain Varga.",
      meters: { grace: "+m", allies: "-xl" },
      end: "the_failed_rising",
      result: "{varga} takes the yard in an hour. The Prince is under guard by noon. Your toast is in the footman's memory, and your letter in Morrow's."
    }
  },

  // ---- The Queen's road ----
  {
    id: "sc_pells_song",
    title: "The Counting Prince",
    arc: "succession",
    tags: ["pell", "succession"],
    when: { flags: { has: ["sc_queen"] }, since: { sc_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "pell",
    background: "bg.gallery",
    text: "{pell} sings a new song about a prince who counts his mother's [[crowns|candles|gray hairs]]. Asking who taught it to him costs the fool's trust. Paying for a verse wastes the name, and the Queen asked you to listen.",
    left: {
      label: "Ask Pell who taught it.",
      meters: { grace: "+m", allies: "-m" },
      add: { sc_proof: 1 },
      cast: { pell: { bond: -1 } },
      result: "He says a gentleman in green, at the Prince's table, for a silver crown. Then he says you owe him the crown."
    },
    right: {
      label: "Laugh and pay for a verse.",
      meters: { allies: "+m", repute: "-m" },
      result: "You pay for the second verse, which is ruder. The gallery laughs with you. The Queen doesn't ask what you heard, and that's worse."
    }
  },
  {
    id: "sc_the_letter",
    title: "The Prince's Letter",
    arc: "succession",
    tags: ["ansel", "letters"],
    when: { flags: { has: ["sc_queen"] }, count: { sc_proof: { min: 1 } }, since: { sc_open: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { rider: { person: "servant" } },
    background: "bg.stables",
    text: "{rider}, the Prince's rider, leaves his saddlebag by your door for a quarter hour. Inside is a letter to Morrow in the Prince's hand. Copying it gives the Queen her proof. Leaving it costs you the only chance.",
    left: {
      label: "Copy the letter.",
      meters: { grace: "+m", allies: "-m" },
      add: { sc_proof: 2 },
      result: "You copy it with a shaking hand and reseal it with a warm knife. {rider.first} rides off whistling. Nobody saw. You hope."
    },
    right: {
      label: "Leave the bag shut.",
      meters: { allies: "+s", grace: "-s" },
      result: "You walk past it twice. {rider.first} comes back for it, and you never know what you didn't read."
    }
  },
  {
    id: "sc_the_queens_verdict",
    title: "Her Son or Her Crown",
    arc: "succession",
    tags: ["queen", "ansel"],
    when: { rank: { min: "steward" }, flags: { has: ["sc_queen"] }, count: { sc_proof: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} asks to see what you have on her son, alone, with the doors shut. Giving it to her makes you the one who broke her family. Burning it in her grate saves the Prince, and leaves you in his way and hers.",
    left: {
      label: "Give her the copy.",
      meters: { grace: "+xl", allies: "-xl" },
      end: "the_queens_shield",
      cast: { queen: { remember: "saved_her_face" } },
      result: "She reads it twice and puts it in her sleeve. The Prince leaves for the frontier that week. She asks you to stay very close."
    },
    right: {
      label: "Burn it in her grate.",
      meters: { allies: "+m", grace: "-xl" },
      end: "in_the_way",
      result: "She watches it burn and says nothing. That night the Prince learns you had it. By the week's end, so has everyone."
    }
  }
]);
