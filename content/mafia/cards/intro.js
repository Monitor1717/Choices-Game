// Intro cards: two per origin, shown in order at the start of a career.
// The first shows where you stand. The second is the first real decision,
// and it plants the first thing that comes back later.
Game.pack("mafia").cards([

  // ---- The Street Kid ----
  {
    id: "intro_street_kid_1",
    title: "The Door",
    kind: "intro",
    tags: ["crew"],
    speaker: "mazzeo",
    background: "bg.bakery",
    text: [
      { when: { last: {} },
        say: "Six to six you hold the door at Passarelli & Sons Bakery. The last kid on this door was {last.name}, and nobody will say how that went. {mazzeo} drops his car keys in your hand. “Around the block. Not a scratch.”" },
      "Six to six you hold the door at Passarelli & Sons Bakery. {crumbs} has not learned your name. Today {mazzeo} drops his car keys in your hand without looking at you. “Around the block. Not a scratch.”"
    ],
    left: {
      label: "Park the car.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "You park it like it is made of glass. He takes the keys back the same way he gave them."
    },
    right: {
      label: "Refuse. You work the door.",
      meters: { respect: "+m", loyalty: "-m" },
      cast: { mazzeo: { bond: -1 } },
      result: "He looks at you for the first time. It isn't an improvement."
    }
  },
  {
    id: "intro_street_kid_2",
    title: "The First Envelope",
    kind: "intro",
    tags: ["money"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Your first score clears eleven hundred dollars, and nobody has said how much belongs to {crumbs}. {renzo} says half. {renzo} also said the dog was friendly. Half costs money. Less costs {crumbs}' trust.",
    left: {
      label: "Give half.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "{crumbs} counts it, nods, and goes back to his coffee. That's what approval looks like here."
    },
    right: {
      label: "Give a third. Keep the rest.",
      meters: { cash: "+m", loyalty: "-m" },
      set: ["did_light_envelope"],
      add: { style_greedy: 1 },
      cast: { crumbs: { bond: -1 } },
      result: "He counts it twice. “Next time I count it once,” he says. He doesn't smile back."
    }
  },

  // ---- The Nephew ----
  {
    id: "intro_nephew_1",
    title: "Rosalba's Boy",
    kind: "intro",
    tags: ["crew"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: [
      { when: { flags: { has: ["heir"] }, last: {} },
        say: "First day at the bakery. {deacon|cap} told every crew you're {last.name}'s family. {crumbs} pulls out a chair. “That was {last.first}'s chair. Sit. They're watching.” Sitting looks soft. Asking for work costs loyalty." },
      { when: { last: {} },
        say: "Your first day at Passarelli & Sons Bakery. {crumbs} pulls out a chair by the window. “Sit. Watch. That's the job.” The last one who sat there was {last.name}. Sitting looks soft. Asking for real work costs loyalty." },
      "Your first day at Passarelli & Sons Bakery. {crumbs} has been told to keep you busy and keep you breathing. He pulls out a chair by the window. “Sit. Watch. That's the job.” The whole crew is being very polite."
    ],
    left: {
      label: "Sit by the window.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You watch the street for nine hours. Somebody brings you a pastry, like you are visiting."
    },
    right: {
      label: "Ask for real work.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "{crumbs} looks at the ceiling for a while. “Sweep,” he says. It's real, and it's work."
    }
  },
  {
    id: "intro_nephew_2",
    title: "Paid in Advance",
    kind: "intro",
    tags: ["money"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} holds up an envelope in your mother's handwriting. “Your end for the month. Paid in advance.” The back room laughs. Keeping it looks like a mama's boy. Paying your own costs money.",
    left: {
      label: "Keep the free envelope.",
      meters: { cash: "+m", respect: "-s" },
      result: "{crumbs} puts it in his jacket. “Tell your mother thank you.” The back room hears that too."
    },
    right: {
      label: "Send it back. Pay your own.",
      meters: { cash: "-m", respect: "+m" },
      set: ["did_return_envelope"],
      cast: { rosalba: { bond: -1 } },
      result: "You pay out of your own pocket and drive the envelope home. Your mother takes it back like a failed exam."
    }
  },

  // ---- Fresh Out ----
  {
    id: "intro_fresh_out_1",
    title: "The Gate",
    kind: "intro",
    tags: ["crew"],
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.yard",
    text: [
      { when: { last: {} },
        say: "Ten years, four months. The gate opens on a parking lot with one car in it, and the car isn't for you. Then a bakery van pulls in. The kid driving asks if you knew {last.name}. Everybody inside did." },
      "Ten years, four months. The gate opens on a parking lot with one car in it, and the car is not for you. Then a bakery van pulls in. The kid driving was in grade school when you went away. “{crumbs} sent me. Sorry I'm late.”"
    ],
    left: {
      label: "Get in the van.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You ride home between two racks of rolls. It's the best thing you have smelled in ten years."
    },
    right: {
      label: "Refuse the ride. Walk.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You walk a mile with the van crawling behind you. {kid.first} tells the whole bakery. Most of them like the story."
    }
  },
  {
    id: "intro_fresh_out_2",
    title: "Welcome Home",
    kind: "intro",
    tags: ["money"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} hugs you a long time, then hands you an envelope. “To get you on your feet.” It's thin, for ten years. The bakery is watching. Thanking him looks small. Asking where the rest is costs his goodwill.",
    left: {
      label: "Say thank you.",
      meters: { cash: "+s", loyalty: "+s", respect: "-s" },
      result: "“That's my guy,” {crumbs} says, and the room breathes out. You put ten years in your inside pocket. It fits easily."
    },
    right: {
      label: "Ask where the rest is.",
      meters: { cash: "+s", respect: "+s", loyalty: "-m" },
      set: ["arc_owed_asked"],
      result: "“It's coming,” {crumbs} says. He says it the way people say it about spring."
    }
  },

  // ---- The Accountant ----
  {
    id: "intro_accountant_1",
    title: "Four Thousand Short",
    kind: "intro",
    tags: ["money"],
    speaker: "archie",
    background: "bg.office",
    text: [
      { when: { last: {} },
        say: "Above {archie}'s dry cleaner, under one lamp, the week comes out four thousand short. {archie} looks at the figure, then at you. “{last.name} sat in that chair,” he says. “Make it come out.”" },
      "Above {archie}'s dry cleaner, under one lamp, the week comes out four thousand short. {archie} looks at the figure, then at you. “Make it come out,” he says, and goes home to bed."
    ],
    left: {
      label: "Cook the books to cover it.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You move a number from one column to another. It's the most important thing anyone has taught you, and nobody did."
    },
    right: {
      label: "Hunt down the missing money.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "It went to {archie}'s brother-in-law. {archie} thanks you in the voice people use for a dog that has learned to open doors."
    }
  },
  {
    id: "intro_accountant_2",
    title: "Decimal's Figures",
    kind: "intro",
    tags: ["money", "crew"],
    speaker: "decimal",
    background: "bg.office",
    text: "{decimal} drops his sports book on your desk. “{archie} says you're good. Check it.” You find a skim, years old. Covering it pays and makes you complicit. Naming the skimmer costs loyalty.",
    left: {
      label: "Cover for the skim.",
      meters: { loyalty: "+m", cash: "+s", respect: "-s" },
      set: ["knows_decimal_skim"],
      cast: { decimal: { bond: 1 } },
      result: "He takes the book back. “Good,” he says. You both know what you know now. It's the start of a long arrangement."
    },
    right: {
      label: "Show him who's skimming.",
      meters: { respect: "+m", loyalty: "-m" },
      cast: { decimal: { bond: -1 } },
      result: "He reads it like he has never seen it. “Typo,” he says. Nobody calls you furniture after that, which isn't the same as liking you."
    }
  },

  // ---- The Hitter ----
  {
    id: "intro_hitter_1",
    title: "The Christening",
    kind: "intro",
    tags: ["crew", "rituals"],
    speaker: "narrator",
    background: "bg.church",
    text: [
      { when: { last: {} },
        say: "A christening at the church on Ferry Street. Two hundred guests, and an empty chair on either side of you. An old woman says you sit the way {last.name} used to sit. {crumbs} is sweating through his collar." },
      "A christening at the church on Ferry Street. Two hundred guests, folding chairs, and an empty chair on either side of you. {crumbs} is sweating through his collar. The baby's grandmother asks you to hold him."
    ],
    left: {
      label: "Hold the baby.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "He sleeps on your shoulder through the whole Mass. Afterward three people tell you that you have a gift. None of them sit down."
    },
    right: {
      label: "Refuse to hold the baby.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "She takes the baby back, relieved, and you feel the whole church agree with her."
    }
  },
  {
    id: "intro_hitter_2",
    title: "A Slip of Paper",
    kind: "intro",
    tags: ["orders", "money"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} hands it to you in the bakery washroom, without looking: a name, an address, and a figure half what you charge. Doing it for half costs money. Demanding full price costs loyalty.",
    left: {
      label: "Do it for half.",
      meters: { loyalty: "+m", cash: "-m" },
      result: "You do it on a Tuesday, for half. {crumbs} pays you in a bread bag and washes his hands afterward, twice."
    },
    right: {
      label: "Demand full price.",
      meters: { cash: "+m", loyalty: "-s" },
      set: ["did_full_price"],
      add: { style_greedy: 1 },
      result: "{crumbs} goes upstairs and comes back with the difference. He counts it onto the sink. Word gets around that you have a price."
    }
  },

  // ---- The Driver ----
  {
    id: "intro_driver_1",
    title: "The Keys",
    kind: "intro",
    tags: ["crew"],
    speaker: "crumbs",
    background: "bg.street",
    text: [
      { when: { last: {} },
        say: "{crumbs} hands you the Deacon's car keys and one rule: “You don't hear. You don't remember. You drive.” The old man gets in the back, calls you {last.first}, then asks your name." },
      "{crumbs} hands you the Deacon's car keys and one rule: “You don't hear. You don't remember. You drive.” The old man gets in the back and asks your name."
    ],
    left: {
      label: "Tell him your name.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "He repeats it once, to file it. In the mirror, he keeps watching you."
    },
    right: {
      label: "Ask him where to.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "“Good,” he says. “That's the right answer to everything.” It's three years before he uses your name."
    }
  },
  {
    id: "intro_driver_2",
    title: "Turn It Up",
    kind: "intro",
    tags: ["crew", "orders"],
    speaker: "deacon",
    background: "bg.night",
    text: "Driving back from the linen plant, {deacon} tells {crumbs} that {renzo} will be passed over this year. Then: “Turn the radio up, kid.” Forgetting it looks meek. Remembering it costs some trust, if he notices.",
    left: {
      label: "Turn it up. Forget it.",
      meters: { loyalty: "+s", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You turn it up and hum along. You're good at humming. It's going to be most of the job."
    },
    right: {
      label: "Turn it up. Remember it.",
      meters: { respect: "+m", loyalty: "-s" },
      set: ["knows_renzo_passed"],
      result: "You hum. You also file it away, next to the price of gas and the old man's blood type."
    }
  },
  {
    id: "intro_widow_1",
    title: "The Repast",
    kind: "intro",
    tags: ["rituals", "crew"],
    speaker: "deacon",
    background: "bg.church",
    text: [
      { when: { flags: { has: ["heir"] }, last: {} },
        say: "At the repast, {deacon} holds your hands. The trucks were {last.name}'s before they were Vic's. The seat is yours until things settle. Thanking him looks meek. Claiming it now costs loyalty." },
      { when: { last: {} },
        say: "After the funeral, at the repast, {deacon} says Vic's seat is yours until things settle. The last time he said that, it was to {last.name}. Thanking him looks meek. Claiming it now costs loyalty." },
      "After the funeral, at the repast, {deacon} says Vic's seat is yours until things settle. Every captain hears him say until. Thanking him looks meek. Claiming it now costs loyalty."
    ],
    left: {
      label: "Thank him.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You thank him, and you mean it, and you hear the until again in your sleep. The captains eat the ziti and watch you eat nothing."
    },
    right: {
      label: "Claim Vic's seat now.",
      meters: { respect: "+s", loyalty: "-s" },
      cast: { deacon: { bond: -1 } },
      result: "You say it quietly, so only he hears. {deacon|cap} lets go of your hands, smiles, and says that's exactly what Vic would have said."
    }
  },
  {
    id: "intro_widow_2",
    title: "The Kitchen Table",
    kind: "intro",
    tags: ["crew", "money"],
    speaker: "nico",
    background: "bg.home",
    text: "{nico} comes by the house with the week's envelopes and sits in Vic's chair at the kitchen table without asking. He starts to explain the trucking business to you, slowly, the way you would to a child.",
    left: {
      label: "Let him explain.",
      meters: { cash: "+s", respect: "-s" },
      result: "You let him explain all of it. He gets three things wrong. You write them down, after he leaves, in Vic's old ledger."
    },
    right: {
      label: "Order him out of Vic's chair.",
      meters: { respect: "+s", cash: "-s" },
      cast: { nico: { bond: -1 } },
      result: "He gets out of the chair. He keeps the envelopes a moment longer than he has to, so you have to reach. You reach."
    }
  },
  {
    id: "intro_ex_cop_1",
    title: "No Pension",
    kind: "intro",
    tags: ["crew", "law"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: [
      { when: { last: {} },
        say: "{crumbs} looks at you across the counter the way you used to look at men across a table. “Fourteen years a cop. You worked the {last.name} thing?” You didn't. He doesn't believe you. “Show me useful.”" },
      "{crumbs} looks at you across the counter the way you used to look at men across a table with a tape recorder on it. “Fourteen years a cop,” he says. “Now you want to be useful. Show me useful.”"
    ],
    left: {
      label: "Offer up what you know as a cop.",
      meters: { loyalty: "+s", heat: "+s" },
      result: "He asks you who the new captain at the Fourth is. You tell him, and his wife's name, and where he parks. {crumbs} pours you a coffee."
    },
    right: {
      label: "Offer to work, not talk.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "{crumbs} snorts and sends you to collect from a dry cleaner. You do it fast and clean. He hates how good you're at it."
    }
  },
  {
    id: "intro_ex_cop_2",
    title: "Walt",
    kind: "intro",
    tags: ["law", "favors"],
    speaker: "prokop",
    background: "bg.booth",
    text: "{prokop}, your old partner, finds you at the diner your first week out. He still knows your coffee order, and where you work now. Letting him buy draws heat. Paying for both costs money.",
    left: {
      label: "Let him buy.",
      meters: { cash: "+s", heat: "+s" },
      cast: { prokop: { bond: 1 } },
      result: "He buys. You talk about everything except work for two hours. He leaves a tip like a man who has never paid alimony."
    },
    right: {
      label: "Pay for both.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pay for both. He lets you. It's the first time in fourteen years you have picked up the check, and you both notice."
    }
  },
  {
    id: "intro_dock_kid_1",
    title: "Your Father's Hook",
    kind: "intro",
    tags: ["favors", "home"],
    speaker: "dunleavy",
    background: "bg.docks",
    text: [
      { when: { last: {} },
        say: "{dunleavy} hands you your father's cargo hook at the union hall. The last hook she handed over went to {last.name}. She has heard who you've been driving for, and she'd like to hear it from you." },
      "{dunleavy} hands you your father's cargo hook at the union hall, wrapped in a Local 9 shirt. She signed your card herself when you were sixteen. She has heard who you have been driving for, and she would like to hear it from you."
    ],
    left: {
      label: "Tell her the truth.",
      meters: { respect: "+s", loyalty: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "You tell her. She nods for a long time. “Your father ran numbers off pier four for twenty years,” she says. “He was also careful.”"
    },
    right: {
      label: "Lie. Say you just drive.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You say it's just driving. She says of course it is, and gives you the hook anyway. It's heavier than you remember."
    }
  },
  {
    id: "intro_dock_kid_2",
    title: "Better Pay",
    kind: "intro",
    tags: ["crew", "money"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} slides you two weeks of union scale for one night on pier six. He'd like a crane slow on Thursday. Taking it pays and draws heat. Sending him to Dunleavy costs his goodwill.",
    left: {
      label: "Take the envelope.",
      meters: { cash: "+s", heat: "+s" },
      cast: { crumbs: { bond: 1 } },
      result: "You take it. Thursday the crane is slow. Something comes off a ship that isn't on any list, and nobody on the pier looks at it."
    },
    right: {
      label: "Refuse. Send him to Dunleavy.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "{crumbs} laughs, without much in it. “I don't ask her,” he says. “I ask you. That's the whole point of you.”"
    }
  },
  {
    id: "intro_front_1",
    title: "The Corner Booth",
    kind: "intro",
    tags: ["money", "crew"],
    speaker: "crumbs",
    background: "bg.booth",
    text: [
      { when: { last: {} },
        say: "{crumbs} sits in the corner booth of your restaurant, which he now calls his office. {last.name} ate in that booth every Friday, once. The loan is due. He'd rather not be paid, he says. He'd rather be partners." },
      "{crumbs} sits in the corner booth of your restaurant, which he now calls his office. The loan that kept the doors open is due. He would rather not be paid, he says. He would rather be partners."
    ],
    left: {
      label: "Agree to be partners.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "He shakes your hand and orders the veal, on the house, which is now partly his house. He tips the waiter better than you pay him."
    },
    right: {
      label: "Ask for more time.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "He gives you a month, and eats in the booth every night of it. Your regulars start asking who the man in the corner is."
    }
  },
  {
    id: "intro_front_2",
    title: "The Register",
    kind: "intro",
    tags: ["home", "money"],
    speaker: "bernie",
    background: "bg.bar",
    text: "{bernie} has worked your register for eleven years and knows the price of everything. Four men in the back booth didn't pay tonight, and {bernie} would like to know why.",
    left: {
      label: "Tell the truth.",
      meters: { respect: "+s", heat: "+s" },
      cast: { bernie: { bond: 1 } },
      result: "You tell the truth. {bernie} listens, rings up a coffee for nobody, and says, “Then we need a second drawer.”"
    },
    right: {
      label: "Lie. Say they're old friends.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { bernie: { bond: -1 } },
      result: "{bernie} says nothing and closes the drawer harder than it needs. The next night the four men pay. Somebody has been talking to them."
    }
  },
  {
    id: "intro_ci_1",
    title: "The Signature",
    kind: "intro",
    tags: ["law", "favors"],
    speaker: "okoro",
    background: "bg.precinct",
    text: [
      { when: { last: {} },
        say: "{okoro} slides the paper across the table, with a pen. A file marked {last.name} sits on the chair beside her, closed. Two kilos in your trunk is twelve years. Your signature is none. She doesn't say please." },
      "{okoro} slides the paper across the table, with a pen. Two kilos in your trunk is twelve years. Your signature is none. She does not say please. She does not have to."
    ],
    left: {
      label: "Sign it.",
      meters: { heat: "-s", respect: "-s" },
      cast: { okoro: { bond: 1 } },
      result: "You sign. She folds it into a file with your name on the tab, already typed. She had it ready before you sat down."
    },
    right: {
      label: "Ask for terms.",
      meters: { heat: "+s", cash: "-s" },
      result: "You ask for terms. She lets you sit in the room for six hours. Then you sign, and she gives you the terms she was always going to give you."
    }
  },
  {
    id: "intro_ci_2",
    title: "Your First Envelope",
    kind: "intro",
    tags: ["crew", "collections"],
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} gives you your first collection: four bars, one envelope each. You have {okoro}'s number inside your shoe. Collecting every one draws heat. Going slow costs his trust.",
    left: {
      label: "Collect every one.",
      meters: { loyalty: "+s", heat: "+s" },
      cast: { crumbs: { bond: 1 } },
      result: "Four bars, four envelopes, not a dollar short. {crumbs} is pleased. {okoro} is more pleased, and asks for the names of the bars."
    },
    right: {
      label: "Go slow on the collections.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You take your time and learn every bartender's name. {crumbs} says you're slow. {okoro} says you're perfect."
    }
  },
  {
    id: "intro_orphan_1",
    title: "A Place at the Table",
    kind: "intro",
    tags: ["rituals", "orders"],
    speaker: "deacon",
    background: "bg.linen",
    text: [
      { when: { last: {} },
        say: "Three weeks after the Corvaias, {deacon} pours you a coffee in the back of the linen company. “{last.name} sat where you sit,” he says. “You were good at your work. Be good at it here.”" },
      "Three weeks after the Corvaias, {deacon} pours you a coffee in the back of the linen company. Your old captain's chair is in the corner, with a coat on it. “You were good at your work,” he says. “Be good at it here.”"
    ],
    left: {
      label: "Kiss his ring.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { deacon: { bond: 1 } },
      result: "You kiss his ring. He lets you hold his hand a moment longer than he needs to, so the men by the door can see."
    },
    right: {
      label: "Drink. Promise nothing.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You drink the coffee and say thank you, and nothing else. {deacon|cap} smiles. He has met proud men before. He has buried some."
    }
  },
  {
    id: "intro_orphan_2",
    title: "The Other Side",
    kind: "intro",
    tags: ["crew", "rivals"],
    speaker: "renzo",
    background: "bg.bar",
    text: "{renzo}, who was in the second car that night, buys you a drink on Ferry Street. He says he's glad it wasn't you. He says it twice. Drinking with him looks meek. Leaving costs loyalty.",
    left: {
      label: "Drink with him.",
      meters: { loyalty: "+s", respect: "-s" },
      cast: { renzo: { bond: 1 } },
      result: "You drink with him. He tells you a story about your old captain that's almost kind. You let him finish it."
    },
    right: {
      label: "Refuse his drink. Leave.",
      meters: { respect: "+s", loyalty: "-s" },
      cast: { renzo: { bond: -1 } },
      result: "You leave the drink where it is. {renzo} finishes it himself, slowly, looking at the door you went out of."
    }
  }
]);
