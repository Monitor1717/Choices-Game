// The Front's own cards (DESIGN.md 19.5). A legitimate business eaten from the
// inside, and a civilian learning what they are capable of. Three cards form the
// arc that ends in Silent Partner; two more lead to Full House (7.7). Kitchen
// Fire is the cash floor, set in origins.js.
Game.pack("mafia").cards([

  // ---- Arc: the signatures ----
  {
    id: "front_ten_percent",
    title: "Ten Percent",
    arc: "front_partner",
    tags: ["money", "crew"],
    when: { origin: "front", turn: { min: 3 }, cast: { crumbs: { status: "active" } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.booth",
    text: "{crumbs} brings papers to [[the corner booth|the bar|table six]]: ten percent of the restaurant, in exchange for this month's vig. [[Just paperwork, he says.|Just paperwork, he says.|A formality, he says.]] [[Partners should have paperwork.|Partners sign things.|Every partner has papers.]]",
    left: {
      label: "Pay the vig in cash.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "You pay it from the register, every dollar. {crumbs} counts it twice and puts the papers back in his coat, for later."
    },
    right: {
      label: "Sign for ten percent.",
      meters: { cash: "+s", respect: "-s" },
      set: ["arc_front_signed"],
      result: "You sign. {crumbs} folds the paper into his coat and orders dessert. For a month nothing changes, except who the waiters look at."
    }
  },
  {
    id: "front_forty_percent",
    title: "Forty Percent",
    arc: "front_partner",
    tags: ["money", "orders"],
    when: { origin: "front", flags: { has: ["arc_front_signed"] }, since: { arc_front_signed: { min: 2 } },
            cast: { crumbs: { status: "active" } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.booth",
    text: "The vig has grown, the way vig does. {crumbs} has new papers: forty percent, and the menu. The family would like the veal to cost more, and the wine to come from a cousin.",
    left: {
      label: "Sign for forty.",
      meters: { cash: "+s", respect: "-s" },
      set: ["arc_front_most"],
      result: "You sign. The veal goes up four dollars. The wine is terrible. Your regulars come less, and the family's friends come more."
    },
    right: {
      label: "Fight for the menu.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { crumbs: { bond: -1 } },
      result: "You keep your menu and your wine. {crumbs} keeps eating there, and starts sending health inspectors, who also eat there."
    }
  },
  {
    id: "front_the_deed",
    title: "The Deed",
    arc: "front_partner",
    tags: ["money", "home"],
    when: { origin: "front", flags: { has: ["arc_front_most"] }, since: { arc_front_most: { min: 2 } },
            cast: { crumbs: { status: "active" } } },
    weight: 85,
    maxPerRun: 3,
    cooldown: 10,
    speaker: "crumbs",
    background: "bg.booth",
    text: "One more paper: the deed, the liquor license, and the name on the awning, which was your father's. {crumbs} says you can stay on and run the floor. He has already had an apron made.",
    left: {
      label: "Sign the rest.",
      meters: { cash: "+s", heat: "+m" },
      end: "silent_partner",
      result: "You sign. {crumbs} hands you the apron, folded, with your name stitched on the pocket. It fits."
    },
    right: {
      label: "Refuse to sign the name.",
      meters: { respect: "-s", cash: "-s" },
      cast: { crumbs: { bond: -1 } },
      result: "You keep the deed and the name. {crumbs} keeps his forty percent, and lets you know, nicely, that he'll ask again."
    }
  },

  // ---- Toward Full House ----
  {
    id: "front_the_second_drawer",
    title: "The Second Drawer",
    tags: ["money", "law"],
    when: { origin: "front", turn: { min: 5 }, flags: { lacks: ["front_family_books"] } },
    weight: 32,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { counter: { person: "wiseguy" } },
    background: "bg.office",
    text: "{counter}, who counts for the family, wants to run their cash through your register: fake covers on slow nights, real money in the deposit. Restaurants are wonderful that way.",
    left: {
      label: "Open a second drawer.",
      meters: { cash: "+m", heat: "+s" },
      set: ["front_family_books"],
      result: "Tuesdays now do four thousand dollars on eleven customers. The bank manager says business must be booming. You say it is."
    },
    right: {
      label: "Keep your books clean.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "You keep your own books. {counter.first} finds a car wash instead, and the family remembers you had a choice."
    }
  },
  {
    id: "front_saturday_at_eight",
    title: "Saturday at Eight",
    tags: ["law", "money"],
    when: { origin: "front", flags: { has: ["front_family_books"] }, since: { front_family_books: { min: 4 } },
            meters: { heat: { min: 80 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bar",
    text: "Saturday at eight, every table full. A busboy says there are men in raincoats in the parking lot, and it isn't raining. The family's books are in your office, in your handwriting.",
    left: {
      label: "Burn the books.",
      meters: { cash: "-l", loyalty: "-m" },
      clear: ["front_family_books"],
      result: "You burn them in the pizza oven during the dessert rush. The men in raincoats leave at ten. The family wants to know where its records went."
    },
    right: {
      label: "Keep serving.",
      meters: { cash: "+s", heat: "+m" },
      end: "full_house",
      result: "You keep serving. The front door opens at eight-fifteen, and it isn't a customer."
    }
  },

  // ---- The deck ----
  {
    id: "front_the_back_room",
    title: "The Back Room",
    tags: ["crew", "home"],
    when: { origin: "front" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 14,
    speaker: "crumbs",
    background: "bg.booth",
    text: "{crumbs} would like the private room in back, every Wednesday, for a [[card game|card game, high stakes|game of his own]]. Your [[anniversary parties|birthday parties|anniversary dinners]] book that room on Wednesdays. Your anniversary parties aren't partners.",
    left: {
      label: "Give them the room.",
      meters: { loyalty: "+m", respect: "-s" },
      cast: { crumbs: { bond: 1 } },
      result: "The parties move to Thursdays, then elsewhere. The card game goes until four. The cleaning bills are spectacular."
    },
    right: {
      label: "Keep it for customers.",
      meters: { loyalty: "-m", cash: "+s" },
      result: "You keep the room for anniversaries. {crumbs} plays cards at the bar instead, loudly, where every anniversary can hear him."
    }
  },
  {
    id: "front_the_wine",
    title: "The Cousin's Wine",
    tags: ["money", "rivals"],
    when: { origin: "front" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { cousin: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{cousin} sells wine now, to every restaurant the family has a piece of. It's worse than your wine and costs more. He brought a sample, and two friends to help you taste it.",
    left: {
      label: "Switch to the cousin.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You pour the cousin's wine. A food critic calls it “bold.” Your regulars call it something else and switch to beer."
    },
    right: {
      label: "Keep your supplier.",
      meters: { loyalty: "-m", respect: "+s" },
      result: "You keep your supplier. His truck has two flat tires the next week, and then a third. He starts delivering at night."
    }
  },
  {
    id: "front_the_regulars",
    title: "The Regulars",
    tags: ["home", "law"],
    when: { origin: "front" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { regular: { person: "townie" } },
    background: "bg.bar",
    text: "{regular} has eaten at your restaurant every Friday for twenty years. Tonight {regular.he} asks, quietly, if the men in the back booth are who {regular.he} thinks they are.",
    left: {
      label: "Tell the truth.",
      meters: { respect: "+s", cash: "-s" },
      result: "You tell the truth. {regular.first} finishes the cannoli, pays, tips well, and never comes back. You miss Fridays."
    },
    right: {
      label: "Lie. Say they're salesmen.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You say they sell restaurant supplies. {regular.first} nods. The next Friday {regular.he|cap} sits with {regular.his} back to the booth."
    }
  },
  {
    id: "front_the_walk_in",
    title: "The Walk-In",
    tags: ["crew", "scores"],
    when: { origin: "front" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "crumbs",
    background: "bg.bar",
    text: "{crumbs} needs something kept cold [[overnight|until Monday|for a night or two]] in your walk-in. It's wrapped in [[a tablecloth|butcher paper|a garbage bag and a tablecloth]], it's about the size of a man's arm, and he'd rather you not unwrap it.",
    left: {
      label: "Store it. Don't look.",
      meters: { loyalty: "+m", heat: "+s" },
      add: { style_quiet: 1 },
      result: "You make room behind the veal. In the morning it's gone, and so is one of your tablecloths. You don't ask about either."
    },
    right: {
      label: "Refuse. Not in your kitchen.",
      meters: { loyalty: "-m", respect: "+s" },
      cast: { crumbs: { bond: -1 } },
      result: "{crumbs} takes it to a pizzeria on Ferry Street instead. Their kitchen closes the next month. Nobody says why."
    }
  },
  {
    id: "front_the_cook",
    title: "The Cook",
    tags: ["crew", "home"],
    when: { origin: "front" },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 16,
    speaker: "narrator",
    slots: { cook: { person: "townsman" } },
    background: "bg.bar",
    text: "{cook} has run your kitchen for nine years. Last night he told one of the family's men to get out of his kitchen. This morning he's in Saint Brendan's with his wrist in a cast.",
    left: {
      label: "Hire a new cook.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You hire a cook the family recommends. The food gets worse. The family's friends don't notice, because they never pay for it."
    },
    right: {
      label: "Pay his bills.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay the hospital and his rent. {cook.first} tells the police he fell. He comes back in a month and never says a word to the back booth."
    }
  },
  {
    id: "front_the_review",
    title: "Three Stars",
    tags: ["home", "law"],
    when: { origin: "front" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.street",
    text: "The [[Ledger|Ledger|Sunday Ledger]] gives your restaurant [[three|two and a half|three]] stars: the [[veal|osso buco|clams]], the bread, and, in the last line, “a colorful clientele.” The family has read the last line [[several times|aloud, at the club|more than once]].",
    left: {
      label: "Call the editor. Complain.",
      meters: { cash: "-m", heat: "-s" },
      result: "You buy a full page of ads. The next edition runs a correction: the clientele is “loyal.” The family likes that better."
    },
    right: {
      label: "Frame the review.",
      meters: { respect: "+m", heat: "+s" },
      result: "You frame it and hang it by the door. Business doubles. So does the number of cars across the street with two men in them."
    }
  },
  {
    id: "front_what_you_can_do",
    title: "What You Can Do",
    tags: ["collections", "crew"],
    when: { origin: "front", turn: { min: 8 } },
    weight: { base: 14, mods: [{ when: { turn: { min: 40 } }, mul: 2 }, { when: { turn: { min: 64 } }, mul: 2 }] },
    cooldown: 18,
    speaker: "crumbs",
    slots: { debtor: { person: "townsman" } },
    background: "bg.booth",
    text: "{debtor}, who runs the bakery that supplies your bread, owes the family. {crumbs} thinks it would mean more coming from you. You've never hit anybody in your life.",
    left: {
      label: "Talk to the baker.",
      meters: { loyalty: "-s", cash: "-s" },
      result: "You talk. {debtor.first} cries. You lend him the money yourself, which is how the family learns you're soft, and how you learn you're broke."
    },
    right: {
      label: "Hit him yourself.",
      meters: { loyalty: "+m", heat: "+s", respect: "+s" },
      add: { style_violent: 1 },
      result: "You find out. {debtor.first} pays on Friday. Your hand hurts for a week, and you're surprised how little else does."
    }
  },

  // ---- The vig: what the loan costs, every few seasons ----
  {
    id: "front_the_vig",
    title: "The Vig",
    tags: ["collections", "money"],
    when: { origin: "front", turn: { min: 4 } },
    weight: { base: 24, mods: [{ when: { turn: { min: 30 } }, mul: 1.5 }] },
    cooldown: 8,
    speaker: "crumbs",
    background: "bg.booth",
    text: [
      { when: { flags: { has: ["arc_front_most"] } },
        say: "[[Friday|Friday night|End of the week]]. {crumbs} owns [[forty|forty|forty-one]] percent of the restaurant and still collects the vig on the loan, from the register, in front of [[the staff|the busboys|a table of regulars]]." },
      "[[Friday|Friday night|End of the week]]. {crumbs} collects the vig from the register himself, in front of [[the staff|the busboys|a table of regulars]]. The loan has not gotten any [[smaller|smaller|smaller in a year]]. The vig has gotten [[larger|larger|bigger]]."
    ],
    left: {
      label: "Ask for a week.",
      meters: { loyalty: "-m", respect: "-s" },
      result: "{crumbs} gives you a week, and two of his men eat at the bar all week, and don't pay, and frighten a table of dentists."
    },
    right: {
      label: "Pay the vig.",
      meters: { cash: "-l" },
      result: "You pay it. The waiters watch you count it out. On Friday nights now they look at {crumbs} when they want a raise."
    }
  },
  {
    id: "front_slow_night",
    title: "A Slow Night",
    tags: ["money", "home"],
    when: { origin: "front", turn: { min: 6 } },
    weight: { base: 20, mods: [{ when: { turn: { min: 30 } }, mul: 1.5 }] },
    cooldown: 10,
    speaker: "bernie",
    background: "bg.bar",
    text: "[[Eleven|Nine|Fourteen]] covers on a [[Saturday|Friday|Saturday night]]. {bernie} reads the register tape [[twice|three times|again]] and says the dining room is starting to look like a place the family eats, and nobody else does.",
    left: {
      label: "Do nothing. Wait it out.",
      meters: { cash: "-s", respect: "-m" },
      result: "You let it ride. The regulars thin out. {bernie} starts closing the register at nine, and nobody notices for a week."
    },
    right: {
      label: "Run a special.",
      meters: { cash: "-m", loyalty: "-s" },
      result: "Half-price veal, a piano player, a coupon in the Ledger. The room fills up for a month, and the family's friends complain about the noise."
    }
  },
  {
    id: "front_the_lease",
    title: "The Lease",
    tags: ["money", "favors"],
    when: { origin: "front", turn: { min: 20 } },
    weight: { base: 20, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 14,
    speaker: "narrator",
    slots: { landlord: { person: "civilian" } },
    background: "bg.office",
    text: "{landlord}, who owns your building, has heard who eats in your back booth. {landlord.he|cap} would like a new lease: double the rent, or the family can find its own restaurant.",
    left: {
      label: "Have the family lean on {landlord.him}.",
      meters: { loyalty: "-m", cash: "-s" },
      result: "Two men talk to {landlord.first} in {landlord.his} parking garage. The rent stays the same. The family adds the favor to your loan."
    },
    right: {
      label: "Pay double.",
      meters: { cash: "-l", respect: "-s" },
      result: "You sign the new lease. {landlord.first} buys a boat. You start opening for lunch, which you swore you'd never do."
    }
  },

  // ---- Late: the restaurant gets old with you ----
  {
    id: "front_the_developer",
    title: "The Whole Block",
    tags: ["money", "rivals"],
    when: { origin: "front", turn: { min: 48 } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.street",
    slots: { dev: { person: "townsman" } },
    text: "{dev}, a developer, wants the whole block for [[condominiums|a parking garage|an office tower|a supermarket]], your restaurant included. The family wants the money. You want the restaurant. Only one of those three things matters to the family.",
    left: {
      label: "Hold out.",
      meters: { loyalty: "-xl", cash: "+s" },
      result: "You hold out. The developer builds around you. Your restaurant sits in the shadow of nine stories of glass, and the family stops eating there."
    },
    right: {
      label: "Sell the block.",
      meters: { cash: "+m", respect: "-xl" },
      result: "The bulldozers come in March. You get a check and a parking space in the new garage. The family gets most of the check."
    }
  },
  {
    id: "front_the_old_kitchen",
    title: "The Old Kitchen",
    tags: ["home", "money"],
    when: { origin: "front", turn: { min: 48 } },
    weight: 60,
    cooldown: 6,
    speaker: "bernie",
    background: "bg.bar",
    text: "The walk-in died in [[August|July|the heat wave]]. The stove is older than {bernie}. The health department has started using your kitchen as a teaching example, [[and not a good one|and not in a good way|of what not to do]].",
    left: {
      label: "Patch it again.",
      meters: { respect: "-l", heat: "+s" },
      result: "You patch it again. The inspector writes you up again. The Ledger's food critic writes a column about it, with a photograph."
    },
    right: {
      label: "Rebuild the kitchen.",
      meters: { cash: "-xl", respect: "+s" },
      result: "A new kitchen, top to bottom. It costs more than the restaurant made in five years. The family asks to borrow the new walk-in."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "front_the_inspector",
    title: "The Inspector",
    tags: ["law", "money"],
    when: { origin: "front" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 18,
    speaker: "inspector",
    slots: { inspector: { person: "townsman" } },
    background: "bg.booth",
    text: "{inspector} from the health department finds a mouse in your pantry, which is fair, and wants an envelope, which is new. He has heard the restaurant has partners now. He'd like to be one.",
    left: {
      label: "Pay him.",
      meters: { cash: "-m", heat: "-s" },
      result: "You pay him. He eats free every Thursday after that, with his wife, who orders the lobster. The mouse is never mentioned again."
    },
    right: {
      label: "Tell the family about him.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You mention it to {crumbs}. The inspector transfers to the Bronx at his own request, and writes you a very warm letter on his way."
    }
  },
  {
    id: "front_the_wedding",
    title: "The Reception",
    tags: ["rituals", "money"],
    when: { origin: "front" },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.booth",
    text: "The family books your whole restaurant for a [[niece's|nephew's|goddaughter's]] wedding: [[two hundred|two hundred and forty|a hundred and eighty]] guests, the veal, an open bar until [[two|three|close]]. Nobody has mentioned a deposit. Nobody is going to mention one.",
    left: {
      label: "Host it free, as a gift.",
      meters: { cash: "-l", loyalty: "+m" },
      result: "You call it your gift to the couple. The bride's father kisses you on both cheeks. Your walk-in is empty for a week."
    },
    right: {
      label: "Send a bill.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You send a bill, itemized, to the bride's father. He pays it in cash, in full, and never speaks to you again. Neither does his wife."
    }
  },
  {
    id: "front_the_waiter",
    title: "Big Ears",
    tags: ["crew", "law"],
    when: { origin: "front", turn: { min: 6 } },
    weight: { base: 12, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { waiter: { person: "townie" } },
    background: "bg.booth",
    text: "{crumbs} says {waiter} lingers too long at the back booth, refilling water nobody asked for. He'd like {waiter.him} gone. He doesn't say gone where. He lets you pick.",
    left: {
      label: "Fire the waiter.",
      meters: { cash: "-m", respect: "-s" },
      result: "You fire {waiter.first} with two weeks' pay and a reference. {waiter.he|cap} cries in the kitchen. {crumbs} says it was the right call, for now."
    },
    right: {
      label: "Move the waiter to lunches.",
      meters: { loyalty: "-m", heat: "+s" },
      result: "You move {waiter.first} to the lunch shift, when the back booth is empty. {crumbs} notices. He lets it go, and writes it down somewhere."
    }
  },

// ---- The way up, and the way out ----
  {
    id: "front_the_table_eats_here",
    title: "Neutral Ground",
    tags: ["rituals", "rivals"],
    when: { origin: "front", rank: { min: "capo" } },
    weight: { base: 28, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 10,
    speaker: "table",
    background: "bg.booth",
    text: "The Table would like to hold its sit-downs at your restaurant from now on: neutral ground, good [[veal|veal|clams]], a back room nobody has bugged [[yet|yet|so far]]. You'd host, and serve, and hear everything.",
    left: {
      label: "Host the Table.",
      meters: { respect: "+m", loyalty: "+m", cash: "-m" },
      result: "You close on Tuesdays and host. The bosses eat for free and talk in front of you as if you were a chair. They start to ask your opinion."
    },
    right: {
      label: "Keep the dining room open.",
      meters: { cash: "+s", respect: "-m" },
      result: "You say the dining room is for paying customers. The Table finds another restaurant. Its owner is made within a year."
    }
  },
  {
    id: "front_the_back_room_vote",
    title: "Your Back Room",
    tags: ["orders", "crew"],
    when: { origin: "front", rank: { min: "capo" }, turn: { min: 20 } },
    weight: { base: 18, mods: [{ when: { turn: { min: 40 } }, mul: 1.5 }] },
    cooldown: 12,
    speaker: "narrator",
    background: "bg.booth",
    text: "Two captains are at war over a vending route, and both would like to settle it in your back room, over dinner, with you at the head of the table. Nobody else in the family would be trusted with the knives.",
    left: {
      label: "Just serve dinner.",
      meters: { respect: "-s", cash: "-s" },
      result: "You serve and step out. They settle it themselves, badly. One of them blames the food."
    },
    right: {
      label: "Sit at the head.",
      meters: { loyalty: "+m", respect: "+m", heat: "+m" },
      result: "You sit at the head, carve the roast, and settle it by dessert. Both captains shake your hand. The FBI would very much like to know what was said."
    }
  },
  {
    id: "front_the_last_service",
    title: "Last Call",
    tags: ["home", "money"],
    when: { origin: "front", age: { min: 60 }, cast: { bernie: { status: "active" } } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.booth",
    text: "Your knees go before the walk-in does. Saturdays take you until [[Tuesday|Wednesday|Monday night]] to recover. {bernie} says, gently, that there's a difference between running a restaurant and dying in one.",
    left: {
      label: "Keep cooking one more year.",
      meters: { heat: "+xl", respect: "-m" },
      result: "One more year. The family keeps using the back room, more than ever, now that the owner is too tired to notice. Somebody else noticed."
    },
    right: {
      label: "Close for good.",
      meters: { cash: "-xl", loyalty: "-m" },
      result: "You put a sign in the window and the family's lawyers start making calls. Forty years of Saturdays, gone in a weekend. The back booth stays reserved."
    }
  },
  {
    id: "front_the_buyout",
    title: "A Dollar",
    tags: ["money", "orders"],
    when: { origin: "front", age: { min: 62 }, cast: { crumbs: { status: "active" } } },
    weight: 60,
    cooldown: 6,
    speaker: "crumbs",
    background: "bg.booth",
    text: "{crumbs} offers to buy you out, finally: one dollar, and you keep eating free for life. He has the papers. He has a pen. He has had the papers for a long time.",
    left: {
      label: "Refuse to sell.",
      meters: { loyalty: "-xl", heat: "+m" },
      result: "You tell him not while you breathe. {crumbs} nods and puts the papers away. He says he can wait. He's younger than you."
    },
    right: {
      label: "Sign for a dollar.",
      meters: { cash: "-xl", respect: "-l" },
      result: "You sign. He hands you a dollar bill, folded, and you laugh, and so does he. You eat free every Friday until the end."
    }
  }
]);
