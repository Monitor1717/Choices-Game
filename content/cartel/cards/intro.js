// Intro cards: two per origin, shown in order at the start of a life.
// The first shows where you stand. The second is the first real decision,
// and it plants the first thing that comes back later.
Game.pack("cartel").cards([

  // ---- The Lookout ----
  {
    id: "intro_lookout_1",
    title: "The Roof",
    kind: "intro",
    tags: ["watch"],
    speaker: "tavo",
    background: "bg.rooftop",
    text: [
      { when: { last: {} },
        say: "{tavo} gives you a radio and the pharmacy roof on Calle Real. The last kid up here was {last.name}. “Every car you don't know, you call in. Every car you do know, you forget.” Asking the pay costs loyalty. Silence costs product." },
      "{tavo} gives you a radio, a folding chair, and the roof over the pharmacy on Calle Real. “Every car you don't know, you call in. Every car you do know, you forget.” Asking the pay costs loyalty. Silence costs product."
    ],
    left: {
      label: "Ask what it pays.",
      meters: { product: "+m", loyalty: "-s" },
      result: "Two hundred dollars a week, he says, and it never comes late. The second week it comes late."
    },
    right: {
      label: "Take the radio. No questions.",
      meters: { loyalty: "+m", product: "-s" },
      result: "He likes that. The last kid asked a lot of questions, he says, in a voice that makes you not want to ask where the last kid is."
    }
  },
  {
    id: "intro_lookout_2",
    title: "The Gray Truck",
    kind: "intro",
    tags: ["watch", "law"],
    speaker: "narrator",
    background: "bg.night",
    text: "At three a.m. a navy truck parks below. Navy is paid; you forget them. But the Tailor's cousin climbs out with a gym bag. Forgetting it [[costs loyalty|costs you loyalty|costs some loyalty]]. Radioing it in [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Forget the truck.",
      meters: { heat: "-s", loyalty: "-m" },
      set: ["roof_saw_truck"],
      result: "You watch it go and write nothing down. In the morning you're the only one on Calle Real who knows, which is a strange thing to be at eighteen."
    },
    right: {
      label: "Radio it in to Tavo.",
      meters: { loyalty: "+m", heat: "+s" },
      set: ["roof_saw_truck", "roof_called_it_in"],
      cast: { tavo: { bond: 1 } },
      result: "{tavo} says “good,” and then nothing for a long minute. Then he tells you to forget you ever saw a navy truck."
    }
  },

  // ---- The Fisherman ----
  {
    id: "intro_fisherman_1",
    title: "The Note",
    kind: "intro",
    tags: ["money", "home"],
    speaker: "marisol",
    background: "bg.docks",
    text: "{marisol} shows you the Santa Rita's notebook: the bank wants [[eleven|twelve|nine]] thousand by season's end, and shrimp brings four. Fishing harder [[costs product|costs you product|costs some product]]. Going to Tavo [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Promise to fish harder.",
      meters: { product: "-m", loyalty: "-s" },
      result: "You fish harder. The shrimp don't hear about it. {marisol} adds up the week and doesn't say anything, which is worse."
    },
    right: {
      label: "Go to Tavo for work.",
      meters: { loyalty: "+m", heat: "+s" },
      cast: { marisol: { bond: -1 } },
      result: "{marisol} closes the notebook. “Then talk to him,” she says, “and don't tell me what he says.”"
    }
  },
  {
    id: "intro_fisherman_2",
    title: "The First Trip",
    kind: "intro",
    tags: ["loads"],
    speaker: "tavo",
    background: "bg.night",
    text: "{tavo} wants the Santa Rita one night to meet a freighter for [[forty|fifty|thirty]] bundles, and wants your nephew, seventeen, along. Going alone [[costs loyalty|costs you loyalty|costs some loyalty]]. The nephew [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Go alone.",
      meters: { loyalty: "-m", product: "+m" },
      set: ["fisher_went_alone"],
      result: "You do it alone, in the dark, with your hands shaking on the wheel. The money is exactly what he said. You count it twice anyway."
    },
    right: {
      label: "Take the nephew.",
      meters: { loyalty: "+m", product: "+m", fear: "-s" },
      set: ["fisher_took_nephew"],
      result: "The boy ties every knot right and doesn't ask a single question. On the way home he asks when the next trip is."
    }
  },

  // ---- The Chemist ----
  {
    id: "intro_chemist_1",
    title: "The Counter",
    kind: "intro",
    tags: ["town", "money"],
    speaker: "ines",
    background: "bg.clinic",
    text: "{ines} buys [[cough drops|a thermometer|reading glasses]] at your pharmacy and leaves a nameless card. “For when you're tired of aspirin.” Throwing it away [[costs product|costs you product|costs some product]]. Calling [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Throw the card away.",
      meters: { product: "-m", fear: "-s" },
      result: "You throw it away. The next week a second card arrives, in an envelope, with a month's salary clipped to it."
    },
    right: {
      label: "Call the number.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "A woman answers on the first ring and says, “I'll send a car.” You didn't give her your address."
    }
  },
  {
    id: "intro_chemist_2",
    title: "Purity",
    kind: "intro",
    tags: ["loads", "orders"],
    speaker: "ines",
    background: "bg.office",
    text: "Behind a tire shop {ines} shows you twenty bricks. The Company pays for [[ninety|ninety-two|eighty-eight]] percent. Testing properly [[draws heat|brings heat|draws attention]] and time. A quick guess [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Test it slowly, properly.",
      meters: { loyalty: "+s", product: "-s", heat: "+s" },
      set: ["chemist_tested_slow"],
      result: "It takes you all night. It's sixty-one percent. {ines} writes it down, and asks if you'd like a permanent job."
    },
    right: {
      label: "Give her an answer now.",
      meters: { fear: "+m", loyalty: "-s" },
      set: ["chemist_guessed"],
      result: "You say sixty, from the color. The lab in the capital says sixty-two a week later. {ines} is impressed, and doesn't trust you."
    }
  },

  // ---- The Cop ----
  {
    id: "intro_cop_1",
    title: "Nine Years",
    kind: "intro",
    tags: ["law", "money"],
    speaker: "tavo",
    background: "bg.street",
    text: "Nine years of envelopes from {tavo}. Today's is [[twice as thick|three times as thick|very thick]]: a promotion. Taking it [[draws heat|brings heat|draws attention]]. Asking the price [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Ask what it costs.",
      meters: { loyalty: "-s", fear: "+s" },
      result: "{tavo} tells you. You knew already. You ask anyway, so that later you can remember that you asked."
    },
    right: {
      label: "Take the envelope.",
      meters: { loyalty: "+m", product: "+m", heat: "+s" },
      result: "You put it in your inside pocket, where the badge goes. It fits."
    }
  },
  {
    id: "intro_cop_2",
    title: "The Patrol",
    kind: "intro",
    tags: ["law", "orders"],
    speaker: "partner",
    slots: { partner: { person: "cop" } },
    background: "bg.road",
    text: "You drive ahead of the Company's trucks, lights off. Your partner {partner} is honest and noticed your night shifts. A new partner [[draws heat|brings heat|draws attention]]. Cutting {partner.him} in [[costs product|costs you product|costs some product]].",
    left: {
      label: "Ask for a new partner.",
      meters: { loyalty: "+s", heat: "+m" },
      set: ["cop_moved_partner"],
      result: "The chief moves {partner.first} to the day desk. {partner.he|cap} doesn't ask why. {partner.he|cap} just stops saying good morning."
    },
    right: {
      label: "Cut {partner.first} in.",
      meters: { product: "-m", fear: "+s" },
      set: ["cop_cut_partner_in"],
      result: "{partner.first} takes half your envelope and never looks at you the same way again, which is fair, because you never look at {partner.him} the same way either."
    }
  },

  // ---- The Pilot ----
  {
    id: "intro_pilot_1",
    title: "The Strip",
    kind: "intro",
    tags: ["loads"],
    speaker: "tavo",
    background: "bg.ranch",
    text: "{tavo}'s strip is six hundred forty meters, not eight hundred, with a fence and [[a cow|two goats|a tractor]] on it. Calling it short [[costs loyalty|costs you loyalty|costs some loyalty]]. Flying it [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Call the strip too short.",
      meters: { loyalty: "-m", heat: "-s" },
      result: "{tavo} has the fence taken down by morning and the cow moved. It's now six hundred and ninety meters. He considers the matter closed."
    },
    right: {
      label: "Agree to fly from it.",
      meters: { loyalty: "+m", fear: "+s", heat: "+s" },
      result: "You can, just. The wheels leave the ground with the fence posts close enough to count. {tavo} applauds from the truck."
    }
  },
  {
    id: "intro_pilot_2",
    title: "Radar",
    kind: "intro",
    tags: ["law", "loads"],
    speaker: "ruelas",
    background: "bg.base",
    text: "{ruelas}'s new radar switches off [[on Tuesdays|on certain nights|when he's at dinner]]. Dinner is expensive. Flying low [[draws heat|brings heat|draws attention]]. His dinners cost product.",
    left: {
      label: "Fly low instead.",
      meters: { product: "+s", heat: "+m", fear: "-s" },
      set: ["pilot_flies_low"],
      result: "You learn to fly at the height of a palm tree, at night, over water. It's free. It costs you something else."
    },
    right: {
      label: "Pay for his dinners.",
      meters: { product: "-m", loyalty: "+s" },
      set: ["pilot_pays_ruelas"],
      cast: { ruelas: { bond: 1 } },
      result: "{ruelas} eats very well, and his radar is switched off for every meal. You fly while he eats."
    }
  },

  // ---- The Daughter ----
  {
    id: "intro_daughter_1",
    title: "The Clinic",
    kind: "intro",
    tags: ["home", "orders"],
    when: { cast: { evaristo: { status: "away" } } },
    speaker: "evaristo",
    background: "bg.clinic",
    text: "{evaristo} lies in a capital clinic, tubes in both arms, naming the Partners he respects: [[two|one|three]]. A week with him [[costs fear|costs you fear|costs some fear]] at the ranch. Leaving [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Stay with him a week.",
      meters: { loyalty: "+m", fear: "-m" },
      cast: { evaristo: { bond: 1 } },
      result: "You stay. He sleeps most of it. While you're gone, the ranch runs itself, and everyone notices how well."
    },
    right: {
      label: "Go back to the ranch.",
      meters: { fear: "+m", loyalty: "-s" },
      result: "He tells you to go, and means it, and you go. On the plane you realize he didn't say goodbye. Neither did you."
    }
  },
  {
    id: "intro_daughter_2",
    title: "A Suitable Man",
    kind: "intro",
    tags: ["rituals", "rivals"],
    speaker: "partners",
    background: "bg.ranch",
    text: "The Partners have a suggestion, over lunch at the ranch: the eldest son of one of the families, [[a nice boy|an engineer|a very tall man]], with good manners and a lot of trucks. A wedding would settle many questions. They've chosen a date.",
    left: {
      label: "Put the wedding off.",
      meters: { loyalty: "+m", fear: "-m" },
      set: ["daughter_stalled"],
      result: "They say of course, take your time, and send the young man to lunch every Sunday for a month. He's very nice. He counts the silverware."
    },
    right: {
      label: "Refuse the marriage.",
      meters: { fear: "+m", loyalty: "-m" },
      set: ["daughter_refused"],
      cast: { partners: { bond: -1 } },
      result: "The table goes quiet. Then the oldest of them laughs, and says you're exactly like your father. Nobody else laughs."
    }
  }
]);
