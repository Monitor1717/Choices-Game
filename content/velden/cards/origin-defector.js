// The Defector's own cards (DESIGN.md 24.4). A file that never closes, a sister's
// letters, and Reinholt's offer to come home, which leads to Both Sides. Losing the
// Service's trust leads to Sent Back.
Game.pack("velden").cards([

  {
    id: "def_the_letters",
    title: "The Next Letter",
    tags: ["east", "home"],
    when: { origin: "defector", flags: { has: ["defector_letters"] }, turn: { min: 5 } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.flat",
    text: "Your sister's next letter from {east} mentions, among the [[weather|prices|cousins]], that a polite man has been [[visiting|asking after you|bringing flowers]]. Stopping the letters protects her. Continuing keeps the only line you have to home.",
    left: {
      label: "Keep writing.",
      meters: { trust: "-s", assets: "+m" },
      set: ["def_offer"],
      result: "The next letter has a second page in a different hand. It says Reinholt would be glad to see you. It says he's not angry."
    },
    right: {
      label: "Stop writing.",
      meters: { reputation: "-m", trust: "+s" },
      clear: ["defector_letters"],
      result: "You stop. Her letters keep coming for a year, shorter each time, and then a last one that is only an address, in case."
    }
  },
  {
    id: "def_the_offer",
    title: "Not Angry",
    tags: ["duel", "east"],
    when: { origin: "defector", flags: { has: ["def_offer"] }, since: { def_offer: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{reinholt} sends word: a meeting at {spot}, alone, to discuss your [[coming home|future|sister]]. Going might win you a source in his office, or might be the last meeting you have. Reporting it hands Ashgrove [[proof|a reason|a gift]].",
    left: {
      label: "Go to the meeting alone.",
      meters: { assets: "+m", suspicion: "+s" },
      end: "both_sides",
      result: "{reinholt} is not there. A younger man is, a man you trained, who stands when you arrive. You recognize the way he stands."
    },
    right: {
      label: "Report it to Ashgrove.",
      meters: { trust: "+s", reputation: "-m" },
      clear: ["def_offer"],
      cast: { ashgrove: { bond: 1 } },
      result: "{ashgrove} covers the meeting with six watchers. Nobody comes. {reinholt} has made his point, which was that he can make you do this."
    }
  },
  {
    id: "def_the_old_colleague",
    title: "A Face You Know",
    tags: ["east", "mole"],
    when: { origin: "defector" },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { man: { person: "east" }, west: { pool: "west" } },
    background: "bg.street",
    text: "On {west} you pass {man}, who sat [[two desks|across the corridor|one floor]] from you in the Directorate, now dressed as a [[tourist|salesman|priest]]. Naming {man.him} gets {man.him} arrested. Staying quiet gets you asked why you did.",
    left: {
      label: "Name the old colleague.",
      meters: { trust: "+s", suspicion: "+s" },
      result: "{man.first} is picked up that evening. {man.he|cap} sees you through the glass at the station and nods, as if you'd done what {man.he} expected."
    },
    right: {
      label: "Walk on. Say nothing.",
      meters: { trust: "-s", suspicion: "-m" },
      result: "You walk on. Two weeks later Ashgrove's watchers photograph {man.first} on {west}, and then they photograph you, walking past."
    }
  },
  {
    id: "def_the_accent",
    title: "Your Accent",
    tags: ["tradecraft", "east"],
    when: { origin: "defector", turn: { min: 3 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "At {spot} a stranger hears your [[accent|vowels|grammar]] and asks, smiling, which [[district|street|school]] in the East you're from. Telling the truth costs you cover. Lying to an East accent is the kind of thing they test for.",
    left: {
      label: "Tell the truth.",
      meters: { suspicion: "+m", reputation: "+s" },
      result: "The stranger is from two streets away. You talk about a bakery you both remember. Neither of you mentions why you left."
    },
    right: {
      label: "Say you're from the south.",
      meters: { suspicion: "-m", trust: "-m" },
      result: "The stranger nods and asks about the south. You've never been. You describe a lake from a postcard, and the stranger lets you."
    }
  },
  {
    id: "def_the_debrief",
    title: "The Forty-Second Time",
    tags: ["mole", "service"],
    when: { origin: "defector", turn: { min: 8 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "{ashgrove} has a new question about the files you brought over, about {secret}, [[four years|so long|years]] later. Answering fully means naming a friend still in the East. Refusing confirms what Ashgrove [[suspects|believes|has always said]].",
    left: {
      label: "Name the friend.",
      meters: { trust: "+s", assets: "-m" },
      result: "{ashgrove} writes it down, thanks you, and asks his next question in the same voice. The friend is arrested in the spring."
    },
    right: {
      label: "Refuse, politely.",
      meters: { trust: "-s", reputation: "+s" },
      result: "{ashgrove} closes the folder and says he understands loyalty. He says it in a voice that means he understands it very well."
    }
  },
  {
    id: "def_the_reunion",
    title: "Reunion",
    tags: ["east", "duel"],
    when: { origin: "defector", rank: { min: "head_of_section" } },
    weight: 25,
    maxPerRun: 1,
    speaker: "reinholt",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "At an exchange on {crossing}, {reinholt} recognizes you across the barrier and [[raises his hat|smiles|calls your name]]. Answering him in front of both sides costs you trust. Ignoring him costs you [[the man who trained you|a door|an old debt]].",
    left: {
      label: "Raise your hat back.",
      meters: { reputation: "+l", trust: "-s" },
      cast: { reinholt: { bond: 1 } },
      result: "Two dozen guards and four photographers see it. {reinholt} looks pleased, which pleases nobody on your side."
    },
    right: {
      label: "Look at your watch.",
      meters: { trust: "+m", reputation: "-s" },
      cast: { reinholt: { bond: -1 } },
      result: "You look at your watch until the exchange is over. {reinholt} sends a card at Christmas anyway, with one word on it: “rude.”"
    }
  }
]);
