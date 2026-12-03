// The Fisherman's own cards. A boat, a debt, a family, and the Company renting all three.
// Three of them form the arc that can end in Registered Owner.
Game.pack("cartel").cards([

  // ---- Arc: Registered Owner ----
  {
    id: "fisher_the_paper",
    title: "Paid in Full",
    arc: "fisher_boat",
    tags: ["money", "loads"],
    when: { origin: "fisherman", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "ines",
    background: "bg.office",
    text: "{ines} bought your boat debt [[this morning|with one call]], and slides a paper over: the Company uses the boat when it needs. Signing [[draws heat|brings heat|draws attention]]. Paying the bank yourself [[costs product|costs you product|costs some product]].",
    left: {
      label: "Keep paying the bank yourself.",
      meters: { product: "-l", loyalty: "-s", heat: "-s" },
      result: "{ines} tears the paper in half, politely. The bank takes your payments as if nothing happened. Nothing has, yet."
    },
    right: {
      label: "Sign the paper.",
      meters: { product: "+m", loyalty: "+s", heat: "+s" },
      set: ["arc_boat_owned"],
      result: "You sign in the same blue ink as the boat's registration. {ines} says the handwriting matches. She seems pleased about that."
    }
  },
  {
    id: "fisher_the_new_crew",
    title: "New Crew",
    arc: "fisher_boat",
    tags: ["crew", "loads"],
    when: { origin: "fisherman", flags: { has: ["arc_boat_owned"] }, since: { arc_boat_owned: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.docks",
    text: "Three strangers on your boat at dawn coil your ropes [[wrong|the way nobody here does]]. {tavo} says they're your crew. Staying captain [[costs fear|costs you fear|costs some fear]]. Handing over the keys [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Stay on as captain.",
      meters: { product: "+m", fear: "-s" },
      set: ["arc_boat_captain"],
      result: "You teach them to coil a rope. They teach you not to look in the forward hold."
    },
    right: {
      label: "Hand them the keys.",
      meters: { loyalty: "-m", product: "-s" },
      result: "You walk home along the beach. Your boat goes out without you, and for the first time in twenty years you sleep through a dawn."
    }
  },
  {
    id: "fisher_the_reef_run",
    title: "The Reef",
    arc: "fisher_boat",
    tags: ["loads", "law"],
    when: { origin: "fisherman", flags: { has: ["arc_boat_captain"] }, since: { arc_boat_captain: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.night",
    text: "Tonight's run goes past the reef, patrolled on [[Thursdays|the new moon]]. {tavo} says it's paid. Your oldest deckhand saw the gray boat at anchor. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]]. Sailing [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Refuse to sail.",
      meters: { loyalty: "-l", fear: "-s", heat: "-s" },
      result: "You sit on the dock all night with the engine key in your fist. Nobody sails. In the morning {tavo} doesn't speak to you, and the navy boat is still there."
    },
    right: {
      label: "Sail it.",
      meters: { loyalty: "+m", heat: "+s" },
      end: "registered_owner",
      result: "You sail it."
    }
  },

  // ---- The family ----
  {
    id: "fisher_the_nephew",
    title: "The Nephew",
    tags: ["home", "crew"],
    when: { origin: "fisherman", flags: { has: ["fisher_took_nephew"] }, turn: { min: 3 } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.docks",
    text: "Your nephew quit school, with a pager and [[a gold chain|new boots|a girlfriend in town]]. Your sister asks what you did. Keeping him on [[draws heat|brings heat|draws attention]]. A real boat [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Keep him on your crew.",
      meters: { loyalty: "+m", heat: "+s", product: "+s" },
      result: "At least he's on your boat, you tell your sister. She says, “That's what I'm afraid of.”"
    },
    right: {
      label: "Get him a job on a real boat.",
      meters: { loyalty: "-m", product: "-s", heat: "-s" },
      result: "You find him a berth on a tuna boat out of El Ancla. He goes, for your sister. He comes back in a month, with more chains."
    }
  },
  {
    id: "fisher_the_shaking",
    title: "Steady Hands",
    tags: ["home", "loads"],
    when: { origin: "fisherman", flags: { has: ["fisher_went_alone"] }, turn: { min: 3 } },
    maxPerRun: 1,
    speaker: "marisol",
    background: "bg.home",
    text: "Your hands have shaken every night since the first trip. {marisol} has noticed. She makes you [[chamomile tea|a hot bath|a drink of mezcal]] before bed and says nothing. Tell her, and she's in it with you. Don't, and she'll keep guessing.",
    left: {
      label: "Lie. Blame the cold.",
      meters: { fear: "+s", product: "-s" },
      cast: { marisol: { bond: -1 } },
      result: "“It's thirty degrees,” she says. She keeps making the tea. She stops sitting with you while you drink it."
    },
    right: {
      label: "Tell her about the trips.",
      meters: { loyalty: "-m", fear: "-s", product: "+s" },
      cast: { marisol: { bond: 1 } },
      result: "She listens with her hands around your hands. She doesn't tell you to stop. She tells you to be careful, which is harder to hear."
    }
  },
  {
    id: "fisher_the_old_men",
    title: "The Fish Market",
    tags: ["town"],
    when: { origin: "fisherman", rank: { max: "lieutenant" } },
    speaker: "old",
    slots: { old: { person: "fisher" } },
    background: "bg.docks",
    text: "{old}, who fished with your father, won't sell to you. [[He turns his back.|He sells to the man behind you.]] The old men watch. Buying elsewhere [[costs fear|costs you fear|costs some fear]]. Confronting him [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Buy from someone else.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "You buy your fish from a boy who doesn't know who you are. It's worse fish."
    },
    right: {
      label: "Confront him on the dock.",
      meters: { fear: "+m", heat: "+s" },
      result: "He says, “Your father would have known.” Then he sells you the fish, at twice the price, and you pay it."
    }
  }
]);
