// The Illegal's own cards (DESIGN.md 24.4). Ten years under another name, a neighbor
// who still writes, and the papers that could take you back across, which lead to
// Gone Back Under. Too much fame inside the Service leads to No Such Person.
Game.pack("velden").cards([

  {
    id: "ill_the_cellar",
    title: "Your Things in a Cellar",
    tags: ["east", "home"],
    when: { origin: "illegal", flags: { has: ["illegal_old_name"] }, turn: { min: 5 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.flat",
    text: "Your neighbor writes again. The housing office on {east} has given your flat to [[a young couple|a widow|a policeman]], and your things are in a cellar. Fetching them means crossing as the other name. Leaving them leaves [[ten years|a life|all you were]] down there.",
    left: {
      label: "Leave them in the cellar.",
      meters: { reputation: "-s", trust: "+s" },
      clear: ["illegal_old_name"],
      result: "You write and ask the neighbor to keep the radio and give the rest away. The reply says the radio is already in the kitchen."
    },
    right: {
      label: "Ask for the old papers.",
      meters: { assets: "-s", suspicion: "+s" },
      set: ["illegal_going_back"],
      result: "You order the other name's papers back from the registry. The clerk looks at the photograph, then at you, and asks which one is current."
    }
  },
  {
    id: "ill_the_last_crossing",
    title: "One More Crossing",
    tags: ["east", "bridges"],
    when: { origin: "illegal", flags: { has: ["illegal_going_back"] }, since: { illegal_going_back: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "vos",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "The other name's papers are good for [[one more|a last|a single]] crossing at {crossing}. {vos} says the Service can't cover a private visit. Going means walking your old street with no cover but ten years. Staying means burning them tonight.",
    left: {
      label: "Cross as the other name.",
      meters: { reputation: "+s", suspicion: "+m" },
      end: "gone_back_under",
      result: "The guard stamps the other name without looking up. On your old street the baker waves. You wave back, with the other name's hand."
    },
    right: {
      label: "Burn the papers.",
      meters: { assets: "-s", trust: "+m" },
      clear: ["illegal_going_back"],
      result: "You burn them one page after another in {vos}'s ashtray. The photograph goes last. It's a younger face, and it doesn't look worried."
    }
  },
  {
    id: "ill_the_reflex",
    title: "Wrong Name, Right Room",
    tags: ["tradecraft", "service"],
    when: { origin: "illegal" },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "At {spot} somebody calls out the other name, meaning someone else, and you [[turn around|look up|half stand]] before you can stop. A colleague saw it. Explaining costs you a secret. Not explaining costs you [[a friend|a lunch partner|a colleague's good opinion]].",
    left: {
      label: "Explain it over a drink.",
      meters: { suspicion: "+m", trust: "+s" },
      result: "You tell the colleague about the ten years, carefully, leaving out the street. By the second drink the colleague is telling you about a divorce."
    },
    right: {
      label: "Laugh it off.",
      meters: { trust: "-m", suspicion: "-s" },
      result: "You laugh and say you thought it was the waiter. The colleague laughs too, and mentions it to Ashgrove, as a joke."
    }
  },
  {
    id: "ill_the_gap",
    title: "Six Weeks Missing",
    tags: ["mole", "service"],
    when: { origin: "illegal", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "ashgrove",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "{ashgrove} has played your debrief tapes again and found a gap: [[nine days|a month|six weeks]] in your tenth year when you sent nothing about {secret}. Explaining means naming who you were with. Refusing leaves the gap [[in your file|on his desk|open]].",
    left: {
      label: "Name who you were with.",
      meters: { trust: "+m", assets: "-s" },
      result: "{ashgrove} writes the name down and thanks you. You never hear the name again. That tells you he passed it on."
    },
    right: {
      label: "Say it was nothing.",
      meters: { trust: "-m", suspicion: "-s" },
      cast: { ashgrove: { bond: -1 } },
      result: "{ashgrove} says nothing is the most interesting thing a person can do for that long. He underlines something."
    }
  },
  {
    id: "ill_the_course",
    title: "How to Be Someone Else",
    tags: ["service", "tradecraft"],
    when: { origin: "illegal", turn: { min: 4 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The Service asks you to teach new officers how to live a cover, in a room on {west}, [[every Monday|twice a week|all winter]]. Teaching makes your name. It also puts your face in front of [[forty|thirty|sixty]] officers, and one of them is somebody else's.",
    left: {
      label: "Teach the course.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "Your students call it the best course in the building. One of them asks unusually good questions about your old street."
    },
    right: {
      label: "Send your notes instead.",
      meters: { reputation: "-m", suspicion: "-s" },
      result: "Someone else reads your notes aloud. The officers learn the method, and none of them could pick you out of a queue."
    }
  },
  {
    id: "ill_the_boy",
    title: "The Boy from Upstairs",
    tags: ["east", "bridges"],
    when: { origin: "illegal", turn: { min: 8 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { kid: { person: "eastman" }, crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "At {crossing} you see {kid}, the boy upstairs you helped with [[sums|spelling|homework]], now in Directorate uniform. He knows you too. A word could make him a source, or show the Directorate whose face to look for.",
    left: {
      label: "Say his name.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "{kid.first} blinks, then says your other name back, very quietly, like a password. A month later a postcard comes with nothing on it but a date."
    },
    right: {
      label: "Turn your back.",
      meters: { assets: "-s", trust: "+s" },
      result: "You watch the river until the exchange is done. When you turn round {kid.first} is still looking, and has started to frown."
    }
  }
]);
