// Core cards for the bottom of the ladder: Clerk and Case Officer.
// Chalk marks, dead drops, first sources, and the habits that keep you alive.
Game.pack("velden").cards([

  {
    id: "street_the_chalk_mark",
    title: "The Chalk Mark",
    tags: ["sources", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { drop: { pool: "drop" }, east: { pool: "east" } },
    background: "bg.street",
    text: "A chalk mark on a [[lamppost|bus shelter|church door]] on {east} means the drop in {drop} is full, or a child had chalk. Clearing it today risks a watcher. Waiting a week risks the source thinking you've [[quit|gone home|forgotten]].",
    left: {
      label: "Clear the drop today.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "The drop holds six frames of film and a note that says “faster, please.” A man reading a newspaper upside down watches you walk away."
    },
    right: {
      label: "Wait a week and check again.",
      meters: { suspicion: "-m", assets: "-s" },
      result: "A week later the drop is empty and the mark is washed off. Somebody cleared it. You'd like very much to know who."
    }
  },
  {
    id: "street_the_tail",
    title: "The Tail",
    tags: ["tradecraft", "east"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "The same [[gray coat|brown hat|green scarf]] has been behind you since {west}, for [[three tram changes|two bakeries|an hour]]. Losing him takes all afternoon and makes you late for a source. Ignoring him means the source meets him too.",
    left: {
      label: "Spend the afternoon losing him.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-m", reputation: "-s" },
      result: "You lose him in a department store, between the hats and the umbrellas. The source waited forty minutes and is not pleased."
    },
    right: {
      label: "Keep the meeting anyway.",
      meters: { suspicion: "+m", assets: "+s" },
      result: "The meeting goes well. Your shadow sits two tables away and orders exactly what you ordered, which seems like a message."
    }
  },
  {
    id: "street_the_bath",
    title: "The Swimming Bath",
    tags: ["sources", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "src",
    slots: { src: { person: "source" }, secret: { pool: "secret" } },
    background: "bg.street",
    text: "{src} wants a camera to photograph {secret} at {src.his} [[desk|office|ministry]]. A camera is a crime on both sides. Refusing means {src.first} keeps copying by hand, and one day {src.he}'ll be [[seen|caught|reported]].",
    left: {
      label: "Pass the camera across.",
      meters: { assets: "+l", suspicion: "+s", trust: "-s" },
      schedule: [{ card: "csq_the_second_film", in: [3, 6], chance: 0.6, carry: ["src"], note: "You gave {src.first} a camera." }],
      result: "You leave it in a locker at the swimming bath, wrapped in a towel. {src.first} takes the towel and leaves a wet one, out of politeness."
    },
    right: {
      label: "Keep it to handwriting.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "{src.first} copies two pages a week in a tiny hand. Your eyes ache reading them. Theirs, you suspect, ache more."
    }
  },
  {
    id: "street_the_landlady",
    title: "The Landlady",
    tags: ["safehouse", "money"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { lady: { person: "source" }, west: { pool: "west" } },
    background: "bg.flat",
    text: "{lady}, who rents the Service a safe flat on {west}, has noticed the visitors and [[doubled|tripled|raised]] the rent. Paying costs the station's money. Refusing means moving every meeting, and {lady.first} keeps [[a diary|notes|a list]].",
    left: {
      label: "Pay the new rent.",
      meters: { assets: "-s", trust: "+s", suspicion: "-s" },
      result: "{lady.first} counts it on the doorstep and asks after your health, warmly. The rent goes up again at Easter, warmly."
    },
    right: {
      label: "Move the meetings out.",
      meters: { suspicion: "+s", assets: "-s", reputation: "+s" },
      result: "You move to a flat over a laundry, which is louder and hotter. {lady.first} lends {lady.his} diary to a cousin at the town hall."
    }
  },
  {
    id: "street_the_border_guard",
    title: "The Guard",
    tags: ["east", "money"],
    when: { rank: { max: "case_officer" } },
    speaker: "guard",
    slots: { guard: { person: "eastman" }, crossing: { pool: "crossing" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.wall",
    text: "{guard}, a guard at {crossing}, says {sum} a month would make him [[short-sighted|forgetful|lazy]]. Paying him puts money on a man who could sell you twice. Refusing means every crossing is searched to the lining.",
    left: {
      label: "Pay him every month.",
      meters: { assets: "+m", suspicion: "+s" },
      add: { style_greedy: 1 },
      result: "{guard.first} stops looking in your boot. He starts looking at your watch, which is a good one, and asks where you bought it."
    },
    right: {
      label: "Cross like everyone else.",
      meters: { suspicion: "-m", assets: "-s" },
      result: "They search your car to the springs every time. You carry nothing across for a year, and your sources notice."
    }
  },
  {
    id: "street_the_night_duty",
    title: "Night Duty",
    tags: ["service", "radio"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.quay",
    text: "On night duty, a flash cable arrives for {vos} at [[three|four|two]] in the morning, about {east}, for her eyes only. Waking her costs you her temper. Opening it yourself breaks a rule that [[somebody always checks|Security audits|Vos wrote]].",
    left: {
      label: "Read it and act on it.",
      meters: { reputation: "+l", trust: "-m" },
      result: "You move a source out of a flat an hour before the police arrive. {vos} is grateful at breakfast and writes something in a notebook at lunch."
    },
    right: {
      label: "Wake Vos.",
      meters: { trust: "+m", reputation: "-m" },
      result: "{vos} picks up before the first ring ends, wide awake. She reads it, says “thank you,” and hangs up. It was about a source of hers. She doesn't say which."
    }
  },
  {
    id: "street_the_student",
    title: "The Student",
    tags: ["sources", "recruiting"],
    when: { rank: { max: "case_officer" } },
    speaker: "kid",
    slots: { kid: { person: "source" }, spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{kid}, a student from the East, sits across from you at {spot} and offers to help. {kid.he|cap}'s [[nineteen|twenty|eighteen]]. Recruiting {kid.him} gets you a source with years ahead. It also [[risks|bets|spends]] those years.",
    left: {
      label: "Recruit the student.",
      meters: { assets: "+m", trust: "-m" },
      result: "{kid.first} learns tradecraft fast and laughs at the codes. You give {kid.him} a cryptonym {kid.he} thinks is very funny."
    },
    right: {
      label: "Send the student home.",
      meters: { assets: "-m", suspicion: "-s", trust: "+s" },
      result: "{kid.first} goes home angry. A year later you see {kid.his} name on a list of Directorate trainees, and you think about that a lot."
    }
  },
  {
    id: "street_the_numbers",
    title: "The Numbers",
    tags: ["radio", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.night",
    text: "At [[eleven|ten|half past ten]] a [[woman's|child's|man's]] voice on the shortwave reads groups of five numbers. Tonight's are for you, and the pad is in the safe house on {west}. Going at night gets noticed. Waiting makes the message a day old.",
    left: {
      label: "Go to the safe house tonight.",
      meters: { reputation: "+m", suspicion: "+s", trust: "-m" },
      result: "The message says your source has been moved to a different ministry. It was urgent. The night porter logs you in at 00:14."
    },
    right: {
      label: "Decode it in the morning.",
      meters: { assets: "-s", trust: "+s" },
      result: "By morning the source has missed your meeting, and the message telling you to move it is twelve hours stale."
    }
  },
  {
    id: "street_the_phone",
    title: "The Telephone",
    tags: ["tradecraft", "home"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "Your telephone in the flat on {west} has started to [[click|hum|echo]] when you pick it up. Reporting it brings the technicians, and a note in your file. Ignoring it means someone hears everything, including [[what you say in your sleep|your mother|your arguments]].",
    left: {
      label: "Report it to the station.",
      meters: { trust: "+s", suspicion: "-s", reputation: "-s" },
      result: "Two technicians spend a day in your flat and find a device inside the wall. They also find your diary, and they read it."
    },
    right: {
      label: "Talk nonsense on it.",
      meters: { suspicion: "+m", reputation: "+m" },
      result: "You spend a month reading recipes down the phone to nobody. Somebody in the East now knows how you make goulash."
    }
  },
  {
    id: "street_the_wrong_room",
    title: "The Wrong Room",
    tags: ["safehouse", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { src: { person: "source" }, west: { pool: "west" } },
    background: "bg.flat",
    text: "You let yourself into the safe flat on {west} and {src} is already there, uninvited, going through the [[desk|drawers|wastebasket]]. Asking why costs you {src.his} trust. Not asking means [[moving out|a new flat|starting over]].",
    left: {
      label: "Ask what the visit was for.",
      meters: { suspicion: "-m", assets: "-s" },
      result: "{src.first} says {src.he} wanted to see if you kept notes on {src.him}. You do. {src.he|cap} doesn't come to the next meeting."
    },
    right: {
      label: "Say nothing. Move the flat.",
      add: { style_hardball: 1 },
      meters: { assets: "+s", suspicion: "+m" },
      result: "You run the meeting as if nothing happened. That night you clear the flat, and find a small microphone taped under the desk."
    }
  },
  {
    id: "street_the_language",
    title: "The Accent",
    tags: ["east", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "A [[shopkeeper|tram conductor|waiter]] on {east} hears your accent and asks, [[kindly|idly|loudly]], where you're from. A lie he can check costs you later. The truth costs you now, with three people listening.",
    left: {
      label: "Tell a lie with a town in it.",
      meters: { suspicion: "+s", reputation: "+m" },
      result: "You name a town in the south. He's from there, it turns out, and asks about the bakery by the church. You describe a bakery."
    },
    right: {
      label: "Say you're a visitor. Leave.",
      meters: { suspicion: "-m", assets: "-m" },
      result: "You leave without the bread, and without the address in the back room that the bread was going to buy you."
    }
  },
  {
    id: "street_the_registry_file",
    title: "A File You Shouldn't Read",
    tags: ["service", "registry"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { officer: { person: "officer" }, secret: { pool: "secret" } },
    background: "bg.office",
    text: "Fetching {secret} for {officer}, you find the folder beside it has {officer.his} own name on it, and it's [[thick|stamped secret|red]]. Reading it risks your [[pass|job|clearance]]. Leaving it means never knowing why.",
    left: {
      label: "Read it on the stairs.",
      meters: { reputation: "+m", trust: "-m" },
      result: "It's about money, and a woman in the East, and it ends in the middle of a sentence. You put it back crooked, and someone notices."
    },
    right: {
      label: "Leave it on the shelf.",
      meters: { trust: "+s", reputation: "-l", suspicion: "-s" },
      result: "You bring {officer.first} the right file and say nothing. Three months later {officer.he} is sent home, and you're the only one not surprised."
    }
  },
  {
    id: "street_the_parcel",
    title: "The Parcel",
    tags: ["sources", "east"],
    when: { rank: { max: "case_officer" } },
    speaker: "src",
    slots: { src: { person: "source" }, crossing: { pool: "crossing" } },
    background: "bg.station",
    text: "{src} asks you to carry a parcel to {src.his} [[sister|aunt|cousin]] in the West: [[coffee|tea|chocolate]], stockings, a letter. A favor ties {src.him} to you. It also means opening it, since you're searched at {crossing}.",
    left: {
      label: "Carry it. Open it first.",
      meters: { assets: "+m", trust: "-s", suspicion: "+s" },
      result: "The parcel holds stockings and a letter that says, in a simple code, that you can be trusted. You reseal it neatly."
    },
    right: {
      label: "Say it's against the rules.",
      meters: { assets: "-s", trust: "+s", suspicion: "-s" },
      result: "{src.first} nods and takes the parcel back. Next meeting, {src.he} brings less, and looks at you like a customs officer."
    }
  },
  {
    id: "street_the_zoo_fence",
    title: "The Hole in the Fence",
    tags: ["tradecraft", "east"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.park",
    text: "There's a hole in the zoo fence where West meets East, behind the [[camels|bears|llamas]]. It's the [[quickest|quietest|cheapest]] way across, and the keepers are paid. It comes out near {east}. Getting caught in it saves the Directorate a trial.",
    left: {
      label: "Go through the fence.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "You crawl through after closing. An animal watches the whole operation with contempt. You're on the other side by six."
    },
    right: {
      label: "Use the checkpoint.",
      meters: { suspicion: "-m", reputation: "-m" },
      result: "Two hours in the queue at the checkpoint. The source gives up and goes home. The animals, presumably, are also unimpressed."
    }
  },
  {
    id: "street_kovac_asks",
    title: "A Body in the Park",
    tags: ["police", "west"],
    when: { rank: { max: "case_officer" } },
    speaker: "kovac",
    slots: { spot: { pool: "spot" } },
    background: "bg.park",
    text: "{kovac} has a dead man found near {spot} with a Service number in his [[shoe|hatband|wallet]]. He'd like to know whose it is. Telling him helps the police and hurts the station. Refusing keeps the station clean and makes {kovac} curious.",
    left: {
      label: "Tell him it's yours.",
      meters: { trust: "-l", suspicion: "+s", reputation: "+s" },
      cast: { kovac: { bond: 1 } },
      result: "{kovac} writes it down and closes his notebook. “Then I'll stop looking,” he says, and you believe him, mostly."
    },
    right: {
      label: "Say you've never seen it.",
      meters: { trust: "+s", suspicion: "+s", reputation: "-s" },
      cast: { kovac: { bond: -1 } },
      result: "{kovac} nods as if he expected that. A week later a policeman starts eating his lunch outside your building."
    }
  },
  {
    id: "street_the_reporter",
    title: "The Reporter",
    tags: ["press", "west"],
    when: { rank: { max: "case_officer" } },
    speaker: "lotte",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{lotte} sits down at your table at {spot}, uninvited. She has a list of [[diplomats|attachés|trade delegates]] who aren't, and your name is near the [[bottom|middle|top]]. Denying it costs her trust. Confirming it costs you your cover.",
    left: {
      label: "Deny it, politely.",
      meters: { suspicion: "+s", reputation: "-m" },
      cast: { lotte: { bond: -1, remember: "lied_to_her" } },
      result: "{lotte} writes down “denied, politely” and underlines “politely.” Your name stays on her list, a line higher."
    },
    right: {
      label: "Trade her something true.",
      meters: { suspicion: "-m", trust: "-m" },
      cast: { lotte: { bond: 1 } },
      result: "You give her a Directorate officer's name instead. She crosses yours off, slowly. The station wonders where her story came from."
    }
  },
  {
    id: "street_the_frieda_tab",
    title: "The Tab",
    tags: ["cafe", "money"],
    when: { rank: { max: "case_officer" } },
    speaker: "frieda",
    slots: { cover: { pool: "cover" } },
    background: "bg.cafe",
    text: "{frieda} slides your tab across. You've met sources at her corner table for [[a year|two years|eighteen months]]. Paying it costs [[a month|a season|half a season]]'s allowance. Leaving it, she decides who sits by you. She knows you're no {cover}.",
    left: {
      label: "Settle the tab in full.",
      meters: { assets: "-m", trust: "+s" },
      cast: { frieda: { bond: 1, remember: "kept_her_out" } },
      result: "{frieda} counts it, folds it, and moves your table a meter further from the window, which is a better present than it sounds."
    },
    right: {
      label: "Pay her later.",
      meters: { assets: "+m", suspicion: "+m" },
      cast: { frieda: { bond: -1, remember: "the_tab" } },
      result: "{frieda} shrugs. The next week a man from the East sits at the table beside yours, and she brings him his coffee first."
    }
  },
  {
    id: "street_the_waste_basket",
    title: "The Waste Basket",
    tags: ["service", "registry"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The burn bag in your office hasn't been collected for [[a week|ten days|a fortnight]], and the cleaner is new. Burning it alone breaks the two-signature rule. Waiting leaves carbons of {secret} beside a stranger with a [[mop|bucket|trolley]].",
    left: {
      label: "Burn it yourself.",
      meters: { suspicion: "-m", trust: "-s" },
      result: "You burn it in the courtyard incinerator, alone, at seven in the morning. A security officer watches from a window and writes down the time."
    },
    right: {
      label: "Wait for the collection.",
      meters: { trust: "+l", suspicion: "+s" },
      result: "The collection comes on Friday. The cleaner left on Thursday, without notice, for a job nobody can find a record of."
    }
  },
  {
    id: "street_the_signal",
    title: "The Curtain",
    tags: ["sources", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.night",
    text: "{src}'s signal is a [[curtain|blind|shutter]] half drawn on {east}. Tonight it's fully drawn: danger, or a draft. Going up costs you the risk of a trap. Staying away costs {src.first} the one person who might help.",
    left: {
      label: "Go up to the flat.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "{src.first} answers in a dressing gown. There was a draft. {src.he|cap} makes you tea, and you drink it, and you both laugh too long."
    },
    right: {
      label: "Walk on by.",
      add: { style_quiet: 1 },
      meters: { suspicion: "-m", assets: "-s" },
      result: "You walk past twice and go home. The window stays covered for a week. Then it's dressed differently, by someone else."
    }
  },
  {
    id: "street_the_photograph",
    title: "Holiday Snaps",
    tags: ["home", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "An envelope under your door on {west}: [[holiday|garden|school]] photographs of your family, taken by a stranger, last [[summer|spring|year]]. Reporting it means the Service moves your family. Keeping quiet means waiting for the stranger.",
    left: {
      label: "Wait for the stranger.",
      meters: { suspicion: "+m", reputation: "+m" },
      result: "The stranger never writes. That's somehow worse. You check the post every morning for a year, and so does someone else."
    },
    right: {
      label: "Report it. Move them.",
      meters: { trust: "+m", assets: "-s", suspicion: "-s" },
      result: "Your family is moved to a town they've never heard of, with new names that don't suit them. Your mother writes every week to ask why."
    }
  }
]);
