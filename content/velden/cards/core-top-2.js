// More core cards for the top of the ladder: Station Chief and Chief.
// Allies, ministers, tunnels, honours, and the price of having been right.
Game.pack("velden").cards([

  {
    id: "top_the_allied_service",
    title: "Our Friends",
    tags: ["capital", "service"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "An allied service offers {secret} in exchange for [[your best source's name|a look at your files|a joint team]]. Their [[security|record|last joint team]] is poor. Trading gets you the prize. Refusing sours the alliance for years.",
    left: {
      label: "Refuse the trade.",
      add: { style_quiet: 1 },
      meters: { reputation: "-m", suspicion: "-m" },
      result: "They take it badly, and politely. The next time they hear of something useful to you, they don't mention it."
    },
    right: {
      label: "Make the trade.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "The prize is real. Within a year the Directorate knows something it could only have learned from your allies' files."
    }
  },
  {
    id: "top_the_tunnel",
    title: "The Tunnel",
    tags: ["tradecraft", "east"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.wall",
    text: "Engineers propose a tunnel under the wall to tap the cables on {east}: [[two|three|four]] hundred meters, [[a year|eighteen months|two winters]] of digging. Approving costs a fortune. Refusing leaves the cables to someone else.",
    left: {
      label: "Turn the tunnel down.",
      meters: { reputation: "-s", assets: "+m" },
      result: "An allied service builds it instead, and lets you read the take a week late, with the best parts removed."
    },
    right: {
      label: "Approve the tunnel.",
      add: { style_greedy: 1 },
      meters: { assets: "+l", suspicion: "+s", trust: "-s" },
      result: "It works for eleven months. Then a Directorate repair crew digs down, very slowly, as if they'd known where to look."
    }
  },
  {
    id: "top_the_leak_inquiry",
    title: "The Inquiry",
    tags: ["capital", "press"],
    when: { rank: { min: "station_chief" } },
    speaker: "committee",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "{secret} turned up in a [[newspaper|minister's speech|foreign magazine]], and the Committee wants [[a name|a head|someone]] by Friday. Naming a junior officer ends it. Taking the blame yourself costs your standing.",
    left: {
      label: "Name a junior officer.",
      meters: { reputation: "+m", trust: "-m" },
      result: "The officer resigns. The leak goes on. Everyone at the station now knows exactly how far up the line you'll stand."
    },
    right: {
      label: "Take the blame yourself.",
      meters: { reputation: "-m", trust: "+m" },
      result: "You sit before the Committee for an afternoon and say you're responsible. Your officers never forget it, and neither does the Committee."
    }
  },
  {
    id: "top_the_pension",
    title: "An Old Source",
    tags: ["sources", "east"],
    when: { rank: { min: "station_chief" } },
    speaker: "src",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.park",
    text: "{src}, who spied for you on {east} for [[twenty|fifteen|eighteen]] years, is retiring and wants a [[pension|flat in the west|passport]]. Paying it costs a year of budget. Refusing tells every source what you're worth.",
    left: {
      label: "Pay the old source.",
      meters: { assets: "-m", trust: "+s", reputation: "+m" },
      result: "{src.first} comes west and lives above a bakery. Three new sources ask about {src.him} by name, approvingly."
    },
    right: {
      label: "Refuse the request.",
      meters: { assets: "+s", reputation: "-m" },
      result: "{src.first} stays east and goes quiet. The story spreads, the way stories do, to every source you have."
    }
  },
  {
    id: "top_the_ministers_son",
    title: "The Minister's Son",
    tags: ["capital", "recruiting"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.office",
    text: "A minister's son wants to join the Service, posing as {cover}. He's [[lazy|loud|charming]] and [[indiscreet|vain|bored]]. Taking him wins a friend in the cabinet. Turning him down angers the man who signs your budget.",
    left: {
      label: "Turn the son down.",
      add: { style_quiet: 1 },
      meters: { trust: "-s", suspicion: "-m" },
      result: "The minister thanks you in a voice that means the opposite. Your budget request comes back with questions."
    },
    right: {
      label: "Take the son on.",
      meters: { trust: "+m", suspicion: "+s" },
      result: "He's posted to a quiet desk, where he talks about his work at every dinner in the capital, in detail."
    }
  },
  {
    id: "top_the_budget_war",
    title: "Ten Percent",
    tags: ["capital", "service"],
    when: { rank: { min: "station_chief" } },
    speaker: "committee",
    slots: { west: { pool: "west" } },
    background: "bg.ministry",
    text: "The Committee cuts [[ten|twelve|fifteen]] percent and asks what you'll close: the flat on {west} or the [[radio room|watchers|training school]]. Closing the flat costs the sources. Fighting the cut costs you favor.",
    left: {
      label: "Close the flat.",
      meters: { assets: "-m", trust: "+s" },
      result: "You close it. Four sources lose the only room where they ever felt safe, and two of them stop coming over."
    },
    right: {
      label: "Fight the cut in committee.",
      meters: { trust: "-m", reputation: "+m", assets: "-s" },
      result: "You win half of it back, after a long afternoon. The chairman remembers the afternoon better than the money."
    }
  },
  {
    id: "top_the_double_offer",
    title: "A Second Paymaster",
    tags: ["sources", "tradecraft"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Your best double agent says the Directorate now wants him to [[watch you|report on you|recruit you]], and they're paying [[double|more|well]]. Playing along feeds them chosen truths, like {secret}. Pulling him out ends the game.",
    left: {
      label: "Pull him out of the game.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-m" },
      result: "He comes west, relieved. The Directorate sends a polite note through channels asking where their man has gone."
    },
    right: {
      label: "Feed them chosen truths.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "You hand over one true thing a month. The Directorate starts to trust him, and you start to wonder which side he's on."
    }
  },
  {
    id: "top_the_hotel",
    title: "The Hotel",
    tags: ["tradecraft", "capital"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "An Eastern delegation is booked into a hotel on {west} for [[a week|the talks|ten days]]. Wiring the rooms takes [[a night|two nights|one weekend]] and the manager's silence. Leaving them alone leaves the talks to the diplomats.",
    left: {
      label: "Wire the rooms.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "You hear the head of the delegation phone his wife every night. On the last night he tells her he's being listened to."
    },
    right: {
      label: "Leave the rooms alone.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "The talks go nowhere. An allied service had wired the same hotel, and thanks you for being so restrained."
    }
  },
  {
    id: "top_the_trade_deal",
    title: "Machine Tools",
    tags: ["capital", "east"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.ministry",
    text: "The capital is selling machine tools to a factory on {east}. The [[engineers|fitters|salesmen]] who install them could [[look around|carry a camera|ask questions]]. Using them risks the deal. Not using them wastes a door.",
    left: {
      label: "Send a camera with them.",
      meters: { assets: "+m", trust: "-s", suspicion: "+s" },
      result: "One of them comes back with photographs of the whole floor. Another is held for a week and comes back very quiet."
    },
    right: {
      label: "Keep the crew clean.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "The tools are installed without incident. The factory makes tank parts with them, as you'd suspected."
    }
  },
  {
    id: "top_the_honours",
    title: "The Honours List",
    tags: ["capital", "home"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.home",
    text: "You're on the [[New Year|birthday|spring]] honours list, as a [[clerk|consultant|civil servant]] at an office on {west}. Accepting puts your face in the papers. Declining offends the palace and puzzles your friends.",
    left: {
      label: "Decline the honour.",
      add: { style_quiet: 1 },
      meters: { reputation: "-m", suspicion: "-m" },
      result: "You write a polite note. The palace files it. Your mother never understands, and says so every Christmas."
    },
    right: {
      label: "Accept the honour.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "The photograph is small, page eleven. Within a month a Directorate analyst has pinned it to a wall."
    }
  },
  {
    id: "top_the_portrait",
    title: "The Portrait",
    tags: ["service", "capital"],
    when: { rank: { min: "chief" } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.office",
    text: "Tradition says the Chief sits for a portrait for [[the long corridor|the library|the stairs]], [[ten|twelve|six]] sittings at {spot}. Sitting costs time you don't have. Refusing breaks a tradition the old men love.",
    left: {
      label: "Refuse the sittings.",
      add: { style_greedy: 1 },
      meters: { trust: "-m", assets: "+s" },
      result: "The corridor gets a photograph instead. The old men look at it every morning on their way in, and sniff."
    },
    right: {
      label: "Sit for the portrait.",
      meters: { trust: "+m", assets: "-m" },
      result: "The painter is slow and talkative. You miss two meetings that mattered, and the portrait makes you look kind."
    }
  },
  {
    id: "top_the_bad_news",
    title: "Bad News",
    tags: ["capital", "sources"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.ministry",
    text: "Your sources say the East will [[test a missile|close the river|move tanks]] in [[spring|a month|weeks]], citing {secret}. The cabinet doesn't want to hear it. Pressing it costs you favor. Softening it costs the truth.",
    left: {
      label: "Soften the warning.",
      meters: { trust: "+m", reputation: "-m" },
      result: "The cabinet reads it calmly. Then it happens, and someone finds your first draft, which was not soft."
    },
    right: {
      label: "Press it on the cabinet.",
      meters: { reputation: "+m", trust: "-s" },
      result: "You carry it in yourself. The cabinet calls it alarmist. Afterward they call it foresight, and forget who wrote it."
    }
  },
  {
    id: "top_the_cleanup",
    title: "Housekeeping",
    tags: ["registry", "service"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The registry is full: [[forty|sixty|ninety]] years of files, including your predecessors' mistakes, and one on {secret} that [[names you|mentions you|you wrote]]. Shredding is legal and permanent. Keeping means somebody reads it.",
    left: {
      label: "Keep every file.",
      meters: { suspicion: "+m", trust: "+m" },
      result: "The files stay. A young historian finds yours in forty years, and writes about it, kindly, and at length."
    },
    right: {
      label: "Shred the old files.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-m", trust: "-m" },
      result: "Six vans take it away. The Committee asks, a year later, for a file that no longer exists, and asks who decided."
    }
  },
  {
    id: "top_the_deputy",
    title: "The Deputy",
    tags: ["service", "capital"],
    when: { rank: { min: "station_chief" } },
    speaker: "officer",
    slots: { officer: { person: "officer" }, west: { pool: "west" } },
    background: "bg.office",
    text: "{officer}, your deputy on {west}, is [[brilliant|ambitious|tireless]] and has started taking meetings with the capital [[without you|before you|over your head]]. Reining {officer.him} in costs your best officer. Letting go grows a rival.",
    left: {
      label: "Let {officer.first} run.",
      meters: { reputation: "-m", assets: "+s" },
      result: "{officer.first} does brilliantly, and gets credit, and is offered your job, informally, at a dinner you aren't at."
    },
    right: {
      label: "Rein {officer.first} in.",
      meters: { reputation: "+m", assets: "-m" },
      result: "{officer.first} takes it with a smile and a transfer request. The station runs a little slower without {officer.him}."
    }
  },
  {
    id: "top_the_premiere",
    title: "The Film",
    tags: ["press", "capital"],
    when: { rank: { min: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "A spy film opens on {west}, and the villain is [[plainly you|a lot like you|you, with a beard]]. The [[producer|writer|director]] was a source once. Pulling his funding makes an enemy who talks. Laughing it off lets the city laugh.",
    left: {
      label: "Laugh it off.",
      meters: { reputation: "-s", suspicion: "+s" },
      result: "You go to the premiere and applaud. The newspapers print a photograph of you applauding, which is worse."
    },
    right: {
      label: "Quietly pull his funding.",
      meters: { reputation: "+m", trust: "-s" },
      result: "The sequel is never made. He tells everyone why, at every party, for the rest of his life."
    }
  }
]);
