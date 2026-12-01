// The Accountant's own cards. Numbers that do not add up, being asked to make them
// add up, and being the only one in the room who can read. Three of them form the
// arc that can end in Balanced.
Game.pack("mafia").cards([

  // ---- Arc: Balanced ----
  {
    id: "accountant_the_real_book",
    title: "The Real Book",
    arc: "accountant_balanced",
    tags: ["money", "crew"],
    when: { origin: "accountant", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "archie",
    background: "bg.office",
    text: "{archie} [[has two ledgers now|keeps two ledgers|has started keeping two ledgers]]: the one [[the family sees|the family reads|the Deacon sees]], and the true one, in green ink. [[He wants you|He'd like you|He trusts you|He needs you]] to keep the true one, and he wants it never to leave his office. You could copy it [[in an evening|in a night or two|in a few nights]].",
    left: {
      label: "Leave it in his office.",
      meters: { loyalty: "+m", respect: "-s" },
      cast: { archie: { bond: 1 } },
      result: "You lock it in his desk every night and give him the key. He starts calling you “my conscience,” which isn't a compliment where he comes from."
    },
    right: {
      label: "Make a copy. Just in case.",
      meters: { respect: "+m", heat: "+s" },
      set: ["arc_balanced_copy"],
      result: "Three nights, a green pen, and a shoebox under your bed. You sleep worse, and better."
    }
  },
  {
    id: "accountant_what_copy",
    title: "What Copy",
    arc: "accountant_balanced",
    tags: ["money", "disputes"],
    when: { origin: "accountant", flags: { has: ["arc_balanced_copy"] }, since: { arc_balanced_copy: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "archie",
    background: "bg.office",
    text: "{archie} is waiting at your desk with your [[shoebox lid|shoebox lid|box lid]] in his hand[[|, turning it over|, holding it like a tray]]. Just the lid. “My [[sister's kid|cousin's girl|wife's nephew]] cleans your building,” he says. “Tell me what was in a box this size.”",
    left: {
      label: "Burn the copy in front of him.",
      meters: { loyalty: "+m", respect: "-l" },
      clear: ["arc_balanced_copy"],
      result: "You burn it page by page in his sink. He watches every page go. Then he opens a window, and things are almost the way they were."
    },
    right: {
      label: "Play dumb. Deny the copy.",
      meters: { respect: "+m", loyalty: "-m" },
      set: ["arc_balanced_lied"],
      clear: ["arc_balanced_copy"],
      cast: { archie: { bond: -1 } },
      result: "He puts the lid down very gently, like it might go off. “My mistake,” he says. He has never once said that before."
    }
  },
  {
    id: "accountant_the_lake",
    title: "Year End",
    arc: "accountant_balanced",
    tags: ["money", "orders"],
    when: { origin: "accountant", flags: { has: ["arc_balanced_lied"] }, since: { arc_balanced_lied: { min: 3 } } },
    weight: 80,
    maxPerRun: 1,
    speaker: "archie",
    background: "bg.night",
    text: "{archie} wants to close out the year at his place on the lake, just the two of you, the way you did it your first year. “Bring the pencils,” he says. “I'll bring the coffee.” He hasn't invited you anywhere since the box.",
    left: {
      label: "Plead the flu. Mail the books.",
      meters: { respect: "-l", cash: "-m", loyalty: "+m" },
      clear: ["arc_balanced_lied"],
      result: "You mail the books with a note about your chest. {archie} calls to say feel better. A week later the shoebox is back under your bed, empty."
    },
    right: {
      label: "Drive up to the lake.",
      meters: { loyalty: "+m", heat: "+s" },
      end: "balanced",
      result: "You bring the pencils, sharpened. The road up is dark and very quiet, and his porch light is the only one on."
    }
  },

  // ---- The rest of the life ----
  {
    id: "accountant_the_skim_comes_due",
    title: "Small and Steady",
    tags: ["money", "crew"],
    when: { origin: "accountant", flags: { has: ["knows_decimal_skim"] }, since: { knows_decimal_skim: { min: 6 } } },
    weight: 24,
    maxPerRun: 1,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} has noticed the sports book runs [[a little light|a few hundred light|a hair light]], every week, forever. He asks you to go through {decimal}'s figures. He says it while {decimal} is in the room, pouring [[the coffee|the espresso|the anisette]].",
    left: {
      label: "Show {crumbs} the page.",
      meters: { loyalty: "+m", respect: "+s", heat: "+s" },
      clear: ["knows_decimal_skim"],
      cast: { decimal: { bond: -2 } },
      result: "{crumbs} reads it and pats your cheek. {decimal} pays it back over a year and never says your name again without a pause in front of it."
    },
    right: {
      label: "Cover for {decimal}.",
      meters: { loyalty: "-m", cash: "+m" },
      clear: ["knows_decimal_skim"],
      cast: { decimal: { bond: 1 } },
      result: "You find nothing for three days, carefully. {decimal} sends a ham to your mother. {crumbs} looks at you the way he looks at a short count."
    }
  },
  {
    id: "accountant_round_numbers",
    title: "Round Numbers",
    tags: ["money", "crew"],
    when: { origin: "accountant" },
    weight: 16,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} doesn't like his end to have cents in it. He doesn't like it to end in a [[seven|three|nine]], either. He'd like it to be a round number, and he'd like the number to be [[bigger|a lot bigger|bigger every month]].",
    left: {
      label: "Refuse. Explain the math.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You draw it out for him on a napkin. He listens to all of it and says, “So round it up.” You go back to your desk and round it up."
    },
    right: {
      label: "Round it up out of {archie}'s end.",
      meters: { loyalty: "+m", cash: "-m" },
      result: "You round it up out of {archie}'s end. {crumbs} pinches your cheek. {archie} finds the difference in a week and doesn't mention it, which is worse."
    }
  },
  {
    id: "accountant_the_shoebox",
    title: "Make It Legal",
    tags: ["money", "law"],
    when: { origin: "accountant" },
    weight: 16,
    speaker: "wiseguy",
    slots: { wiseguy: { person: "wiseguy" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "{wiseguy} puts a shoebox on your desk: {sum}, in fives and tens, some of them damp. He wants it to be a car dealership's money by the end of the month. “You're the genius,” he says.",
    left: {
      label: "Launder it through the shop.",
      meters: { cash: "+m", heat: "+m" },
      schedule: [{ card: "csq_the_shirts", in: [6, 14], chance: 0.5, carry: ["wiseguy"] }],
      result: "{archie}'s dry cleaner has its best month ever. A man from the state asks how a dry cleaner presses that many shirts. You show him the receipts. You wrote them."
    },
    right: {
      label: "Refuse to launder it.",
      meters: { heat: "-m", respect: "-m", loyalty: "-s" },
      result: "{wiseguy.first} takes the box to somebody cheaper. Somebody cheaper gets caught. {wiseguy.first} tells everyone you were too good to help."
    }
  },
  {
    id: "accountant_the_widows_question",
    title: "What He Made",
    tags: ["money", "home"],
    when: { origin: "accountant" },
    weight: 16,
    speaker: "spouse",
    slots: { spouse: { person: "civilian" } },
    background: "bg.home",
    text: "{spouse} was married to a soldier in the crew until his heart stopped in the bakery. {spouse.he|cap} has the envelopes and a pencil, and wants to know what his end was really supposed to be.",
    left: {
      label: "Tell the true figure.",
      meters: { respect: "+m", loyalty: "-l", cash: "+s" },
      result: "{spouse.first} writes it down. A week later {spouse.he} is at the bakery with the paper. {crumbs} pays the difference and asks who did the math."
    },
    right: {
      label: "Lie. Say it was fair.",
      meters: { loyalty: "+m", respect: "-m" },
      result: "{spouse.first} looks at you the way people look at a scale that's off. You both know. The pencil stays on your desk."
    }
  },
  {
    id: "accountant_hands",
    title: "You Have Hands",
    tags: ["collections", "crew"],
    when: { origin: "accountant", turn: { min: 6 } },
    weight: 16,
    cooldown: 20,
    speaker: "crumbs",
    slots: { mark: { person: "townie" }, sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.street",
    text: "Everyone is busy, so {crumbs} sends you to collect {sum} from {mark}. You've never hit anyone. {crumbs} knows this. {renzo} offers you his brass knuckles, handle first.",
    left: {
      label: "Take the knuckles.",
      meters: { respect: "+l", heat: "+m", loyalty: "-s" },
      schedule: [{ card: "csq_the_mark_returns", in: [4, 10], chance: 0.6, carry: ["mark"], note: "{mark.first} will remember whose knuckles they were." }],
      add: { style_violent: 1 },
      result: "It's fast and ugly and you get most of it wrong. {mark.first} pays anyway. Your hand won't close for a week, and the crew stops calling you furniture."
    },
    right: {
      label: "Pay it out of your end.",
      meters: { cash: "-l", respect: "-m" },
      result: "You hand {crumbs} the money and say {mark.first} paid. He counts it, looks at your clean knuckles, and says nothing for a long time."
    }
  },
  {
    id: "accountant_the_letter",
    title: "Form 1040",
    tags: ["law", "money"],
    when: { origin: "accountant" },
    weight: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "The government writes to [[the dry cleaner|the dry cleaner on Pell Street|the laundry]]. It would like to discuss [[the shirts|the collars|the starch]]. It encloses [[a form, a list of questions|a form and forty questions|two forms, a list of questions]], and the name of an auditor who has never lost a case in her life.",
    left: {
      label: "Answer every question.",
      meters: { heat: "-m", cash: "-m", respect: "+s" },
      result: "You answer every question with a better one. The auditor closes the file and asks, as she leaves, whether you'd ever consider honest work."
    },
    right: {
      label: "Send it to the lawyer.",
      meters: { cash: "-m", loyalty: "+s", heat: "-s" },
      result: "{lindqvist} bills for nine hours and asks for an extension. The extension is granted. So is a second auditor."
    }
  },
  {
    id: "accountant_the_raise",
    title: "Nine Years",
    tags: ["money", "crew"],
    when: { origin: "accountant", turn: { min: 8 } },
    weight: 16,
    maxPerRun: 2,
    speaker: "archie",
    background: "bg.office",
    text: "[[Nine|Eight|Eleven]] years at the same desk for the same envelope. You know to the dollar what {archie} makes off you, and he knows [[you know|you know|it]]. You have the figure written on [[a card|an index card|the back of a receipt]] in your pocket.",
    left: {
      label: "Ask for a bigger cut.",
      meters: { cash: "+l", loyalty: "-m", respect: "+s" },
      cast: { archie: { bond: -1 } },
      result: "He reads it, turns it over, and writes a smaller number on the back. It's still more than you had. He keeps the card."
    },
    right: {
      label: "Say nothing. Keep working.",
      meters: { loyalty: "+s", respect: "-s" },
      add: { style_quiet: 1 },
      result: "You leave it there for another year. {archie} buys you lunch on Fridays now, which costs him about four percent of the difference."
    }
  },
  {
    id: "accountant_card_table",
    title: "Furniture",
    tags: ["crew", "rituals"],
    when: { origin: "accountant" },
    weight: 16,
    speaker: "narrator",
    background: "bg.bakery",
    text: "The card game at the bakery runs every [[Thursday|Thursday night|Thursday, late]]. You've kept score at it for [[two years|three years|eighteen months]] and never been dealt in. Tonight there's an empty chair [[by the window|by the door|next to the dealer]], and the whole table is waiting to see if you notice it.",
    left: {
      label: "Keep score. Stay out.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You keep score. The chair stays empty all night. At the end, the winner tips you, the way you tip a waiter."
    },
    right: {
      label: "Sit down and play.",
      meters: { respect: "+m", cash: "-m" },
      result: "You lose a week's pay with great precision. Everybody enjoys it enormously. They deal you in the next Thursday, too."
    }
  },
  {
    id: "accountant_the_brother_in_law",
    title: "The Brother-in-Law",
    tags: ["money", "favors"],
    when: { origin: "accountant", turn: { min: 5 } },
    weight: 16,
    speaker: "archie",
    background: "bg.office",
    text: "{archie}'s brother-in-law has taken from the [[drawer|register|petty cash]] [[again|for the third time|twice this month]]. It's [[not much|a few hundred|under a thousand]], and he cries when {archie} asks about it. {archie} wants it to come out of somewhere, and you're the somewhere.",
    left: {
      label: "Tell {crumbs}.",
      meters: { respect: "+m", loyalty: "-m" },
      cast: { archie: { bond: -1 } },
      result: "{crumbs} takes care of it, which means the brother-in-law limps now. {archie} hears it from the brother-in-law, and so does his wife."
    },
    right: {
      label: "Bury it in the expenses.",
      meters: { loyalty: "+m", cash: "-s" },
      cast: { archie: { bond: 1 } },
      result: "It becomes a new boiler that the dry cleaner never gets. {archie} sends the brother-in-law to Florida and you a bottle of [[something brown|something old|something expensive]]."
    }
  },

// ---- More of the deck (Milestone 5: 20 cards per origin) ----
  {
    id: "accountant_the_computer",
    title: "The Machine",
    tags: ["money", "crew"],
    when: { origin: "accountant", cast: { archie: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "archie",
    slots: { day: { pool: "day" } },
    background: "bg.office",
    text: "{archie} has bought a computer, [[beige, the size of an oven|beige, the size of a dishwasher|gray, the size of an oven]], for the book. [[Nobody else in the crew|Nobody on the crew|Nobody else|Nobody in the building|Not one man on the crew]] can turn it on. He'd like everything on it by {day}, and nothing on paper ever again.",
    left: {
      label: "Keep it on paper.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You tell him paper burns and machines don't. {archie} thinks about that for a long time. The computer goes in a closet with a sheet over it."
    },
    right: {
      label: "Put it all on the machine.",
      meters: { cash: "+m", heat: "+s" },
      result: "You put it all on the machine. {archie} loves it. You keep a copy on paper anyway, in the shoebox, because machines can be carried out of a building."
    }
  },
  {
    id: "accountant_tax_season",
    title: "April",
    tags: ["favors", "money"],
    when: { origin: "accountant" },
    weight: 12,
    cooldown: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "It's April, and [[half the crew|the whole crew|half the neighborhood]] has found out you can do taxes. They bring them in [[shoeboxes|paper bags|cigar boxes]], with receipts for things that don't exist and none for the things that do.",
    left: {
      label: "Charge for it.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You charge a fair price. Half of them pay. The other half go to a man on Kiln Street who does it cheaper, and one of them is audited."
    },
    right: {
      label: "Do them all.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You do them all, at your kitchen table, until two in the morning for a month. Every return is clean. Every one of them owes you a favor now."
    }
  },
  {
    id: "accountant_the_mistake",
    title: "The Mistake",
    tags: ["money", "rivals"],
    when: { origin: "accountant", cast: { decimal: { status: "active" } }, turn: { min: 6 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "There's a mistake in {decimal}'s book: [[four thousand dollars|thirty-eight hundred|forty-one hundred]], carried wrong [[in March|in the spring|on page nine]], in your favor. It would take someone like you to [[find it|find it|notice]]. It would take someone like {decimal} to have done it on purpose.",
    left: {
      label: "Point it out.",
      meters: { respect: "+m", cash: "-s" },
      cast: { decimal: { bond: 1 } },
      result: "You point it out, privately. {decimal} thanks you, and fixes it, and looks at you for a long time. He was testing you, and you passed, for now."
    },
    right: {
      label: "Keep quiet.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You keep quiet, and the four thousand stays where it is. A month later {crumbs} asks you, casually, if you ever check {decimal}'s work."
    }
  },
  {
    id: "accountant_watch_and_learn",
    title: "Watch and Learn",
    tags: ["collections", "crew"],
    when: { origin: "accountant", rank: "associate", cast: { crumbs: { status: "active" } } },
    weight: 12,
    maxPerRun: 1,
    speaker: "crumbs",
    slots: { mark: { person: "townsman" } },
    background: "bg.street",
    text: "{crumbs} takes you along to see {mark} about a late payment. He says you should understand what the numbers in your book mean, out here, on the sidewalk. He takes off his rings.",
    left: {
      label: "Watch the beating.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You watch. It's short and loud. {mark.first} pays. On the drive back {crumbs} asks how you feel, and you say fine, and he laughs at you."
    },
    right: {
      label: "Look away.",
      meters: { respect: "-m", loyalty: "-s" },
      result: "You look at a parked car the whole time. {crumbs} notices. He tells the crew the accountant has a weak stomach, and the crew agrees."
    }
  },
  {
    id: "accountant_the_second_opinion",
    title: "The Second Opinion",
    tags: ["money", "rivals"],
    when: { origin: "accountant", rank: { min: "soldier" } },
    weight: 12,
    maxPerRun: 1,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" }, rival: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{capo}, a captain across the bridge, wants you to look over {rival}'s numbers, quietly, as a favor. He says he wants to be sure nobody is short. He wants somebody to be short.",
    left: {
      label: "Report it clean.",
      meters: { respect: "-m", cash: "-s" },
      result: "You report the books clean, which they are. {capo.first} is disappointed and doesn't pay you. {rival.first} hears about it and sends a bottle."
    },
    right: {
      label: "Cook up a shortfall.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You find a small irregularity, which is what he paid for. {rival.first} is moved to a worse route. You find out later he wasn't short at all."
    }
  },
  {
    id: "accountant_the_bank_manager",
    title: "The Branch Manager",
    tags: ["money", "law"],
    when: { origin: "accountant", turn: { min: 8 } },
    weight: 12,
    maxPerRun: 1,
    speaker: "manager",
    slots: { manager: { person: "civilian" } },
    background: "bg.office",
    text: "{manager}, who manages the bank branch on Halyard Street, has noticed your deposits come in at nine thousand dollars, never ten. {manager.he|cap} would like to keep not noticing, for a fee.",
    left: {
      label: "Pay the fee.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pay. {manager.he|cap} sends you a calendar every Christmas with a lighthouse on it. The deposits go in without a single form."
    },
    right: {
      label: "Change banks.",
      meters: { cash: "-s", heat: "+s" },
      result: "You move everything to a bank in the Flats. It takes a month. {manager} files the form anyway, out of spite, the day you leave."
    }
  },

{
    id: "accountant_the_glasses",
    title: "Arm's Length",
    tags: ["money", "crew"],
    when: { origin: "accountant", age: { min: 60 } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.office",
    text: "The numbers have started to swim. You hold the ledger at arm's length, then farther. A kid from the Heights with a business degree and a computer has offered to read them for you.",
    left: {
      label: "Let the kid read them.",
      meters: { respect: "-xl", loyalty: "+s" },
      result: "He reads them faster than you ever did. Within a year the crew brings the books to him first, and to you as a courtesy."
    },
    right: {
      label: "Get stronger glasses.",
      meters: { loyalty: "-xl", cash: "-s" },
      result: "Thicker lenses, a brighter lamp, longer nights. You miss a decimal in March. Everyone is very kind about it, which is how you know."
    }
  },
  {
    id: "accountant_the_condo",
    title: "Where Everything Is",
    tags: ["money", "orders"],
    when: { origin: "accountant", age: { min: 63 } },
    weight: 60,
    cooldown: 6,
    speaker: "narrator",
    background: "bg.office",
    text: "The family has a condo in Florida and a pension for men who know where everything is. They'd like you to take both. They'd also like you to write down where everything is, first.",
    left: {
      label: "Keep it in your head.",
      meters: { loyalty: "-xl", heat: "+s" },
      result: "You tell them it's safer in your head. They agree, politely. Everyone starts thinking about how safe your head is."
    },
    right: {
      label: "Write it all down.",
      meters: { respect: "-xl", heat: "+m" },
      result: "Six notebooks, every account, every name. They thank you and take them. Now someone else knows where everything is."
    }
  }
]);
