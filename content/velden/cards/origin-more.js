// More origin cards: one small life for each origin, drawn alongside the core deck.
// None of them starts a chain; each says what the origin's past costs now.
Game.pack("velden").cards([

  // ---- The Clerk ----
  {
    id: "clerk_the_card_index",
    title: "The Card Index",
    tags: ["registry", "service"],
    when: { origin: "clerk" },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "You still know the registry's card index by heart, including the card for {secret}, [[misfiled|cross-filed|half burned]] in [[the old attic|drawer nine|the wrong year]]. Using it saves weeks. It also shows you've been reading what you shouldn't.",
    left: {
      label: "Pull the card yourself.",
      meters: { assets: "+m", trust: "-m" },
      add: { style_hardball: 1 },
      result: "You have it in ten minutes. The new registrar watches you put it back, and writes the time in her book."
    },
    right: {
      label: "Go through channels.",
      meters: { assets: "-m", trust: "+m" },
      result: "Your request takes three weeks and comes back stamped “not found.” You know exactly which drawer it's in."
    }
  },
  {
    id: "clerk_the_old_desk",
    title: "Downstairs",
    tags: ["registry", "home"],
    when: { origin: "clerk", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The clerks in the basement on {west} still [[wave|nod|call you by your first name]] when you pass, and one asks you to [[a birthday|a wedding|a leaving do]]. Going reminds upstairs where you came from. Not going reminds the basement.",
    left: {
      label: "Go to the party.",
      meters: { reputation: "-s", assets: "+m" },
      result: "You drink warm wine with the filing clerks. They tell you, unasked, which officers sign out what at night."
    },
    right: {
      label: "Send a card instead.",
      meters: { reputation: "+m", assets: "-m" },
      result: "The card is pinned to the noticeboard. The basement stops telling you things, politely, all at once."
    }
  },
  {
    id: "clerk_the_handwriting",
    title: "The Initials",
    tags: ["registry", "service"],
    when: { origin: "clerk", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "You know every officer's initials from years of sign-out slips, and the slip for {secret} is initialed by someone [[who was on leave|who's dead|who never signs that way]] [[that week|that day|that month]]. Saying so names a forger. Silence keeps you out of it.",
    left: {
      label: "Keep it to yourself.",
      meters: { suspicion: "-s", trust: "-m" },
      result: "You say nothing. A month later the slip is gone from the box, and so is the box."
    },
    right: {
      label: "Take it to Security.",
      meters: { trust: "+m", suspicion: "+m" },
      result: "Security thanks you and asks how you know everyone's initials. You explain. They write that down too."
    }
  },
  {
    id: "clerk_the_promotion_photo",
    title: "The Photograph",
    tags: ["service", "home"],
    when: { origin: "clerk", rank: { min: "head_of_section" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.home",
    text: "Your mother wants a photograph of you in your [[new suit|good coat|office]] for her [[mantel|church group|neighbors]] on {west}. She tells everyone you work for the ministry. Sending one is a risk. Refusing breaks her heart a little.",
    left: {
      label: "Send her a photograph.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "She frames it. Within a year her whole church knows your face, and a nice man from the East asks after you by name."
    },
    right: {
      label: "Say the camera broke.",
      meters: { reputation: "-m", suspicion: "-s" },
      result: "She believes you, or says she does. She puts up your school photograph instead, which is worse for everybody."
    }
  },

  // ---- The Soldier ----
  {
    id: "sol_the_regiment_dinner",
    title: "The Regiment",
    tags: ["service", "home"],
    when: { origin: "soldier" },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "Your old regiment holds its [[annual|reunion|anniversary]] dinner at {spot}, and the colonel wants you to [[speak|give the toast|sit at his table]]. Going means questions about where you went. Missing it costs old friends.",
    left: {
      label: "Go to the dinner.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "You give a short toast and say nothing about anything. Three old friends spend the evening guessing, out loud."
    },
    right: {
      label: "Send your apologies.",
      meters: { reputation: "-m", trust: "+m" },
      result: "The colonel reads your apology aloud. Someone laughs, and says the Service must be very important these days."
    }
  },
  {
    id: "sol_the_binoculars",
    title: "Habit",
    tags: ["tradecraft", "east"],
    when: { origin: "soldier" },
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "You still count the guards at {crossing} every time you pass: [[four|six|three]] today, one [[new|nervous|limping]]. Writing it down is useful, and a soldier's habit the East will spot. Dropping it costs the army's best trick.",
    left: {
      label: "Keep a notebook of it.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "Your notebook becomes the station's best guard rota. A guard who limps starts counting you back."
    },
    right: {
      label: "Drop the old habit.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "You walk past like a civilian. It takes months to stop your eyes from counting, and you never quite manage it."
    }
  },
  {
    id: "sol_the_court_martial",
    title: "A Witness",
    tags: ["service", "capital"],
    when: { origin: "soldier", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.ministry",
    text: "A sergeant you served with is up before a court martial on {west} for [[selling fuel|a fight|losing a rifle]], and his lawyer wants you as a [[witness|character reference|friend]]. Testifying exposes your new job. Refusing abandons him.",
    left: {
      label: "Testify for him.",
      meters: { reputation: "+s", suspicion: "+m" },
      result: "You speak well of him. The court asks what you do now. You say “civil service,” and the judge smiles at that."
    },
    right: {
      label: "Decline to appear.",
      meters: { reputation: "-m", trust: "+m" },
      result: "He gets six months. He writes to you from prison, once, a letter with nothing in it but your old rank."
    }
  },

  // ---- The Professor ----
  {
    id: "prof_the_thesis",
    title: "The Thesis",
    tags: ["recruiting", "east"],
    when: { origin: "professor" },
    speaker: "kid",
    slots: { kid: { person: "source" }, east: { pool: "east" } },
    background: "bg.office",
    text: "{kid}'s thesis is on [[the dialects|the railways|the factories]] of {east}, and it's [[too good|too detailed|very well sourced]]. Failing it protects {kid.him} from the wrong readers. Passing it puts {kid.him} in the library.",
    left: {
      label: "Pass the thesis.",
      meters: { reputation: "+m", suspicion: "+s" },
      result: "{kid.first} graduates with honors. A year later a Directorate analyst cites the thesis in a report on Western interest."
    },
    right: {
      label: "Fail it, gently.",
      meters: { reputation: "-m", assets: "+s" },
      result: "{kid.first} rewrites it on something safer and never quite forgives you. {kid.he|cap} does come to work for you."
    }
  },
  {
    id: "prof_the_sabbatical",
    title: "Sabbatical",
    tags: ["service", "home"],
    when: { origin: "professor", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The university says you're due a sabbatical, [[a year|six months|two terms]] away from {west}, and [[insists|expects it|has a replacement]]. Taking it leaves your students to someone else. Refusing makes the dean wonder why.",
    left: {
      label: "Take the sabbatical.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "You write a short book on verbs. Your students are run by a man from the capital who calls them “assets.”"
    },
    right: {
      label: "Refuse the sabbatical.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "The dean shrugs and notes it. Somebody in faculty gossip calls you married to the job, which is close."
    }
  },
  {
    id: "prof_the_lecture_hall",
    title: "The Back Row",
    tags: ["tradecraft", "recruiting"],
    when: { origin: "professor" },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.office",
    text: "A man in the back row of your lecture takes notes [[on everything|on nothing|in shorthand]] and has an accent from {east}. He's come [[three times|every week|since term began]]. Asking him in risks a pitch. Ignoring him lets him go on listening.",
    left: {
      label: "Ignore the back row.",
      meters: { suspicion: "+m", reputation: "+s" },
      result: "He comes all term and claps politely at the end. In the spring one of your students is approached in a bar."
    },
    right: {
      label: "Invite him to office hours.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "He comes, and says he's a translator, and asks you to dinner. You go. Both of you take notes."
    }
  },

  // ---- The Defector ----
  {
    id: "def_the_old_files",
    title: "Your Old Files",
    tags: ["registry", "east"],
    when: { origin: "defector", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "A report on {secret} just arrived from a new source, and it quotes [[your old memo|a file you wrote|a phrase of yours]] from the Directorate, [[word for word|nearly|in part]]. Saying so helps the analysts. It also reminds them who you were.",
    left: {
      label: "Point out the quote.",
      meters: { trust: "-m", reputation: "+m" },
      result: "The analysts thank you. {ashgrove} asks, mildly, how many other memos of yours are still in circulation over there."
    },
    right: {
      label: "Say nothing.",
      meters: { reputation: "-m", suspicion: "+m" },
      result: "The analysts work it out in a month. They don't ask why you didn't mention it. They just write down that you didn't."
    }
  },
  {
    id: "def_the_bakery",
    title: "The Bread",
    tags: ["home", "east"],
    when: { origin: "defector" },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "A bakery on {west} makes [[the black bread|the rye|the poppy rolls]] from your home town, and the baker says he's from there too, [[too quickly|smiling|in your dialect]]. Going every week is a pattern. Stopping means losing the only taste of home.",
    left: {
      label: "Stop going there.",
      meters: { reputation: "-s", suspicion: "-m" },
      result: "You stop. The bread from the supermarket tastes of nothing, and you notice it every single morning."
    },
    right: {
      label: "Keep shopping there.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "The baker starts putting a little extra in the bag, and asking after your sister by name. You never told him her name."
    }
  },
  {
    id: "def_the_anniversary_crossing",
    title: "Traitor",
    tags: ["defectors", "bridges"],
    when: { origin: "defector", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "It's [[five|six|seven]] years since you crossed, and the East's papers print your [[name|photograph|old file]] beside {crossing}, with the word traitor. Answering in the West makes news. Silence lets them tell it.",
    left: {
      label: "Give an interview.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "You tell your story to a Western paper. It's read aloud on Eastern radio, with corrections, in a voice you recognize."
    },
    right: {
      label: "Say nothing at all.",
      meters: { reputation: "-m", trust: "+s" },
      result: "The story runs for a week in the East. Your sister reads it, and writes to you that she doesn't believe a word."
    }
  },

  // ---- The Illegal ----
  {
    id: "ill_the_other_name",
    title: "The Other Name",
    tags: ["tradecraft", "home"],
    when: { origin: "illegal" },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "Someone calls out your [[other name|old name|Eastern name]] at {spot}, and you turn before you can stop yourself. They're [[a stranger|a woman|an old man]], already leaving. Following them is a risk. Letting them go leaves a question.",
    left: {
      label: "Let them go.",
      meters: { suspicion: "+m", reputation: "-m" },
      result: "They're gone. You wonder for a month whether it was a test, or a neighbor, or nobody at all."
    },
    right: {
      label: "Follow them out.",
      meters: { suspicion: "-s", assets: "+m", trust: "-m" },
      result: "It's your old neighbor's daughter, grown up and moved west. She cries, and promises to tell nobody, and means it."
    }
  },
  {
    id: "ill_the_habits",
    title: "Old Habits",
    tags: ["tradecraft", "service"],
    when: { origin: "illegal" },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "You still [[check for tails|sit facing the door|keep a packed bag]] [[everywhere|out of habit|without thinking]], even at the bakery on {west}. Seeing a Service doctor helps, and goes on file. Keeping the habits keeps you sharp, and tired.",
    left: {
      label: "See the Service doctor.",
      meters: { trust: "-m", reputation: "+m" },
      result: "The doctor is kind and slow and writes a great deal. You sleep better. Personnel reads the file, which doesn't help."
    },
    right: {
      label: "Keep the old habits.",
      meters: { reputation: "-m", suspicion: "-m" },
      result: "You spot two watchers in a month that nobody else saw. You also haven't slept a full night since spring."
    }
  },
  {
    id: "ill_the_letter_east",
    title: "To the Old Address",
    tags: ["east", "home"],
    when: { origin: "illegal", rank: { min: "head_of_section" } },
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.flat",
    text: "Your old landlady on {east} has written to the West asking [[the Red Cross|the church|a newspaper]] what happened to her [[quiet tenant|lodger|best tenant]]. Answering puts you in danger. Silence leaves her asking.",
    left: {
      label: "Let the question stand.",
      meters: { reputation: "-m", suspicion: "-m" },
      result: "She keeps writing, every Christmas, to every address she can find. One of them is the Directorate's."
    },
    right: {
      label: "Send word you're safe.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "You send a postcard with no name, only a joke she used to tell. She keeps it on the mantel. So does someone else."
    }
  },

  // ---- The Correspondent ----
  {
    id: "corr_the_byline_war",
    title: "Page One",
    tags: ["press", "service"],
    when: { origin: "correspondent" },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "You have {secret} for your paper, [[exclusive|first|alone]], and the Service wants it [[buried|held a week|softened]]. Filing it wins page one and costs the Service a source. Holding it costs your editor's patience.",
    left: {
      label: "Hold the story.",
      meters: { reputation: "-m", trust: "+m" },
      result: "Your editor runs a rival paper's version a week later, with a note asking where you were."
    },
    right: {
      label: "File the story.",
      meters: { reputation: "+m", trust: "-m" },
      result: "Page one, above the fold. A source in the East is moved to a quieter job the same week."
    }
  },
  {
    id: "corr_the_press_card",
    title: "The Press Card",
    tags: ["press", "east"],
    when: { origin: "correspondent" },
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "Your press card gets you through {crossing} [[without a search|in minutes|with a smile]], and the Service wants you to carry [[a letter|a film|a key]] next time. Carrying it risks the card. Refusing wastes the best pass in Velden.",
    left: {
      label: "Refuse to carry it.",
      meters: { assets: "-m", trust: "-s" },
      result: "The Service sends a diplomat instead, which costs a month and a crate of forms."
    },
    right: {
      label: "Carry it over.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "The guard waves you through and calls you by name. Next time, he says, he'd like to read your column."
    }
  },
  {
    id: "corr_the_editor",
    title: "The Editor",
    tags: ["press", "capital"],
    when: { origin: "correspondent", rank: { min: "case_officer" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "Your editor has noticed that your best stories from {west} come [[a day late|very clean|with no sources named]], and asks, [[over lunch|in writing|loudly]], who else you work for. Lying keeps the job and a curious editor. The truth may cost the job.",
    left: {
      label: "Tell your editor the truth.",
      meters: { reputation: "-m", suspicion: "+s", trust: "-m" },
      result: "He's quiet for a long time. Then he asks for one favor a year, and names it, and it isn't small."
    },
    right: {
      label: "Lie to your editor.",
      meters: { reputation: "+s", suspicion: "+s" },
      result: "He nods and orders dessert. He doesn't ask again. He does start reading your copy with a pencil."
    }
  },
  {
    id: "corr_the_award",
    title: "The Prize",
    tags: ["press", "home"],
    when: { origin: "correspondent", rank: { min: "head_of_section" } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "Your series on Velden wins [[a prize|the national award|a medal]], with a dinner at {spot} and a [[speech|photograph|radio interview]]. Going puts your face everywhere. Staying home looks strange for a journalist.",
    left: {
      label: "Accept it in person.",
      meters: { reputation: "+m", suspicion: "+m" },
      result: "You're charming. Your picture runs in nine papers, and in one file in the East, enlarged."
    },
    right: {
      label: "Send your editor instead.",
      meters: { reputation: "-m", trust: "+m" },
      result: "Your editor gives a lovely speech about your modesty. The other journalists decide you're hiding something."
    }
  }
]);
