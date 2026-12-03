// The Correspondent's own cards (DESIGN.md 24.4). Two salaries, one rival, and the
// series that names the Service, which leads to The Byline. Too much attention from
// the Directorate leads to Expelled.
Game.pack("velden").cards([

  {
    id: "corr_the_series",
    title: "A Series on Spies",
    tags: ["press", "service"],
    when: { origin: "correspondent", flags: { has: ["corr_scoop"] }, since: { corr_scoop: { min: 4 } } },
    weight: 35,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "Your editor wants a series on Velden's spies, with your name on it and [[a raise|a column|a corner office]] to go with it. Writing it makes your name. It also means writing about the people you drink with on {west}, and [[one of them|both of your employers|your other employer]].",
    left: {
      label: "Agree to the series.",
      meters: { reputation: "+m", trust: "-m" },
      set: ["corr_series"],
      result: "Part one runs on a Monday, about a safe flat you have never been to. {vos} reads it in her car outside your building."
    },
    right: {
      label: "Say there's no story.",
      meters: { reputation: "-m", trust: "+s" },
      clear: ["corr_scoop"],
      result: "Your editor sends the series to a younger man, who gets it all wrong and wins a prize for it."
    }
  },
  {
    id: "corr_part_four",
    title: "Part Four",
    tags: ["press", "mole"],
    when: { origin: "correspondent", flags: { has: ["corr_series"] }, since: { corr_series: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "vos",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "Part four of your series names the Service's station on {west}, and {vos} has read it before your editor has. Running it is the best thing you'll [[ever write|write this decade|ever file]]. Killing it means telling your editor you lost your nerve.",
    left: {
      label: "Run part four.",
      meters: { reputation: "+m", trust: "-m" },
      end: "the_byline",
      result: "The paper sells out by noon. By evening two men from the Weber Quay are sitting on your stairs, very politely, with nowhere else to be."
    },
    right: {
      label: "Kill part four.",
      meters: { reputation: "-m", trust: "+m" },
      clear: ["corr_series"],
      result: "Your editor runs a crossword in the space. {vos} sends a card with two words on it, which from her is a speech."
    }
  },
  {
    id: "corr_the_missing_page",
    title: "The Missing Page",
    tags: ["press", "bridges"],
    when: { origin: "correspondent" },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "At {crossing} an East guard keeps your press card for [[an hour|forty minutes|the afternoon]] and hands it back with a page torn from your notebook. Writing about it protects other reporters. It also tells the Directorate you know [[which page|what was on it|why they took it]].",
    left: {
      label: "Write about it.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "Your column runs under the headline “The Missing Page.” Three other papers pick it up. The next guard looks at you longer."
    },
    right: {
      label: "Rewrite the page from memory.",
      meters: { suspicion: "-m", reputation: "-s" },
      result: "You rewrite it on the tram, nearly word for word. The bit you can't remember is the bit you needed."
    }
  },
  {
    id: "corr_the_rival",
    title: "The Same Story",
    tags: ["press", "rivals"],
    when: { origin: "correspondent", turn: { min: 3 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "lotte",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{lotte} has the same story you do, a day behind, and asks at {spot} whether you'd share a byline. Sharing makes a friend. Racing her to print [[wins you the scoop|beats her by a day|wins the front page]] and loses the friend.",
    left: {
      label: "Share the byline.",
      meters: { reputation: "-s", assets: "+s", suspicion: "+s" },
      cast: { lotte: { bond: 1 } },
      result: "Both names, in alphabetical order, which puts hers first. She buys the drinks, and starts sharing her sources too."
    },
    right: {
      label: "Race her to print.",
      meters: { reputation: "+m", assets: "-s" },
      cast: { lotte: { bond: -1 } },
      result: "You win by six hours. {lotte} sends a telegram of congratulations, and stops telling you anything at all."
    }
  },
  {
    id: "corr_the_interview",
    title: "On the Record",
    tags: ["press", "east"],
    when: { origin: "correspondent", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { man: { person: "east" } },
    background: "bg.ministry",
    text: "The Directorate offers you an interview with {man}, a deputy minister, [[the first ever|on the record|with no question refused]]. The Service wants one question of its own slipped in. Asking it draws suspicion. Refusing costs the Service's trust.",
    left: {
      label: "Ask the Service's question.",
      meters: { trust: "+m", suspicion: "+m" },
      result: "{man.first} answers it smoothly, then asks you, off the record, who wrote it. You say your editor. {man.he|cap} smiles."
    },
    right: {
      label: "Ask only your own questions.",
      meters: { reputation: "+m", trust: "-m" },
      result: "The interview is reprinted in eleven countries. The Service reads it twice, looking for the question that isn't there."
    }
  },
  {
    id: "corr_the_tip",
    title: "An Hour's Warning",
    tags: ["press", "police"],
    when: { origin: "correspondent", turn: { min: 4 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "kovac",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "{kovac} tips you off to a police [[raid|search|arrest]] on {west} tonight, an hour before it happens. Printing it first makes your name. Warning the Service first saves its safe flat there, and shows {kovac} where your other salary comes from.",
    left: {
      label: "Warn the Service first.",
      meters: { trust: "+m", reputation: "-s" },
      cast: { kovac: { bond: -1 } },
      result: "The safe flat is empty when the police arrive. {kovac} looks round it, then at you, and writes something in his notebook."
    },
    right: {
      label: "Print it first.",
      meters: { reputation: "+m", trust: "-m" },
      cast: { kovac: { bond: 1 } },
      result: "Your story is on the street before the police are. {kovac} buys a copy, reads it, and nods, as if you'd passed a test."
    }
  }
]);
