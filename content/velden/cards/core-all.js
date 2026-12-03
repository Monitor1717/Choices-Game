// Core cards for every rank: home, money, the café, and the city itself.
Game.pack("velden").cards([

  {
    id: "all_the_expenses",
    title: "The Expense Claim",
    tags: ["service", "money"],
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.office",
    text: "You've spent {sum} on [[sources|bribes|taxis]] that you can't claim without naming names. Padding the claim covers it, and the accountants audit every station [[sooner or later|each spring|in the end]]. Paying it yourself costs you.",
    left: {
      label: "Pad the claim.",
      meters: { assets: "+m", trust: "-m" },
      add: { style_greedy: 1 },
      schedule: [{ card: "csq_the_audit", in: [3, 6], chance: 0.5, note: "You padded an expense claim." }],
      result: "The claim is paid without a question. The questions, in the Service, are always saved for later."
    },
    right: {
      label: "Pay it yourself.",
      meters: { assets: "-m", trust: "+s" },
      result: "You eat bread and soup for a month. At home they notice the soup, and decide not to ask."
    }
  },
  {
    id: "all_the_anniversary",
    title: "The Anniversary",
    tags: ["home"],
    when: { cast: { home: { status: "active" } } },
    speaker: "home",
    slots: { spot: { pool: "spot" } },
    background: "bg.home",
    text: "It's your [[anniversary|birthday|night off]], and {home} has booked a table [[at the Hungarian place|by the river|at the old hotel]]. A source wants an urgent meeting at {spot} at the same hour. Dinner leaves the source alone. The source leaves {home} alone, again.",
    left: {
      label: "Go to dinner.",
      meters: { assets: "-s", trust: "+s", suspicion: "-s" },
      cast: { home: { bond: 1 } },
      result: "{home} talks about the garden all evening and you listen to every word. The source waits two hours in the rain, and doesn't wait next time."
    },
    right: {
      label: "Meet the source.",
      meters: { assets: "+m", reputation: "-s", suspicion: "+s" },
      cast: { home: { bond: -1 } },
      result: "The source had something good. {home} ate both desserts, and paid, and was asleep when you got home. Or pretended to be."
    }
  },
  {
    id: "all_the_cafe_window",
    title: "The Window Table",
    tags: ["cafe", "tradecraft"],
    speaker: "frieda",
    slots: { east: { pool: "east" } },
    background: "bg.cafe",
    text: "{frieda} mentions that a man has been at her window table for [[a week|five days|a fortnight]], watching {east}, with a camera in his [[newspaper|hat|cake box]]. Asking her to move him costs her a customer. Leaving him there gives him your face every morning.",
    left: {
      label: "Ask Frieda to move him.",
      meters: { suspicion: "-l", trust: "-s" },
      cast: { frieda: { bond: 1 } },
      result: "{frieda} moves him to a table by the kitchen, where the light is terrible. He leaves soon after, and gives her a very small tip."
    },
    right: {
      label: "Sit where he can see you.",
      meters: { suspicion: "+m", reputation: "+m" },
      result: "You eat breakfast in his eyeline every day. He photographs you thirty times. You start to feel you should comb your hair."
    }
  },
  {
    id: "all_the_brother",
    title: "Your Brother",
    tags: ["home", "service"],
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.flat",
    text: "Your [[brother|cousin|uncle]] is in [[debt|gambling|tax]] trouble and has guessed what you do. The ask is {sum}, or a word in the right ear. Lending costs you. Refusing leaves family who know what you do and have no reason to keep quiet.",
    left: {
      label: "Refuse him.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "There's anger, and drink, and talk. A month later a security officer asks you very politely about your family."
    },
    right: {
      label: "Lend the money.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "You're paid back in a year, mostly. The questions about what you do stop, which is what you were paying for."
    }
  },
  {
    id: "all_the_winter",
    title: "The Coldest Winter",
    tags: ["city", "east"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.wall",
    text: "It's the coldest winter in [[forty|fifty|thirty]] years and the East is short of [[coal|bread|medicine]]. Your sources on {east} are cold and frightened. Sending supplies buys loyalty. It also puts Western goods in cellars the police search.",
    left: {
      label: "Send supplies across.",
      meters: { assets: "+m", suspicion: "+s" },
      add: { style_generous: 1 },
      result: "Your sources get through. Two of the parcels are found by a block warden, who sells them back to the Directorate."
    },
    right: {
      label: "Send nothing.",
      meters: { assets: "-s", trust: "+s" },
      result: "Your sources get through the winter on their own. In the spring one of them asks, without heat, what the West is for."
    }
  },
  {
    id: "all_the_doctor",
    title: "The Service Doctor",
    tags: ["service", "home"],
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.station",
    text: "The Service doctor on {west} says you're [[drinking|smoking|working]] too much and sleeping too little, and wants to write that down. Letting him puts it in your file. Talking him out of it means lying to the [[one person|only man|doctor]] paid to notice.",
    left: {
      label: "Let him write it down.",
      meters: { trust: "-m", suspicion: "-m" },
      result: "It goes in your file under “stress.” Personnel sends a leaflet about walking. You put it on the fridge, and walk."
    },
    right: {
      label: "Talk him out of it.",
      meters: { reputation: "+l", suspicion: "+s" },
      result: "He writes “fit for duty” and peers at you over his spectacles. You both know he's written something else, somewhere else."
    }
  },
  {
    id: "all_the_kovac_dinner",
    title: "Dinner with Kovac",
    tags: ["police", "west"],
    speaker: "kovac",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{kovac} takes you to dinner near {spot} and says, over the [[soup|schnitzel|second bottle]], he'd like warning before a Service operation leaves a [[body|corpse|mess]] in his city. Promising ties your hands. Refusing makes the next body his case.",
    left: {
      label: "Promise him warning.",
      meters: { trust: "-m", suspicion: "-m" },
      cast: { kovac: { bond: 1 } },
      result: "{kovac} raises his glass. Your next operation needs a police report kept short, and he keeps it short, and tells you it's your turn."
    },
    right: {
      label: "Promise him nothing.",
      meters: { suspicion: "+s", trust: "+m" },
      cast: { kovac: { bond: -1 } },
      result: "{kovac} finishes his plate, pays for both of you, and leaves. The next death in the park has his full attention."
    }
  },
  {
    id: "all_the_lotte_story",
    title: "The Story",
    tags: ["press", "mole"],
    maxPerRun: 2,
    cooldown: 30,
    speaker: "lotte",
    slots: { secret: { pool: "secret" } },
    background: "bg.cafe",
    text: [
      { when: { flags: { has: ["lotte_story_once"] } },
        say: "{lotte} is back with a second mole story, [[sharper|longer|better sourced]] than the first, and this time she has {secret} right. Feeding her a false detail again costs you her for good. Letting it run costs your name in the Service." },
      "{lotte} is about to print a story that the Service has a mole, with [[two|three|four]] details right, including {secret}. A false detail from you buries it and costs you her friendship. Letting it run costs your name in the Service."
    ],
    left: {
      label: "Feed her the false detail.",
      set: ["lotte_story_once"],
      meters: { suspicion: "-s", trust: "-s" },
      cast: { lotte: { bond: -1, remember: "lied_to_her" } },
      result: "The story runs with the wrong detail and is denied in an afternoon. {lotte} spends the next year finding out where it came from."
    },
    right: {
      label: "Let the story run.",
      set: ["lotte_story_once"],
      meters: { suspicion: "+m", reputation: "-m", trust: "+m" },
      result: "The story runs. The Service denies it. Ashgrove reads it twice and starts a new file, with a new list of names."
    }
  },
  {
    id: "all_the_holiday",
    title: "Leave",
    tags: ["home"],
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.station",
    text: "You have [[two weeks|ten days|a month]] of leave and a ticket to the [[mountains|lakes|sea]]. The station is short, and a source on {east} has gone quiet. Taking the leave lets the source go quieter. Cancelling costs you the only rest you'll get this year.",
    left: {
      label: "Cancel it and work.",
      meters: { assets: "+m", reputation: "+m", suspicion: "+m" },
      result: "You find the source, frightened, in a hospital in the East. You get the source out, on paper. You don't sleep for weeks."
    },
    right: {
      label: "Take the leave.",
      meters: { trust: "+s", assets: "-l", suspicion: "-s" },
      result: "Days of rain and card games in a guesthouse. You come back rested. The quiet source has gone silent, and then gone."
    }
  },
  {
    id: "all_the_church",
    title: "Sankt Ursula",
    tags: ["east", "church"],
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.church",
    text: "The [[priest|organist|sexton]] at Sankt Ursula in the East hides things for people who need them hidden, and offers to hide {secret}. Police search a church last. Using it costs trust if [[the priest|the parish|the choir]] pays. Refusing costs the hiding place.",
    left: {
      label: "Use the church.",
      meters: { assets: "+m", trust: "-s" },
      result: "Your film goes behind a saint in a side chapel. You're told the saint has kept worse secrets, though not whose."
    },
    right: {
      label: "Keep him out of it.",
      meters: { assets: "-m", suspicion: "-s", trust: "+s" },
      result: "The church nods, disappointed, as if you'd turned down a meal. Your film goes in a sock drawer, which is not a saint."
    }
  },
  {
    id: "all_the_bridge_fog",
    title: "Fog",
    tags: ["bridges", "tradecraft"],
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.bridge",
    text: "There's [[fog|snow|smoke from the brewery]] on the river so thick the guards at {crossing} can't see midstream. It's the best crossing weather of the [[year|winter|decade]]. Using it moves a source tonight. Wasting it means another winter.",
    left: {
      label: "Move the source tonight.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "The source walks out of the murk with wet shoes and a suitcase full of shirts. The guards hear footsteps and fire twice, at nothing."
    },
    right: {
      label: "Wait for a surer night.",
      meters: { suspicion: "-m", reputation: "-m" },
      result: "The weather clears at dawn. The source waits another year in the East, and writes you a letter about patience that isn't kind."
    }
  },
  {
    id: "all_the_promotion_party",
    title: "Drinks on the Fourth Floor",
    tags: ["service", "rituals"],
    speaker: "narrator",
    slots: { rival: { person: "officer" }, east: { pool: "east" } },
    background: "bg.quay",
    text: "At {rival}'s promotion drinks, {rival.first} has had [[four gins|a bottle of wine|too many brandies]] and is telling a story about a source on {east} that should never be told. Stopping {rival.him} makes a scene. Letting it go makes the room a witness.",
    left: {
      label: "Let the story run.",
      meters: { reputation: "+l", suspicion: "+m" },
      result: "{rival.first} tells it beautifully. By Monday it's been retold in the East, beautifully, with the source's name in it."
    },
    right: {
      label: "Steer the story away.",
      meters: { trust: "+m", reputation: "-s" },
      cast: { vos: { bond: 1 } },
      result: "You spill a drink, loudly, and ask about the football. {rival.first} glares. {vos} catches your eye and almost smiles."
    }
  },

  // ---- Reputations: what the city has decided you are ----
  {
    id: "all_known_as_buyer",
    title: "The Price List",
    tags: ["sources", "money"],
    when: { count: { style_greedy: { min: 2 } } },
    speaker: "narrator",
    slots: { east: { pool: "east" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.cafe",
    text: "Word on {east} is that you pay {sum} for anything with a stamp on it, and people have started stamping things. Paying keeps the sellers coming. Refusing costs the sellers' goodwill, and some of them were real.",
    left: {
      label: "Keep paying.",
      meters: { assets: "+m", trust: "-s" },
      result: "Your desk fills with stamped paper. Half of it was typed last week, in the East, for you, by someone with a sense of humor."
    },
    right: {
      label: "Close the shop.",
      meters: { assets: "-s", trust: "-s" },
      result: "The sellers go to the allies, who pay more. The Committee asks why the allies suddenly know so much more than you do."
    }
  },
  {
    id: "all_known_as_hard",
    title: "Granite",
    tags: ["sources", "east"],
    when: { count: { style_hardball: { min: 2 } } },
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.night",
    text: "Your sources are afraid of you now, and a source at {spot} says so, shaking. Fear keeps them in line. Softening costs your hold on them. Staying hard loses those who'd rather be caught than see you again.",
    left: {
      label: "Soften. Buy the drinks.",
      meters: { assets: "-s", suspicion: "+s" },
      result: "You buy the drinks and ask about the family. The source relaxes, and talks too much, and you have to ask for quiet."
    },
    right: {
      label: "Stay hard.",
      meters: { assets: "-m", suspicion: "+s" },
      result: "The source keeps working, and stops sleeping. Two months later {frieda} says a frightened person has been asking where the West keeps its police."
    }
  },
  {
    id: "all_known_as_kind",
    title: "The Ferryman",
    tags: ["sources", "east"],
    when: { count: { style_generous: { min: 2 } } },
    speaker: "narrator",
    slots: { crossing: { pool: "crossing" } },
    background: "bg.wall",
    text: "Everyone in the East knows you bring people over through {crossing} if they ask nicely. Now everyone asks. Helping costs you safe houses and money. Turning them away costs you the name that brought you your best sources.",
    left: {
      label: "Bring one more family over.",
      meters: { assets: "-s", suspicion: "+m" },
      add: { style_generous: 1 },
      result: "A family of four crosses in a laundry van. The youngest is sick on your shoes, and you have never been prouder of a pair of shoes."
    },
    right: {
      label: "Say no, for once.",
      meters: { reputation: "-m", suspicion: "+s" },
      result: "You say no to a woman with a suitcase. She stands at the wall all afternoon. Somebody photographs her, and then you."
    }
  },
  {
    id: "all_known_as_quiet",
    title: "The Gray Man",
    tags: ["service"],
    when: { count: { style_quiet: { min: 2 } } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.quay",
    text: "You're so quiet that a new officer on {west} has to be told twice that you work here. It's the best cover in the Service. It also means the Service forgets you when it hands out [[sections|money|praise]].",
    left: {
      label: "Stay gray.",
      meters: { reputation: "-m", suspicion: "-s" },
      add: { style_quiet: 1 },
      result: "Nobody notices you for a year, on either side. You run two sources nobody else could have run, and nobody thanks you."
    },
    right: {
      label: "Make some noise upstairs.",
      meters: { reputation: "-s", suspicion: "+m" },
      result: "You speak up at a meeting and are remembered for it, in the capital and, it turns out, in the East."
    }
  }
]);
