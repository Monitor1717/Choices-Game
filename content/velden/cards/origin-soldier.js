// The Soldier's own cards (DESIGN.md 24.4). Army habits in a trade that punishes them,
// the corporal on the towers, and the night you go through the wire yourself, which
// leads to Blue on Blue. Running out of sources leads to Back to the Regiment.
Game.pack("velden").cards([

  {
    id: "sol_the_motorbike",
    title: "The Motorbike",
    tags: ["sources", "east"],
    when: { origin: "soldier", flags: { has: ["soldier_corporal"] }, turn: { min: 4 } },
    weight: 30,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.wall",
    text: "Your corporal on {east} has bought the [[red|new|loudest]] motorbike in town with your money, and rides it past the barracks [[every evening|on Sundays|at lunch]]. Telling him to sell it costs his goodwill. Leaving it costs you the corporal, sooner or later.",
    left: {
      label: "Make him sell it.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "He sells it at a loss and sulks for a month. His rotas get shorter. His sergeant stops asking where the money came from."
    },
    right: {
      label: "Let him ride.",
      meters: { assets: "+s", suspicion: "+m" },
      clear: ["soldier_corporal"],
      result: "He rides it until the spring, when two men in leather coats ask him about it. He's posted to the far border, and his rotas stop."
    }
  },
  {
    id: "sol_the_salute",
    title: "Habit",
    tags: ["tradecraft", "east"],
    when: { origin: "soldier" },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "At {spot} an East officer walks in and you're [[halfway out of your chair|on your feet|reaching for your cap]] before you catch yourself. Two people [[noticed|saw it|are staring]]. Leaving now looks guilty. Staying means sitting under their eyes.",
    left: {
      label: "Leave, calmly.",
      meters: { suspicion: "-m", assets: "-l" },
      result: "You leave a tip, a newspaper, and a source who'd been waiting twenty minutes to talk to you."
    },
    right: {
      label: "Stay and finish your coffee.",
      meters: { suspicion: "+s", reputation: "+m" },
      result: "You finish it slowly. The officer finishes his first and leaves without looking at you once. That's how you know he saw."
    }
  },
  {
    id: "sol_the_towers",
    title: "Three Years of Towers",
    tags: ["tradecraft", "bridges"],
    when: { origin: "soldier", turn: { min: 6 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "You spent three years watching the guard towers by {crossing}, and you know their blind minute at [[two in the morning|the shift change|dawn]]. Sharing it makes the Service's crossings safer. It also tells the [[Service|station|desk]] what the army never did.",
    left: {
      label: "Write it all down.",
      meters: { reputation: "+s", trust: "-m" },
      result: "Your notes go to the crossings desk and become the Service's bible. The army asks, coldly, why it was never told."
    },
    right: {
      label: "Keep it for your own use.",
      meters: { assets: "+s", suspicion: "+s", trust: "-s" },
      set: ["sol_blind_minute"],
      result: "You keep the blind minute to yourself, and use it twice in a year. Each time you count the seconds out loud, like a drill."
    }
  },
  {
    id: "sol_the_wire",
    title: "The Wire",
    tags: ["bridges", "sources"],
    when: { origin: "soldier", flags: { has: ["sol_blind_minute"] }, since: { sol_blind_minute: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.night",
    text: "{src} is blown and hiding in a cellar on {east}. The exfiltration team needs [[a week|ten days|two weeks]]; the police need a day. Going through the wire yourself is fast. It's also nobody's plan but yours.",
    left: {
      label: "Go through the wire yourself.",
      meters: { reputation: "+l", trust: "-s" },
      end: "blue_on_blue",
      result: "You count the blind minute and go. {src.first} comes back through the wire behind you, alive. The flashlight on the Western side is the last thing you see."
    },
    right: {
      label: "Wait for the proper team.",
      meters: { assets: "-l", trust: "+m" },
      clear: ["sol_blind_minute"],
      result: "The team goes in on the eighth night and finds the cellar empty. {src.first} turns up a year later, in a newspaper photograph of a trial."
    }
  },
  {
    id: "sol_the_old_friend",
    title: "The Regiment Calls",
    tags: ["home", "service"],
    when: { origin: "soldier", turn: { min: 10 } },
    weight: 25,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { pal: { person: "officer" }, west: { pool: "west" } },
    background: "bg.cafe",
    text: "{pal}, from your old regiment, buys you a beer on {west} and offers you a [[company|battalion staff job|posting]] back home, with a pension and no lying. Saying yes ends your time in the Service. Saying no ends the offer for good.",
    left: {
      label: "Say no. Stay in Velden.",
      meters: { trust: "+s", reputation: "-s" },
      result: "{pal.first} shakes your hand and says you've changed. You buy the next round, and don't say how much."
    },
    right: {
      label: "Ask for time.",
      meters: { trust: "-m", reputation: "+s" },
      result: "You ask for a month. {pal.first} tells the regiment you're thinking about it. The Service hears it from the regiment before it hears it from you."
    }
  },
  {
    id: "sol_the_range",
    title: "The Range",
    tags: ["service", "tradecraft"],
    when: { origin: "soldier", turn: { min: 3 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "You still go to the police range on {west} [[every Saturday|twice a month|on Sundays]] to keep your hand in. The Service says officers who carry get used to carrying. Giving it up costs you your [[nerve|edge|calm]]. Keeping it gets noticed.",
    left: {
      label: "Give up the range.",
      meters: { reputation: "-s", suspicion: "-m", trust: "+s" },
      result: "You stop going. Your hands find other things to do: pens, keys, the edge of the table at meetings."
    },
    right: {
      label: "Keep shooting.",
      meters: { reputation: "+s", suspicion: "+m" },
      add: { style_hardball: 1 },
      result: "Your scores are the best on the range. A man from the East who shoots on the next lane is very interested in your scores."
    }
  }
]);
