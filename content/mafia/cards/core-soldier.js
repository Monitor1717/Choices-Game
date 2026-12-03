// The Soldier's own cards (DESIGN.md 8.2), plus a few for any rank. Being made:
// the rules that come with the button, the work that proves it, and the friends
// from before who were not made with you.
Game.pack("mafia").cards([

  // ---- Soldier ----
  {
    id: "sol_first_kick_up",
    title: "Your First Envelope",
    tags: ["collections", "orders"],
    when: { rank: "soldier" },
    maxPerRun: 1,
    speaker: "boss",
    slots: { boss: { role: "superior" }, day: { pool: "day" } },
    background: "bg.bakery",
    text: "Your first envelope as a made member goes up to {boss} on {day}. [[Everybody knows|Everybody in the family knows|The whole crew knows]] what the first envelope says about a man. Padding it [[costs you now|costs you|costs money now]] and sets the bar. The real number [[may look light|might look light|could look thin]].",
    left: {
      label: "Send the real number.",
      meters: { loyalty: "-s", cash: "+s" },
      result: "You send exactly what came in. {boss|cap} counts it twice and says nothing, which is a kind of grade."
    },
    right: {
      label: "Pad it from your pocket.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You pad it with your own money. {boss|cap} weighs it in one hand and smiles. Now every envelope has to weigh that much."
    }
  },
  {
    id: "sol_the_rules",
    title: "The Rules",
    tags: ["vice", "orders"],
    when: { rank: "soldier" },
    maxPerRun: 1,
    speaker: "cousin",
    slots: { cousin: { person: "wiseguy" } },
    background: "bg.street",
    text: "{cousin}, a cousin, wants you in on a pharmacy that sells mostly without prescriptions. The family has rules about that. Investing [[pays well|pays nicely|pays handsomely]] and breaks them. Staying out [[costs the money|costs the cash|loses the money]].",
    left: {
      label: "Put in a little.",
      meters: { cash: "+m", heat: "+m", loyalty: "-s" },
      add: { style_greedy: 1 },
      result: "You put in a little. It comes back a lot. You learn that money from that kind of pharmacy smells different, and so does everyone who touches it."
    },
    right: {
      label: "Stay out of it.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You stay out. {cousin.first} calls you a choirboy. Six months later he's in a federal courtroom, calling everybody else things."
    }
  },
  {
    id: "sol_borrowed",
    title: "Borrowed",
    tags: ["crew", "rivals"],
    when: { rank: "soldier" },
    cooldown: 14,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{capo}, a captain who isn't yours, wants to borrow you Saturday and says your captain agreed. Your captain hasn't said so. Checking costs {capo.first}'s goodwill. Going risks your captain's.",
    left: {
      label: "Check with your captain.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "Your captain had never heard of it. {capo.first} laughs and says it must have slipped his mind. He doesn't ask you again."
    },
    right: {
      label: "Do the job.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "The job goes fine and pays well. Your captain hears about it from someone else, which is the worst way to hear anything."
    }
  },
  {
    id: "sol_the_tab",
    title: "On the House",
    tags: ["rituals", "vice"],
    when: { rank: "soldier" },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "Since you were made, the bartender at {bar} won't take your money. The drinks are free, the [[steaks|clams|veal chops]] are free, and the bartender's brother has a problem. Hearing it means owing work. Paying anyway offends him.",
    left: {
      label: "Hear out the brother's problem.",
      meters: { respect: "+s", heat: "+s" },
      result: "The brother's problem is a landlord. The landlord's problem is now you. You eat free at that bar for the rest of your life."
    },
    right: {
      label: "Pay anyway.",
      meters: { cash: "-s", respect: "-s" },
      result: "You leave money on the bar every night. The bartender leaves it there too. Eventually it becomes a tip jar with your name on it."
    }
  },
  {
    id: "sol_sunday_dinner",
    title: "Sunday at the Captain's",
    tags: ["home", "crew"],
    when: { rank: "soldier" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.home",
    text: "Your captain's wife is making [[Sunday dinner|Easter dinner|a Sunday roast]], and the made men bring their families. Your family would rather [[do anything else|go to the dentist|stay home]]. The men who come alone get noticed, and so do the ones who come [[late|late, or leave early|empty-handed]].",
    left: {
      label: "Go alone.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You go alone and say everyone has the flu. The captain's wife sends soup. Your family eats it and asks who she is."
    },
    right: {
      label: "Bring everyone.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You bring everyone, and a cake from the good bakery. Your family is very polite for four hours and doesn't speak to you in the car."
    }
  },
  {
    id: "sol_a_name",
    title: "A Name",
    tags: ["orders", "crew"],
    when: { rank: "soldier", turn: { min: 12 } },
    maxPerRun: 1,
    speaker: "boss",
    slots: { boss: { role: "superior" }, mark: { person: "wiseguy" } },
    background: "bg.night",
    text: "{boss|cap} writes a name on a napkin, {mark}, shows it to you, and burns it in the ashtray. This is what the button was for. Doing it [[brings heat|draws heat|brings the police]]. Waiting costs {boss}'s trust.",
    left: {
      label: "Do the hit.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You do it. {mark.first} isn't seen again. Nobody thanks you, and nobody ever burns a napkin in front of you again."
    },
    right: {
      label: "Find a reason to wait.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "You find reasons for a month. Then the job goes to somebody else, and {boss} starts looking at you the way you looked at the napkin."
    }
  },
  {
    id: "sol_the_sponsor",
    title: "Sponsor Me",
    tags: ["crew", "rituals"],
    when: { rank: "soldier", turn: { min: 10 } },
    cooldown: 20,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, who has run your errands for two years, wants you to put his name forward. He's loyal, and not very smart, and if he goes wrong, so do you. Sponsoring him [[costs face|costs you face|costs some face]]. Not yet [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Tell him not yet.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You tell him not yet. {kid.first} nods and keeps running errands, a little slower, for someone else."
    },
    right: {
      label: "Put his name forward.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You put him forward. He shakes your hand with both of his. Every mistake he makes now has your name on it, in pencil."
    }
  },
  {
    id: "sol_old_friend",
    title: "Not Made",
    tags: ["home", "crew"],
    when: { rank: "soldier" },
    maxPerRun: 1,
    speaker: "friend",
    slots: { friend: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{friend} came up with you, robbed the same trucks, ran from the same cops. You got made. He didn't. Over a drink, he asks quietly for a loan. Lending [[costs money|costs cash|costs you money]]. Pulling rank costs a friend.",
    left: {
      label: "Lend him money.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You lend him a thousand. He never pays it back, and you never ask. It's the price of having been friends."
    },
    right: {
      label: "Explain you're above him now.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You explain that some things have changed. He says he understands. He calls you by your nickname for the first time, and it sounds wrong."
    }
  },
  {
    id: "sol_vouch",
    title: "You Were There",
    tags: ["disputes", "orders"],
    when: { rank: "soldier" },
    cooldown: 16,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.booth",
    text: "At a sitdown, {one} says you heard {two} promise him half a parking lot. You didn't. {one.first} is in your crew. Lying for him costs your word. The truth costs his loyalty.",
    left: {
      label: "Say you were there.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You say you were there, and describe the weather. {one.first} gets half a parking lot. {two.first} gets your name written down."
    },
    right: {
      label: "Say you weren't there.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You say you weren't there. {two.first} keeps his whole parking lot. {one.first} parks in your spot every day for a year."
    }
  },
  {
    id: "sol_the_cadillac",
    title: "The Captain's Car",
    tags: ["crew", "money"],
    when: { rank: "soldier" },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    text: "You borrowed your captain's Cadillac to pick up [[his dry cleaning|his mother|a cake]] and backed it into [[a fire hydrant|a mailbox|a parking meter]]. [[That|The other thing|Whatever you hit]] is fine. The Cadillac isn't. He's back tomorrow. Blaming a valet is a lie he may check. Paying costs plenty.",
    left: {
      label: "Blame the valet.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "You blame a valet at a restaurant. Your captain has the valet spoken to. The valet's uncle turns out to be a detective."
    },
    right: {
      label: "Pay for it yourself.",
      meters: { cash: "-m", respect: "+s" },
      result: "You pay a body shop triple to finish overnight. The car comes back better than before. Your captain notices, and asks why."
    }
  },
  {
    id: "sol_the_book",
    title: "Your Own Book",
    tags: ["collections", "money"],
    when: { rank: "soldier" },
    cooldown: 14,
    speaker: "narrator",
    slots: { debtor: { person: "townsman" }, trade: { pool: "trade" } },
    background: "bg.street",
    text: "You run your own loan book now. {debtor}, {trade}, owes three weeks of interest and keeps showing you his grandchildren. Collecting today looks cruel. Another week [[looks soft|looks weak|reads as soft]].",
    left: {
      label: "Collect today.",
      meters: { cash: "+s", heat: "+s" },
      add: { style_violent: 1 },
      result: "You collect today, all of it. {debtor.first} stops showing anyone the photographs."
    },
    right: {
      label: "Give him another week.",
      meters: { cash: "-s", respect: "-s" },
      result: "You give him a week. He pays half. You start learning the grandchildren's names, which is a bad sign in this business."
    }
  },
  {
    id: "sol_the_wake",
    title: "Stories About You",
    tags: ["rituals", "crew"],
    when: { rank: "soldier" },
    cooldown: 18,
    speaker: "narrator",
    slots: { old: { person: "wiseguy" } },
    background: "bg.church",
    text: "At a wake, {old}, made forty years, tells the story of your button night with the details wrong on purpose, and waits. Letting it stand costs your pride. Correcting him [[costs his goodwill|loses his goodwill|sours him on you]].",
    left: {
      label: "Let the story stand.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You let it stand. {old.first} winks at you over the casket. By the next wake, the wrong version is the true one."
    },
    right: {
      label: "Correct him, politely.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You correct him, politely, on three points. He laughs and says you'll go far. He says it in the tone of a man measuring a coffin."
    }
  },

  // ---- Any rank ----
  {
    id: "any_the_card_game",
    title: "The Dentist's House",
    tags: ["vice", "money"],
    cooldown: 14,
    speaker: "narrator",
    slots: { dentist: { person: "townsman" } },
    background: "bg.booth",
    text: "{dentist}, a dentist, has lost eleven thousand at the Thursday game and wants to put up the deed to his house. The house is nice. His wife doesn't know. Taking it invites her lawyer. Cutting him off costs you the house.",
    left: {
      label: "Take the deed.",
      meters: { cash: "+m", heat: "+s", respect: "-s" },
      add: { style_greedy: 1 },
      result: "You take the deed. He loses it by midnight. His wife finds out at the closing, and so does a lawyer she hires."
    },
    right: {
      label: "Cut him off.",
      meters: { cash: "-s", respect: "+s" },
      result: "You send him home. He's furious, and grateful, in that order. He fixes your teeth for free for the rest of his career."
    }
  },
  {
    id: "any_the_fence",
    title: "Half Price",
    tags: ["scores", "money"],
    cooldown: 12,
    speaker: "fence",
    slots: { fence: { person: "wiseguy" }, swag: { pool: "swag" } },
    background: "bg.yard",
    text: "{fence} pays a third for {swag}, cash, tonight. The man who pays half is back Tuesday. Selling now leaves money on the table. Waiting means days with hot goods.",
    left: {
      label: "Take a third tonight.",
      meters: { cash: "+s", respect: "-s" },
      result: "You take a third and sleep well. {fence.first} sells it on Tuesday, to the man who pays half, and buys a boat."
    },
    right: {
      label: "Wait for Tuesday.",
      meters: { heat: "+s", cash: "+s" },
      result: "You sit on it until Tuesday, sleeping badly. The man pays half, in cash, and a patrol car slows down outside twice."
    }
  },
  {
    id: "any_the_neighbor",
    title: "Mrs. Szymanski's Car",
    tags: ["favors", "home"],
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.street",
    slots: { nb: { pool: "name.town.last" } },
    text: "Mrs. {nb} from the [[third|fourth|second]] floor had her car stolen, a [[green|blue|brown]] sedan with a rosary on the mirror. The police said they'd look into it. She has come to you. Calls cost you a favor. A new car [[costs money|costs cash|costs you money]].",
    left: {
      label: "Make some calls.",
      meters: { loyalty: "-s", respect: "+m" },
      result: "Two calls, and the car is back by morning, washed, with a full tank. The rosary is back on the mirror, and two men apologize to her in person."
    },
    right: {
      label: "Buy her a new one.",
      meters: { cash: "-m", respect: "+s" },
      result: "You buy her a new car, the same color. She cries, and keeps the old rosary, and tells the whole building."
    }
  },
  {
    id: "any_two_brothers",
    title: "The Deli",
    tags: ["disputes", "home"],
    cooldown: 16,
    speaker: "narrator",
    slots: { one: { person: "townsman" }, two: { person: "townsman" } },
    background: "bg.booth",
    text: "Two brothers, {one} and {two}, inherited their father's deli and haven't spoken since. One wants to sell, one to keep. Making them partners [[costs face|costs you face|costs some face]]. Buying it yourself [[costs money|costs cash|costs you money]].",
    left: {
      label: "Make them partners.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You make them shake hands in the walk-in freezer. They run it together, badly, and argue about pickles for twenty years."
    },
    right: {
      label: "Buy it yourself.",
      meters: { cash: "-m", respect: "+s" },
      result: "You buy the deli. Both brothers are insulted, then relieved, then come in every day for a sandwich they don't pay for."
    }
  },
  {
    id: "any_paid_in_food",
    title: "Paid in Food",
    tags: ["collections", "money"],
    cooldown: 14,
    speaker: "owner",
    slots: { owner: { person: "civilian" } },
    background: "bg.booth",
    text: "{owner}'s restaurant has paid you in food for six weeks: veal, lasagna, a birthday cake. Your envelope upstairs isn't made of lasagna. Keeping the food means paying the envelope yourself. Asking for cash sours a friend.",
    left: {
      label: "Cash from now on.",
      meters: { cash: "+s", respect: "-s" },
      result: "You ask for cash. {owner.first} pays, in exact change, and the portions get noticeably smaller."
    },
    right: {
      label: "Keep eating.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You keep eating. You gain eleven pounds and make up the envelope out of your own pocket. The cake was very good."
    }
  },
  {
    id: "any_the_alarm_code",
    title: "The Alarm Code",
    tags: ["scores", "law"],
    cooldown: 16,
    speaker: "guard",
    slots: { guard: { person: "townsman" } },
    background: "bg.night",
    text: "{guard}, a night guard at a Mercer Street jeweler, sells the alarm code for five thousand. He also has bad debts, and debts make men talk. Buying it ties you to a talker. Passing leaves the score to someone else.",
    left: {
      label: "Buy the code.",
      meters: { cash: "+m", heat: "+m" },
      result: "The code works. The safe opens. {guard.first} buys a new car the next week, which is the first thing the detectives notice."
    },
    right: {
      label: "Pass on it.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pass. Somebody else buys the code. The store is robbed a month later, and {guard.first} sings for a week to a grand jury."
    }
  },
  {
    id: "any_the_raffle",
    title: "The Raffle",
    tags: ["favors", "rituals"],
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "[[Saint Brendan's|The parish|Holy Cross|Our Lady of the Harbor]] is raffling a new [[Buick|Oldsmobile|station wagon]] to fix the roof. The monsignor asks, [[after Mass|at the bakery|on the church steps]], if you could see that [[a lot of|plenty of|a great many]] tickets get sold. He doesn't ask how. He prays for the roof, and for you.",
    left: {
      label: "Buy a hundred tickets.",
      meters: { cash: "-m", respect: "+s" },
      result: "You buy a hundred tickets and win the car. You give it back to be raffled again. The monsignor calls it a miracle, twice."
    },
    right: {
      label: "Have the crew sell them.",
      meters: { cash: "-s", heat: "+s", respect: "+s" },
      result: "The crew sells two thousand tickets in a week, door to door, very persuasively. The roof gets fixed. Nobody complains about the method."
    }
  }
]);
