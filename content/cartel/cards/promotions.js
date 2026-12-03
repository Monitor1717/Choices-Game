// Promotions (DESIGN.md 8.3, 8.4, 14.7, and 22.3). One card per rank, named by that
// rank's offer in pack.js. The accepting side has promote: true. Only the first
// refusal's cost is written here; the engine raises it for each refusal after that.
// Also here: the chair's fallback, for when no story has emptied it.
Game.pack("cartel").cards([

  // ---- The four offers ----
  {
    id: "promo_the_delivery",
    kind: "promotion",
    title: "Six O'Clock",
    tags: ["loads", "orders"],
    speaker: "tavo",
    slots: { cover: { pool: "cover" }, village: { pool: "village" } },
    background: "bg.road",
    text: "{tavo} hands you the keys to a truck of {cover} for {village}, by six. “Five past is [[a different job|a different conversation|somebody else's problem]].” Driving it [[draws heat|brings heat|draws attention]]. The roof costs his loyalty.",
    left: {
      label: "Decline. Stay on the roof.",
      meters: { loyalty: "-l" },
      result: "{tavo} gives the keys to a boy with a better haircut. [[He makes it by ten to six.|He makes it with a minute to spare.|He makes it, and they give him a radio of his own.]]"
    },
    right: {
      label: "Drive it. Become a runner.",
      promote: true,
      meters: { heat: "+m" },
      result: "You make it at [[eleven minutes|nine minutes|a quarter]] to six, with the {cover} still cold. The man at the gate looks at his watch, then at you, and writes your name down."
    }
  },
  {
    id: "promo_the_route",
    kind: "promotion",
    title: "The Coast Road",
    tags: ["loads", "crew"],
    speaker: "evaristo",
    slots: { village: { pool: "village" } },
    background: "bg.ranch",
    text: "{evaristo} [[pours you coffee himself|walks you to the corral|has you to lunch]] and offers the coast road: [[nine|eleven|twelve]] men, [[three|four]] trucks, a payment up to him monthly. Taking it [[costs product|costs you product|costs some product]]. Refusing [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Turn the road down.",
      meters: { fear: "-l" },
      result: "He gives it to a man from the south who wears his sunglasses at night. You report to him now. He calls you “[[mijo|champ|kid]].”"
    },
    right: {
      label: "Take the road.",
      promote: true,
      meters: { product: "-m" },
      result: "The men on the road call you jefe by Friday. [[Two|Three]] of them mean it. The others are waiting to see what happens the first time a truck goes missing."
    }
  },
  {
    id: "promo_the_plaza",
    kind: "promotion",
    title: "The Plaza",
    tags: ["orders", "town"],
    speaker: "narrator",
    background: "bg.ranch",
    text: [
      { when: { cast: { evaristo: { status: "active" } } },
        say: "{evaristo} gives you Puerto Garza: the police, the port, and [[the mayor's office|the mayor's good side|a mayor who wants a road]]. “A plaza is a list of people who [[answer the phone|call you back]].” Taking it draws heat. Refusing costs loyalty." },
      "Word comes down from the Partners: Puerto Garza is yours, the police, the port, and [[the mayor's office|the mayor's good side|a mayor who wants a road]]. With it come people who [[answer the phone|call you back]]. Taking it draws heat. Refusing costs loyalty."
    ],
    left: {
      label: "Turn the plaza down.",
      meters: { loyalty: "-l" },
      result: "Word comes back that you've passed a test, and the plaza goes to somebody else. [[You weren't sure there was a test.|You still don't know what the test was.|You never find out what you passed.]]"
    },
    right: {
      label: "Take the plaza.",
      promote: true,
      meters: { heat: "+m" },
      result: "The police chief calls you that afternoon to congratulate you. Then the port captain. Then the mayor's secretary, who has a list of her own."
    }
  },
  {
    id: "promo_the_chair",
    kind: "promotion",
    title: "The Chair",
    tags: ["orders", "rivals"],
    speaker: "partners",
    background: "bg.ranch",
    text: "The Partners meet at [[a closed beach hotel|a ranch nobody owns on paper|a shuttered seafood place]]. Most of the families raise a glass to you; [[two|three]] keep their hands in their laps. Taking the chair [[draws heat|brings heat|draws attention]] and [[costs loyalty|costs you loyalty|costs some loyalty]]. Refusing costs more.",
    left: {
      label: "Turn down the chair.",
      meters: { loyalty: "-xl" },
      result: "A plaza boss from the south takes the chair and leaves you the plaza. A case of mezcal arrives every Christmas, carried in by four men."
    },
    right: {
      label: "Take the chair. Become Patrón.",
      promote: true,
      meters: { heat: "+m", loyalty: "-m" },
      result: "You sit. The families who left their glasses down send the finest gifts of anyone, and ask the most questions about your health."
    }
  },

  // ---- Seat fallback (8.4) ----
  {
    id: "seat_the_route_opens",
    kind: "scheduled",
    title: "An Open Road",
    tags: ["crew", "loads"],
    when: { flags: { lacks: ["route_open"] } },
    speaker: "tavo",
    slots: { boss: { person: "gunman" } },
    background: "bg.church",
    warning: "{tavo} says the man who runs the coast road has started taking his blood pressure pills with beer.",
    text: "{boss}, who ran the coast road [[fourteen|nineteen|twenty-two]] years, dies [[at a cockfight|in a hammock|at his daughter's wedding]]. At the wake {tavo} says the road needs a man. Asking [[costs loyalty|costs you loyalty|costs some loyalty]]. Flowers cost product.",
    left: {
      label: "Send flowers. Don't ask.",
      meters: { product: "-s" },
      set: ["route_open"],
      result: "You send white lilies, a truckload, and stay out of the kitchen where the men are talking. The widow thanks you by name. {tavo} counts the lilies."
    },
    right: {
      label: "Ask about the road.",
      meters: { fear: "+s", loyalty: "-s" },
      set: ["route_open"],
      result: "You ask by the coffee urn. {tavo} says a wake is no place for business, then tells you all of it before the rosary starts."
    }
  },
  {
    id: "seat_the_plaza_opens",
    kind: "scheduled",
    title: "An Empty Plaza",
    tags: ["orders", "town"],
    when: { flags: { lacks: ["plaza_open"] } },
    speaker: "narrator",
    slots: { boss: { person: "gunman" } },
    background: "bg.street",
    warning: "{tavo} says the man who runs Puerto Garza has started eating lunch with his back to the wall.",
    text: "{boss}, plaza boss for [[eleven|fifteen|twenty]] years, is arrested [[at his daughter's quinceañera|at the dentist|on the beach]]. The police chief is asking who to call. Calling first [[draws heat|brings heat|draws attention]]. Waiting [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Wait for the chief to call.",
      meters: { fear: "-s" },
      set: ["plaza_open"],
      result: "The chief calls everyone on the coast. On the third day he calls you, last, which you notice and so does he."
    },
    right: {
      label: "Call the chief first.",
      meters: { fear: "+s", heat: "+s" },
      set: ["plaza_open"],
      result: "You call him before dinner. He sounds relieved. He asks how you take your envelopes, as if it were coffee."
    }
  },
  {
    id: "seat_don_evaristo_retires",
    kind: "scheduled",
    title: "The Capital",
    tags: ["orders", "rituals"],
    when: { flags: { lacks: ["chair_empty"] } },
    speaker: "evaristo",
    background: "bg.ranch",
    warning: "{tavo} says Don Evaristo has been seeing a heart doctor in the capital.",
    text: "{evaristo}'s heart has [[one more year|a year, maybe two|until the rains]], and he's moving to his [[sister's|daughter's|brother's]]. The chair empties by the rains. Helping him pack [[costs product|costs you product|costs some product]]. Counting votes [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Help him pack.",
      meters: { product: "-s", loyalty: "+s" },
      set: ["chair_empty"],
      cast: { evaristo: { status: "away" } },
      result: "You load his saddles into the truck yourself. He gives you his father's rosary and tells you not to pray for anything you can buy."
    },
    right: {
      label: "Start counting votes.",
      meters: { fear: "+s", loyalty: "-s" },
      set: ["chair_empty"],
      cast: { evaristo: { status: "away", bond: -1 } },
      result: "You've counted the families before his truck is past the gate. He hears about it in the capital and sends you a bottle with a note: “Count twice.”"
    }
  }
]);
