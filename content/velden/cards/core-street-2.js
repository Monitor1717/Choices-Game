// More core cards for the bottom of the ladder: Clerk and Case Officer.
// Cover jobs, landladies, darkrooms, and the small habits that get people caught.
Game.pack("velden").cards([

  {
    id: "street_the_cover_job",
    title: "Day Job",
    tags: ["tradecraft", "service"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.office",
    text: "Your cover as {cover} comes with a real boss, who wants you at [[a trade fair|a sales week|an audit]] for [[five days|a fortnight|ten days]]. Going loses a week of meetings. Skipping it makes the cover look thin.",
    left: {
      label: "Go to the fair.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-s" },
      result: "You spend the week shaking hands and sell, to your own surprise, a great deal. Two sources wait at empty benches."
    },
    right: {
      label: "Plead illness and skip it.",
      meters: { suspicion: "+s", assets: "+m" },
      result: "Your boss sends flowers and a doctor. The doctor finds you perfectly well, and says so, to your boss."
    }
  },
  {
    id: "street_the_nosy_landlady",
    title: "The Landlady",
    tags: ["home", "police"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "Your landlady on {west} has started [[dusting your desk|airing your room|checking your post]], [[every day|twice a week|while you're out]]. Moving costs a month's rent and a cover story. Staying lets her keep looking.",
    left: {
      label: "Move out this month.",
      add: { style_quiet: 1 },
      meters: { reputation: "-s", suspicion: "-m" },
      result: "You move to a room over a bakery. It's warm, and it smells of bread, and you're the only tenant, which is the point."
    },
    right: {
      label: "Stay and lock the desk.",
      meters: { suspicion: "+m", trust: "+s" },
      result: "She finds the locked drawer very interesting, and mentions it to her nephew, who is a policeman."
    }
  },
  {
    id: "street_the_darkroom",
    title: "The Darkroom",
    tags: ["tradecraft", "safehouse"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.flat",
    text: "Developing the film of {secret} at home takes [[a night|three hours|till dawn]] and smells of [[vinegar|fixer|chemicals]] for days. The station darkroom is safe and logs every roll. Home is quick and leaves a smell.",
    left: {
      label: "Use the station darkroom.",
      meters: { trust: "+m", assets: "-s" },
      result: "The technician logs it and shows it to his supervisor, who shows it to somebody who wants to run your source himself."
    },
    right: {
      label: "Develop it at home.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "The prints are sharp. Your neighbor asks the next morning whether you've started a little business."
    }
  },
  {
    id: "street_the_chess_club",
    title: "Chess",
    tags: ["recruiting", "cafe"],
    when: { rank: { max: "case_officer" } },
    speaker: "src",
    slots: { src: { person: "source" }, spot: { pool: "spot" } },
    background: "bg.park",
    text: "{src} plays chess at {spot} every [[Tuesday|Sunday|evening]], and works in a [[ministry|power station|rail office]] over the wall. Losing on purpose for a month builds a friend. Winning is quicker, and {src.he} hates losing.",
    left: {
      label: "Lose on purpose for a month.",
      meters: { assets: "+m", reputation: "-s" },
      result: "You lose eleven games, some of them very convincingly. On the twelfth, {src.first} offers to buy you a drink."
    },
    right: {
      label: "Play to win.",
      meters: { reputation: "+m", assets: "-m" },
      result: "You win in nineteen moves. {src.first} shakes your hand, packs up, and starts playing on Thursdays instead."
    }
  },
  {
    id: "street_the_dog",
    title: "The Dog",
    tags: ["tradecraft", "sources"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { drop: { pool: "drop" } },
    background: "bg.street",
    text: "A [[large|stray|very old]] dog has decided that {drop} is his, and [[barks|growls|howls]] at anyone who reaches for it. Moving the drop costs a month of signals. Feeding him costs a little every week.",
    left: {
      label: "Move the drop.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "You pick a new drop and pass the word. One source never gets it, and goes on leaving notes for the dog."
    },
    right: {
      label: "Feed the dog.",
      add: { style_hardball: 1 },
      meters: { suspicion: "+s", reputation: "+m", assets: "-s" },
      result: "You bring sausage every Thursday. The dog adores you, and follows you to the tram, where a watcher writes it down."
    }
  },
  {
    id: "street_the_typewriter",
    title: "The Typewriter",
    tags: ["registry", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Your report on {secret} was typed on a machine with a [[crooked e|dropped t|faint r]], and so was a letter the East [[found|seized|printed]]. Replacing it needs a form. Keeping it keeps your fingerprint on every page.",
    left: {
      label: "File for a new machine.",
      meters: { trust: "-s", suspicion: "-m" },
      result: "The form takes a month and asks why. You write “wear,” and somebody upstairs underlines it twice."
    },
    right: {
      label: "Keep the old machine.",
      add: { style_hardball: 1 },
      meters: { suspicion: "+s", assets: "+s" },
      result: "You go on typing. Somewhere over the wall a man with a magnifying glass is very pleased with himself."
    }
  },
  {
    id: "street_the_choir",
    title: "The Choir",
    tags: ["recruiting", "east"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.church",
    text: "A church choir from {east} sings in the west for [[one night|a weekend|Easter]], and one tenor keeps [[looking at you|missing his cue|glancing at the door]]. Approaching him risks the minder. Letting it go wastes a chance.",
    left: {
      label: "Let him go home.",
      meters: { assets: "-s", reputation: "-s" },
      result: "The choir goes home. A month later a letter comes for the church, asking if the gentleman in the third row is still interested."
    },
    right: {
      label: "Speak to him at the interval.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "He talks fast, about his brother. The minder appears with two cups of tea and listens with great interest."
    }
  },
  {
    id: "street_the_bicycle",
    title: "The Courier",
    tags: ["tradecraft", "city"],
    when: { rank: { max: "case_officer" } },
    speaker: "kid",
    slots: { kid: { person: "source" }, west: { pool: "west" } },
    background: "bg.street",
    text: "{kid}, a [[student|baker's boy|paper boy]] on {west}, carries envelopes for you by bicycle, [[cheap|fast|cheerfully]]. Paying {kid.him} more buys loyalty and questions. Using the post is slower and anonymous.",
    left: {
      label: "Switch to the post.",
      add: { style_quiet: 1 },
      meters: { assets: "-s", suspicion: "-s" },
      result: "{kid.first} is hurt, then bored, then working for a man who sells cigarettes from a suitcase."
    },
    right: {
      label: "Pay {kid.him} more.",
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "{kid.first} is delighted, and buys a better bicycle, and tells everyone it came from a friend in the government."
    }
  },
  {
    id: "street_the_black_market",
    title: "Coffee",
    tags: ["sources", "police"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.street",
    text: "Real coffee is the best currency on {east}, and your sources want [[a kilo|two kilos|a sack]] a [[month|fortnight|season]]. Smuggling it over is a crime on both sides. Paying in marks pays less.",
    left: {
      label: "Smuggle the coffee.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "You carry it in a diplomatic bag under a pile of trade reports. The whole checkpoint can smell it."
    },
    right: {
      label: "Pay in marks.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "They take the marks. Their reports get shorter, and one of them starts selling his marks for coffee."
    }
  },
  {
    id: "street_the_dialect_class",
    title: "Lessons",
    tags: ["service", "recruiting"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "The Service will teach you the East's dialect, [[nights|weekends|mornings]] at {spot}, for [[six months|a year|two terms]]. Signing up costs your evenings and your sources. Skipping it keeps your accent loud.",
    left: {
      label: "Sign up for the lessons.",
      meters: { assets: "-m", reputation: "+s" },
      result: "Your teacher is a defector with a beautiful voice. By spring you can order soup like a man from the East."
    },
    right: {
      label: "Keep your evenings.",
      meters: { assets: "+m", reputation: "-s" },
      result: "You keep your sources. At a checkpoint in June a guard hears your vowels and smiles, slowly."
    }
  },
  {
    id: "street_the_stolen_coat",
    title: "The Coat",
    tags: ["tradecraft", "cafe"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "Someone took your coat at {spot}, with [[a meeting time|a phone number|a key]] in the [[lining|pocket|cuff]]. Reporting it to the police puts your name on a form. Saying nothing leaves the key loose.",
    left: {
      label: "Say nothing and change the lock.",
      meters: { assets: "-m", trust: "-s" },
      result: "You change the lock and the meeting place. The coat turns up a month later on a man at the zoo, who waves."
    },
    right: {
      label: "Report it to the police.",
      add: { style_hardball: 1 },
      meters: { suspicion: "+s", assets: "+m" },
      result: "The police find it in a day, in a pawnshop. The detective goes through every pocket with great care before he gives it back."
    }
  },
  {
    id: "street_the_new_partner",
    title: "A Partner",
    tags: ["service", "tradecraft"],
    when: { rank: { min: "case_officer", max: "case_officer" } },
    speaker: "officer",
    slots: { officer: { person: "officer" }, east: { pool: "east" } },
    background: "bg.quay",
    text: "{officer}, new from training, is assigned to your network on {east}. {officer.he|cap} [[talks a lot|takes notes|asks why]], [[loudly|in public|on trams]]. Training {officer.him} takes months. Sending {officer.him} back costs you a friend.",
    left: {
      label: "Send {officer.first} back.",
      add: { style_greedy: 1 },
      meters: { trust: "-m", assets: "+s" },
      result: "{officer.first} is reassigned to the registry, where {officer.he} reads your files and remembers who sent {officer.him} there."
    },
    right: {
      label: "Train {officer.first} yourself.",
      meters: { assets: "-m", trust: "+m" },
      result: "{officer.first} learns. It takes a winter, and one source who decides {officer.he}'s too loud to trust."
    }
  },
  {
    id: "street_the_pickpocket",
    title: "Light Fingers",
    tags: ["police", "sources"],
    when: { rank: { max: "case_officer" } },
    speaker: "kid",
    slots: { kid: { person: "source" }, west: { pool: "west" } },
    background: "bg.station",
    text: "{kid}, a pickpocket at the [[station|tram depot|market]] on {west}, offers to lift [[a diplomat's|an attaché's|a courier's]] wallet for you. Hiring {kid.him} is a crime with a witness. Turning {kid.him} down wastes a talent.",
    left: {
      label: "Turn {kid.him} down.",
      meters: { assets: "-s", trust: "+m" },
      result: "{kid.first} shrugs and lifts your wallet on the way out, to show you what you're missing. You find it in your other pocket."
    },
    right: {
      label: "Hire {kid.first} for one job.",
      add: { style_greedy: 1 },
      meters: { assets: "+m", suspicion: "+s", trust: "-s" },
      result: "The wallet holds a hotel key and a list of six names. {kid.first} holds the knowledge of who wanted it."
    }
  },
  {
    id: "street_the_sister_city",
    title: "The Exchange",
    tags: ["recruiting", "capital"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.ministry",
    text: "A trade delegation from {east} needs an interpreter for [[a week|three days|ten days]]. The job puts you at [[dinners|meetings|the hotel]] with their minder. Volunteering risks your face. Declining wastes a week of listening.",
    left: {
      label: "Decline the job.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "Someone from another section takes it, and comes back with a source and a very good bottle of plum brandy."
    },
    right: {
      label: "Volunteer to interpret.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "You hear everything, including the minder telling a colleague, very quietly, that he knows your real name."
    }
  },
  {
    id: "street_the_burned_letters",
    title: "Ashes",
    tags: ["home", "tradecraft"],
    when: { rank: { max: "case_officer" } },
    speaker: "narrator",
    slots: { drop: { pool: "drop" } },
    background: "bg.home",
    text: "You keep the notes from {drop} [[in a shoebox|under the floor|in a book]], [[forty|sixty|eighty]] of them, against orders. Burning them loses your record of who said what. Keeping them keeps a case against you.",
    left: {
      label: "Burn the notes.",
      meters: { reputation: "-m", suspicion: "-m" },
      result: "You burn them in the sink, one at a time. Later, nobody can prove what a source told you, including you."
    },
    right: {
      label: "Keep the notes hidden.",
      add: { style_hardball: 1 },
      meters: { reputation: "+m", suspicion: "+s" },
      result: "You keep them. In a dispute that spring the notes win the argument for you, and Security asks where they've been."
    }
  }
]);
