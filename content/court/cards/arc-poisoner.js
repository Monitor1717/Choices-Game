// Arc: the poisoner (DESIGN.md 25.5). Courtiers are dying of the fish, and somebody is
// serving it. Hunt the poisoner and it ends at the high table; buy a name instead and it
// ends with your hand on the notes. Four endings: The Taster's Chair, The Fish Course,
// The Wrong Cook, The Poisoner's Friend.
// Counters: po_clues (what you have on the poisoner), po_guilt (the names you bought).
Game.pack("court").cards([

  // ---- The invitation ----
  {
    id: "po_the_fish",
    title: "The Fish",
    arc: "poisoner",
    tags: ["poison", "supper"],
    when: { turn: { min: 8 }, flags: { lacks: ["po_open"] } },
    weight: 8,
    maxPerRun: 1,
    speaker: "corrow",
    slots: { dead: { person: "lord" }, dish: { pool: "dish" } },
    background: "bg.kitchen",
    text: "{dead} died after the {dish} last night, the [[second|third|fourth]] lord this season. {corrow} wants someone quiet to look into it. Taking it on puts you near a poisoner. Declining costs Lady Sabine's trust.",
    left: {
      label: "Look into the deaths.",
      meters: { grace: "+m", allies: "-m" },
      set: ["po_open", "po_hunting"],
      cast: { corrow: { bond: 1 } },
      result: "{corrow} gives you a list of the dead and a key to the kitchen stair. She says to eat before you go to supper, at home."
    },
    right: {
      label: "Decline, and skip the fish.",
      meters: { allies: "+s", grace: "-m" },
      set: ["po_open"],
      cast: { corrow: { bond: -1 } },
      result: "You eat bread and cheese in your rooms for a month. {corrow} finds someone else, and doesn't say who."
    }
  },

  // ---- The hunt ----
  {
    id: "po_the_kitchen",
    title: "The Kitchen Stair",
    arc: "poisoner",
    tags: ["poison", "servants"],
    when: { flags: { has: ["po_hunting"] }, since: { po_open: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { cook: { person: "servant" } },
    background: "bg.kitchen",
    text: "{cook}, the fish cook, swears the sauce came up from [[the pastry room|a lady's own maid|the still room]], already made. Paying {cook.him} to watch the sauce costs a bribe and a secret. Questioning the kitchen openly warns the poisoner.",
    left: {
      label: "Pay {cook.first} to watch.",
      meters: { allies: "+m", purse: "-m" },
      add: { po_clues: 1 },
      result: "{cook.first} watches for a week and brings you a name for the hand that carries the sauce up: a lady-in-waiting, always the same one."
    },
    right: {
      label: "Question the whole kitchen.",
      meters: { repute: "+m", allies: "-l" },
      result: "Forty servants say nothing in forty ways. By supper the whole court knows you're asking, and the sauce comes up by another stair."
    }
  },
  {
    id: "po_the_tasters_book",
    title: "The Taster's Book",
    arc: "poisoner",
    tags: ["poison", "household"],
    when: { flags: { has: ["po_hunting"] }, count: { po_clues: { min: 1 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { taster: { person: "servant" } },
    background: "bg.chamber",
    text: "{taster}, the Queen's taster, keeps a book of every dish tasted and by whom. Every dead lord ate the sauce on a night {taster.he} was [[ill|away|off duty]]. Borrowing the book costs a bribe. Asking Vell for it warns the Household.",
    left: {
      label: "Ask Vell for the book.",
      meters: { grace: "+m", allies: "-l" },
      cast: { vell: { remember: "went_over_him" } },
      result: "{vell} gives it to you himself, after reading it first. A page is missing. He says it was always missing."
    },
    right: {
      label: "Bribe {taster.first} for it.",
      meters: { allies: "+m", purse: "-m" },
      add: { po_clues: 1 },
      result: "You read it by candle in a cupboard. The nights {taster.first} was off, the same lady sent up the sauce."
    }
  },
  {
    id: "po_the_still_room",
    title: "The Still Room",
    arc: "poisoner",
    tags: ["poison", "secrets"],
    when: { flags: { has: ["po_hunting"] }, count: { po_clues: { min: 2 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.night",
    text: "{lady}'s still room is locked, and the key is on {lady.his} belt at supper. Picking the lock tonight risks being found in a lady's rooms. Waiting another season risks another lord at the high table.",
    left: {
      label: "Wait for proof.",
      meters: { grace: "+s", repute: "-m" },
      result: "Another lord dies, after the eel pie. {corrow} looks at you across the table and doesn't eat."
    },
    right: {
      label: "Pick the lock tonight.",
      meters: { repute: "+m", grace: "-m" },
      add: { po_clues: 1 },
      result: "Inside: a row of small blue bottles, labeled in Morrow script, and a ledger of names. Yours isn't in it. Yet."
    }
  },
  {
    id: "po_the_high_table",
    title: "The High Table",
    arc: "poisoner",
    tags: ["poison", "queen"],
    when: { flags: { has: ["po_hunting"] }, count: { po_clues: { min: 3 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.throne",
    text: "It's {lady}, who poisons for [[Morrow|the Prince's friends|whoever pays]]. Tonight {lady.he} carries the sauce to the high table. Accusing {lady.him} there costs you, if you're wrong. Keeping {lady.his} secret buys you a poisoner, who owes you.",
    left: {
      label: "Accuse {lady.first} at the table.",
      meters: { grace: "+xl", allies: "-m" },
      end: "the_tasters_chair",
      cast: { queen: { remember: "saved_her_face" } },
      result: "You knock the sauce boat to the floor. A palace dog licks it and lies down. {lady.first} is in the Guard's hands by the second course."
    },
    right: {
      label: "Keep {lady.first}'s secret.",
      meters: { allies: "+xl", repute: "-xl" },
      end: "the_fish_course",
      result: "{lady.first} thanks you with a curtsy, and for a month you're the safest person at court. Then you dine at {lady.his} cousin's."
    }
  },
  {
    id: "po_a_name_by_sunday",
    title: "A Name by Sunday",
    arc: "poisoner",
    tags: ["poison", "queen"],
    when: { flags: { has: ["po_hunting"] }, count: { po_clues: { max: 1 } }, since: { po_open: { min: 8 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "queen",
    slots: { cook: { person: "servant" } },
    background: "bg.throne",
    text: "{queen|cap} wants the poisoner's name by Sunday, and you have [[nothing|very little|a guess]]. {cook}, the fish cook, would hang easily. Naming {cook.him} buys you time. Asking for more time costs you her patience, which is nearly gone.",
    left: {
      label: "Ask for more time.",
      meters: { repute: "+s", grace: "-xl" },
      result: "She gives you a month, coldly, in front of the council. Two more lords stop eating fish, which is noticed."
    },
    right: {
      label: "Name {cook.first}.",
      meters: { grace: "+m", repute: "-xl" },
      end: "the_wrong_cook",
      result: "{cook.first} hangs on Monday. On Wednesday a lord dies after the pike. The court turns, as one, to look at you."
    }
  },

  // ---- The notes ----
  {
    id: "po_the_note",
    title: "A Note Under the Door",
    arc: "poisoner",
    tags: ["poison", "rivals"],
    when: { flags: { has: ["po_open"], lacks: ["po_hunting"] }, since: { po_open: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { rival: { person: "courtier" } },
    background: "bg.chamber",
    text: "A note under your door, unsigned: for [[forty|sixty|a hundred]] crowns, the sauce can find {rival}, who has been in your way all year. Writing the name costs the crowns and your soul. Burning the note costs you a rival you'll keep.",
    left: {
      label: "Burn the note.",
      meters: { repute: "+s", allies: "-s" },
      result: "You burn it and wash your hands, which is silly. {rival.first} goes on being in your way, healthily, for years."
    },
    right: {
      label: "Write {rival.first}'s name.",
      meters: { allies: "+m", purse: "-s" },
      set: ["po_paid"],
      add: { po_guilt: 1 },
      result: "You leave the crowns under the stair as told. {rival.first} misses the next supper, and the one after, and then all of them."
    }
  },
  {
    id: "po_the_notes_found",
    title: "Your Hand",
    arc: "poisoner",
    tags: ["poison", "varga"],
    when: { count: { po_guilt: { min: 1 } }, since: { po_paid: { min: 4 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "varga",
    background: "bg.prison",
    text: "{varga} has found the poisoner's box of notes, every name in its buyer's hand, and is matching hands to [[letters|signatures|petitions]]. Confessing first might buy you exile. Denying it costs you, when she matches yours.",
    left: {
      label: "Confess to the Queen.",
      meters: { repute: "-xl", grace: "+s" },
      result: "{queen|cap} hears it in silence and sends you to the country for three years. The court is told it's your lungs."
    },
    right: {
      label: "Deny the hand.",
      meters: { allies: "+s", grace: "-m" },
      end: "the_poisoners_friend",
      result: "She lays your note beside your last letter to her. They match. She doesn't even ask you to explain."
    }
  }
]);
