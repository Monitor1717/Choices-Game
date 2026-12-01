// Shared core cards that star a recurring character, for the street ranks.
// Asks, tests, payback (bond -2 or lower), and payoffs (bond +2 or higher).
// These are not arc beats. The arcs arrive in Milestone 2.
Game.pack("mafia").cards([

  // ================= Renzo =================
  {
    id: "core_renzo_loan",
    title: "Good for It",
    tags: ["favors", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "renzo",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.bar",
    text: "{renzo} needs {sum} by [[Friday|Thursday|the weekend]] and won't say why, which means it's [[a woman, a horse, or both|a woman or a horse|a horse, a woman, or a card game]]. “You know I'm good for it,” he says. You know [[nothing of the kind|no such thing|nothing of the kind]].",
    left: {
      label: "Give it to him.",
      meters: { cash: "-s", respect: "+s" },
      add: { style_generous: 1 },
      cast: { renzo: { bond: 1 } },
      result: "He kisses your cheek and is gone before you can ask when. The day comes. He buys you [[a drink|a steak|a round]] with your money."
    },
    right: {
      label: "Refuse the loan.",
      meters: { respect: "-m", heat: "-s" },
      cast: { renzo: { bond: -1 } },
      result: "“No, sure. Forget it,” he says. He gets it somewhere worse, and tells people where he had to go."
    }
  },
  {
    id: "core_renzo_cuts_you_in",
    title: "Eating Alone",
    tags: ["scores", "favors"],
    when: { rank: { max: "soldier" }, cast: { renzo: { bond: { min: 2 } } } },
    weight: 16,
    speaker: "renzo",
    slots: { swag: { pool: "swag" } },
    background: "bg.night",
    text: "{renzo} has a line on {swag}, easy, and he could do it alone. He's cutting you in because, he says, he doesn't like eating by himself. It's the nicest thing anyone has said to you this year.",
    left: {
      label: "Keep your half. Tell nobody.",
      meters: { cash: "+l", heat: "+m" },
      result: "Half each, counted on the hood of his car. He overpays you by forty dollars, on purpose, and denies it."
    },
    right: {
      label: "Do it. Give {crumbs} his cut.",
      meters: { cash: "+m", loyalty: "+s" },
      cast: { renzo: { bond: -1 } },
      result: "{crumbs} takes his piece off the top. {renzo} watches it go. “I invite you to dinner,” he says, “and you bring your father.”"
    }
  },
  {
    id: "core_renzo_tells_it",
    title: "The Fourth Bar This Week",
    tags: ["disputes", "crew"],
    when: { rank: { max: "soldier" }, cast: { renzo: { bond: { max: -2 } } } },
    weight: 20,
    speaker: "renzo",
    slots: { bar: { pool: "bar" } },
    background: "bg.bar",
    text: "{renzo} has been telling people about the time you [[froze on the fire escape|threw up at the wake|called a made man “sir”|got lost on the way to a job]]. He tells it well. {bar|cap} is the fourth bar this week, and the story has grown a second act.",
    left: {
      label: "Buy him off. A round, a loan.",
      meters: { cash: "-m", respect: "-s" },
      cast: { renzo: { bond: 1 } },
      result: "He takes the money and retires the story. “It was getting stale anyway,” he says. He keeps the second act for later."
    },
    right: {
      label: "Tell a worse story about him.",
      meters: { respect: "+m", loyalty: "-s" },
      cast: { renzo: { bond: -1 } },
      result: "Yours is better, because yours is true. The crew picks sides over the next week. {crumbs} hates sides."
    }
  },

  // ================= Crumbs =================
  {
    id: "core_crumbs_omen",
    title: "A Nun Getting Out of a Taxi",
    tags: ["orders", "scores"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    slots: { swag: { pool: "swag" } },
    background: "bg.bakery",
    text: "{crumbs} won't do business today. On the way in he saw [[a nun getting out of a taxi|a hat on a bed, through a window|a one-legged pigeon|the number thirteen on a bus]], and that's that. There's {swag} waiting at the rest stop, and it won't wait for his nerves.",
    left: {
      label: "Go without his blessing.",
      meters: { cash: "+l", loyalty: "-l" },
      cast: { crumbs: { bond: -1 } },
      result: "It goes fine. That's what he can't forgive. He takes his end with two fingers, like it might be cursed."
    },
    right: {
      label: "Respect the omen.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "The load goes to somebody with no religion. {crumbs} lights a candle and says you'll thank him. You don't."
    }
  },
  {
    id: "core_crumbs_good_route",
    title: "The Dock Road Pickups",
    tags: ["money", "crew"],
    when: { rank: { max: "soldier" }, cast: { crumbs: { bond: { min: 2 } } } },
    weight: 16,
    maxPerRun: 2,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} is giving you [[the Dock Road|the Flats|the Heights]] pickups: six stops, all of them easy, all of them generous at Christmas. He does it in front of everyone, with his hand on your neck. “This one I don't worry about.” Yesterday that route was {mazzeo}'s.",
    left: {
      label: "Take the route.",
      meters: { cash: "+l", loyalty: "+s" },
      cast: { mazzeo: { bond: -1 } },
      result: "Six stops, six envelopes, no arguments. {mazzeo} watches you leave every Thursday and adjusts his cuffs."
    },
    right: {
      label: "Ask to split it with {mazzeo}.",
      meters: { cash: "+m", respect: "-s" },
      cast: { mazzeo: { bond: 1 } },
      result: "{mazzeo} takes his half back like a man accepting an apology. He's nearly civil to you for a month."
    }
  },
  {
    id: "core_crumbs_grease_trap",
    title: "A Good Earner Isn't Above Anything",
    tags: ["orders", "crew"],
    when: { rank: { max: "soldier" }, cast: { crumbs: { bond: { max: -2 } } } },
    weight: 20,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} has a job for you, and he saves it until the room is [[full|full|packed]]. The grease trap behind the bakery hasn't been cleaned since [[the last guy he was mad at|a previous administration|before your time]]. “A good earner,” he says, “isn't above anything.”",
    left: {
      label: "Pay a kid to do it.",
      meters: { cash: "-s", respect: "+s", loyalty: "-m" },
      result: "The kid does a fine job. {crumbs} pays the kid a compliment and looks at you while he does it."
    },
    right: {
      label: "Clean the grease trap.",
      meters: { loyalty: "+s", respect: "-m" },
      cast: { crumbs: { bond: 1 } },
      result: "It takes four hours and a coat you'll never wear again. He inspects it with a flashlight. “See?” he says. “Was that so hard.”"
    }
  },
  {
    id: "core_deacon_walks_through",
    title: "And Whose Are You",
    tags: ["rituals", "orders"],
    when: { rank: { max: "soldier" }, not: { origin: "nephew" } },
    weight: 8,
    cooldown: 20,
    speaker: "deacon",
    background: "bg.bakery",
    text: [
      { when: { origin: "fresh_out" },
        say: "{deacon|cap} comes through the bakery once a year, like a [[bishop|cardinal|pope on tour]]. He stops in front of you and the room stops with him. “Ten years,” he says [[softly|very softly|quietly]]. “And never a name. [[Remind me what we did for you|Tell me what we did for you|What did we do for you]].”" },
      "{deacon|cap} comes through [[the bakery|the club|the social club]] once a year, like a [[bishop|cardinal|pope on tour]]. Today he stops in front of you, and the whole room stops with him. “And whose are you?” he asks, very softly. {crumbs} is across the room with his mouth full."
    ],
    left: {
      label: "Say you're with {crumbs}.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "He nods and moves on, and the room starts again. {crumbs} swallows. Afterward he tells you that was exactly right."
    },
    right: {
      label: "Tell him your name.",
      meters: { respect: "+m", loyalty: "-m" },
      cast: { deacon: { bond: 1 }, crumbs: { bond: -1 } },
      result: "He repeats it once, the way a man tries a key. Then he says it to {crumbs}, as a question. {crumbs} doesn't enjoy the question."
    }
  },

  // ================= Decimal =================
  {
    id: "core_decimal_probability",
    title: "Ninety-One Percent",
    tags: ["vice", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "decimal",
    background: "bg.office",
    text: "{decimal} never gives tips. He gives [[probabilities|probabilities|odds, to two decimals]]. Tonight he says there's a [[ninety-one|ninety-three|ninety-four]] percent chance that the [[third race|main event|late game]] isn't being decided by the athletes, and he looks at you over his glasses [[for a while|for a long time|until you look away]].",
    left: {
      label: "Report the fix to {crumbs}.",
      meters: { loyalty: "+m", respect: "-s" },
      cast: { decimal: { bond: -1 } },
      result: "{crumbs} has a word with him about what stays in the book. {decimal} revises his estimate of you, downward, to two places."
    },
    right: {
      label: "Bet big.",
      meters: { cash: "+l", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "It comes in. You collect at three windows so nobody sees the whole number. {decimal} sees it anyway. That's his job."
    }
  },
  {
    id: "core_decimal_collects",
    title: "Near the Top of the Sheet",
    tags: ["money", "vice"],
    when: { flags: { has: ["owes_decimal"] }, since: { owes_decimal: { min: 3 } } },
    weight: 30,
    cooldown: 5,
    speaker: "decimal",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "It's {day}, and {decimal} has the week's sheet. Your name is on it, [[near the top|third from the top|at the top]], next to a number that has grown [[the way they do|the way numbers do|since last time|a little|the way his always do]]. “I don't enjoy this,” he says. He doesn't look like a man not enjoying something.",
    left: {
      label: "Pay the interest only.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You pay the vig and the number stays where it is. He draws a small box next to your name and leaves it empty."
    },
    right: {
      label: "Pay it all off.",
      meters: { cash: "-l", respect: "+s" },
      clear: ["owes_decimal"],
      result: "He erases your name and blows the rubber off the page. “Pencil,” he says. “I told you.”"
    }
  },

  // ================= Prokop, Lindqvist, Okoro =================
  {
    id: "core_prokop_lunch",
    title: "The Most Expensive Thing on the Menu",
    tags: ["law"],
    when: { rank: { max: "soldier" } },
    speaker: "prokop",
    background: "bg.booth",
    text: "{prokop} slides into the booth across from you and orders [[the most expensive thing on the menu|the steak|the surf and turf]], on you. There's a [[complaint|complaint|grievance]] with your name on it sitting on his desk. He says it could stay on his desk [[a long time|for years|forever]]. [[Desks are like that.|Desks are funny that way.|Paper is patient.]]",
    left: {
      label: "Buy lunch. No bribe.",
      meters: { heat: "+m", cash: "-s", respect: "+s" },
      cast: { prokop: { bond: -1 } },
      result: "He finishes his lunch, wipes his mouth, and says the complaint has legs after all. He leaves you the check and no tip."
    },
    right: {
      label: "Bribe him to bury it.",
      meters: { heat: "-l", cash: "-m" },
      cast: { prokop: { bond: 1 } },
      result: "The envelope goes under his napkin. The complaint goes under other complaints. He orders dessert to go."
    }
  },
  {
    id: "core_prokop_tip",
    title: "You'll Owe Me One",
    tags: ["law", "favors"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["owes_prokop"] } },
    speaker: "prokop",
    background: "bg.night",
    text: "{prokop} calls from [[a payphone|a diner|the precinct basement]]. There will be [[a raid on the Friday game|plainclothes at the rest stop tonight|a warrant for the garage on Kiln Street]], and he's telling you first, for nothing. “You'll owe me one,” he says, and hangs up before you can ask [[the price of one|what one costs|the price]].",
    left: {
      label: "Tell {crumbs} who called.",
      meters: { loyalty: "+s", heat: "-s" },
      cast: { prokop: { bond: -1 } },
      result: "{crumbs} moves everything by sundown and sends {prokop} a ham, with a card. {prokop} didn't want a card. Cards are evidence."
    },
    right: {
      label: "Use the tip. Tell nobody.",
      meters: { heat: "-l", cash: "-s" },
      set: ["owes_prokop"],
      result: "You're somewhere else that night, with a receipt. The detectives kick in an empty room. You owe a cop one of something."
    }
  },
  {
    id: "core_prokop_calls_it_in",
    title: "Nothing to the Dentist",
    tags: ["law", "favors"],
    when: { rank: { max: "soldier" }, flags: { has: ["owes_prokop"] }, since: { owes_prokop: { min: 3 } } },
    weight: 24,
    speaker: "prokop",
    slots: { dentist: { person: "townsman" } },
    background: "bg.booth",
    text: "{prokop} wants his one. His ex-wife's new boyfriend, a dentist named {dentist}, has a new car, and {prokop} would like it to have an accident. Nothing to the dentist. He's very clear about that. Mostly clear.",
    left: {
      label: "Pay cash instead of the favor.",
      meters: { cash: "-m", respect: "-s" },
      clear: ["owes_prokop"],
      result: "He takes the money and looks disappointed in you, which from him is something. The dentist keeps his car."
    },
    right: {
      label: "Wreck the dentist's car.",
      meters: { heat: "+s", respect: "+m" },
      clear: ["owes_prokop"],
      cast: { prokop: { bond: 1 } },
      result: "A cinder block through the windshield and four flat tires. {dentist.first} reports it to the police. {prokop} takes the report himself."
    }
  },
  {
    id: "core_lindqvist_retainer",
    title: "A Very Sound Sleeper",
    tags: ["law", "money"],
    when: { rank: { max: "soldier" }, flags: { lacks: ["did_pay_retainer"] } },
    maxPerRun: 2,
    speaker: "lindqvist",
    background: "bg.office",
    text: "{lindqvist} would like to discuss a retainer. [[Five|Ten|Seven]] thousand, kept on account, and when you call from a precinct at [[four|three|five]] in the morning, he picks up. Without it, he says, he's a very sound sleeper. He has billed you for [[this conversation|this call|the coffee]].",
    left: {
      label: "Pay the retainer.",
      meters: { cash: "-l", heat: "-m" },
      set: ["did_pay_retainer"],
      result: "He gives you a card with a second number written on the back in ink. “That one I answer,” he says."
    },
    right: {
      label: "Skip the retainer.",
      meters: { cash: "-s", respect: "+s" },
      cast: { lindqvist: { bond: -1 } },
      result: "He sends an invoice for the lunch. You pay it. He files you under clients who will be sorry."
    }
  },
  {
    id: "core_picked_up",
    title: "The Sandwich Is Also a Question",
    tags: ["law"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { bar: { pool: "bar" } },
    background: "bg.precinct",
    text: "Two detectives lift you off the sidewalk outside {bar} and hold you [[nineteen|twenty-two|thirty]] hours on nothing. They ask about {crumbs} and the linen company. They offer you a sandwich. The sandwich is also a question.",
    left: [
      { when: { flags: { has: ["did_pay_retainer"] } },
        label: "Call {lindqvist}.",
        meters: { heat: "-m", loyalty: "-s" },
        result: "He's there in forty minutes, in a tie, at four in the morning. The retainer wasn't a waste. {crumbs} asks why you needed him." },
      { label: "Ask for a lawyer.",
        meters: { heat: "-m", cash: "-m" },
        result: "A lawyer you've never met gets you out by noon and bills you like a hospital. He calls you by the wrong name twice." }
    ],
    right: {
      label: "Say nothing. Eat nothing.",
      meters: { heat: "+s", loyalty: "+l", respect: "+s" },
      add: { style_quiet: 1 },
      result: "All those hours of the wall. They let you go with a headache and a warning. At the bakery, somebody has saved you a plate."
    }
  },
  {
    id: "core_okoro_paper_cup",
    title: "The Gray Sedan",
    tags: ["law"],
    when: { rank: { max: "soldier" } },
    weight: 8,
    speaker: "okoro",
    background: "bg.street",
    text: "A [[gray|tan|dark blue]] sedan has been at the end of the block [[all week|since Monday|for days]]. Today the window comes down and {okoro} raises a paper cup at you, friendly, like a neighbor. She has a [[camera|long lens|notebook]] on the dashboard and all the time in the world.",
    left: {
      label: "Wave back. Don't hide.",
      meters: { respect: "+s", heat: "+s" },
      result: "You wave. She smiles and takes the picture. It's a good picture. You'll see it again some day, enlarged."
    },
    right: {
      label: "Stay off the block a while.",
      meters: { heat: "-m", cash: "-s" },
      result: "You let somebody else make your pickups for two weeks. He's honest about most of it. The sedan gets bored."
    }
  },

  // ================= Mrs. Dunleavy, Handshakes =================
  {
    id: "core_dunleavy_tea",
    title: "When It Suits You",
    tags: ["favors"],
    when: { rank: { max: "soldier" } },
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} sends a boy to say she'd like a word, when it suits you. At the union hall she pours the [[tea|coffee|tea]] herself. [[One of her men|A crane man of hers|Her best checker]] has a son in the [[Fourth|Ninth|Second]] Precinct lockup, and she has heard you know which doors are soft there.",
    left: {
      label: "Tell her to ask {crumbs}.",
      meters: { loyalty: "+s", respect: "-m" },
      cast: { dunleavy: { bond: -1 } },
      result: "“I asked you,” she says, and takes your cup away half full. On the docks a thing like that is remembered by name."
    },
    right: {
      label: "Get the kid out.",
      meters: { cash: "-s", respect: "+m", loyalty: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "It costs you a favor and a bottle. The boy is home for supper. She sends a fruit crate with no note. The crate is the note."
    }
  },
  {
    id: "core_handshakes_drink",
    title: "A Drink You Did Not Order",
    tags: ["rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "rival",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{rival} from the crew across the bridge buys you a drink you didn't order. He says they hear good things over there. He says {crumbs} is cheap, which isn't news, and that {tramontana} isn't, which might be.",
    left: {
      label: "Drink, and turn him down.",
      meters: { loyalty: "+s", cash: "-s" },
      cast: { tramontana: { bond: -1 } },
      result: "You leave money on the bar for the drink. It gets back across the bridge that you pay for your own. It was meant to."
    },
    right: {
      label: "Ask what switching pays.",
      meters: { cash: "+s", loyalty: "-m" },
      cast: { tramontana: { bond: 1 } },
      result: "He names a number and slides an envelope over, “for listening.” You take it. Listening has never paid before."
    }
  },
  {
    id: "core_fruit_basket",
    title: "A Fruit Basket",
    tags: ["rivals", "orders"],
    when: { rank: { max: "soldier" } },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{tramontana} has opened a [[card game|dice game|poker game]] [[two blocks|three blocks|a block]] inside {crumbs}'s territory and sent {crumbs} a fruit basket, which in this family is a legal filing. {crumbs} wants the game visited. He doesn't want to know [[the details|how|anything else]].",
    left: {
      label: "Visit politely. Take a cut.",
      meters: { cash: "+s", loyalty: "+s", respect: "-m" },
      result: "You sit in for an hour, lose [[a little|forty dollars|a hand on purpose]], and leave with [[ten|twelve|fifteen]] percent in an envelope. The game stays open. So does the question."
    },
    right: {
      label: "Turn the tables over.",
      meters: { respect: "+l", loyalty: "+s", heat: "+s" },
      add: { style_violent: 1 },
      cast: { tramontana: { bond: -1 } },
      result: "You flip the first table and the dealer flips the second for you, to save time. {tramontana} sends another basket. [[Smaller.|No pears.|Mostly lemons.]]"
    }
  },

  // ================= Bernie =================
  {
    id: "core_bernie_dinner",
    title: "Another Couple",
    tags: ["home"],
    when: { rank: { max: "soldier" }, cast: { bernie: { status: "active" } } },
    speaker: "bernie",
    background: "bg.home",
    text: "{bernie} has made [[dinner|a roast|lasagna]], lit [[a candle|two candles|the good candles]], and invited another couple: civilians, who sell [[insurance|real estate|insurance and annuities]]. It's tonight. It's also the night {crumbs} counts the week, and {crumbs} doesn't count without a full table.",
    left: {
      label: "Go to the count.",
      meters: { loyalty: "+s", cash: "+s" },
      cast: { bernie: { bond: -1 } },
      result: "You come home at [[two|one|three]]. The candle has burned down to the saucer and four plates are still on the table. That's the message."
    },
    right: {
      label: "Go to dinner.",
      meters: { loyalty: "-s", heat: "-s" },
      cast: { bernie: { bond: 1 } },
      result: "You talk about [[deductibles|mortgage rates|their kitchen remodel]] for [[three|four]] hours. Nobody kisses your ring or asks you for anything. It's unsettling."
    }
  },
  {
    id: "core_bernie_cousin",
    title: "As Family",
    tags: ["home", "money"],
    when: { rank: { max: "soldier" }, cast: { bernie: { status: "active" } } },
    speaker: "bernie",
    slots: {
      cousin: { person: "townie" },
      sum:    { pool: "sum", tags: ["mid"] }
    },
    background: "bg.home",
    text: "{bernie} has a cousin, {cousin}, who wants to open [[a tanning salon|a video store|a place that sells only candles|a car phone dealership]] and needs {sum}. {bernie} asks you to lend it as family: no points, no paper, and no visits.",
    left: {
      label: "Lend it as family.",
      meters: { cash: "-m", respect: "-s" },
      add: { style_generous: 1 },
      cast: { bernie: { bond: 1 } },
      result: "{cousin.first} cries and promises you a free membership. The crew hears you're lending at zero and several of them need to talk."
    },
    right: {
      label: "Lend it as business.",
      meters: { cash: "+s", heat: "+s" },
      cast: { bernie: { bond: -1 } },
      result: "Three points, like anyone. {cousin.first} pays on time and stops coming to holidays. {bernie} counts the empty chair out loud."
    }
  },
  {
    id: "core_bernie_tablecloths",
    title: "A Restaurant With Tablecloths",
    tags: ["home"],
    when: { rank: { max: "soldier" }, cast: { bernie: { status: "active" } } },
    speaker: "bernie",
    slots: { bar: { pool: "bar" } },
    background: "bg.home",
    text: "{bernie} wants [[one night|one evening|one dinner]]: a restaurant with tablecloths, where nobody comes over to the table[[| all night| during dinner]], kisses you, and looks at {bernie} like [[furniture|a coat rack|the help]]. You know of no such restaurant in [[Port Calder|Port Calder|the whole city]].",
    left: {
      label: "Drive out of town to eat.",
      meters: { cash: "-m", heat: "-s" },
      cast: { bernie: { bond: 1 } },
      result: "Nobody knows you there. The waiter is rude to you, and {bernie} laughs so hard the next table looks over. Worth every dollar."
    },
    right: {
      label: "Go where they know you.",
      meters: { respect: "+s", cash: "-s" },
      cast: { bernie: { bond: -1 } },
      result: "At {bar}, nine men come over to the table. Each one kisses you and nods at {bernie}. {bernie} counts them on the drive home."
    }
  }
]);
