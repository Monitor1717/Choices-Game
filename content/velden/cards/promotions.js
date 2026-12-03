// Promotions (DESIGN.md 8.3, 8.4, 14.7, and 24.3). One card per rank, named by that
// rank's offer in pack.js. The accepting side has promote: true. Only the first
// refusal's cost is written here; the engine raises it for each refusal after that.
// Also here: the three seat fallbacks, for when no story has opened a seat.
Game.pack("velden").cards([

  // ---- The four offers ----
  {
    id: "promo_the_walk_in",
    kind: "promotion",
    title: "The Walk-In",
    tags: ["sources", "service"],
    speaker: "vos",
    slots: { walkin: { person: "source" }, crossing: { pool: "crossing" } },
    background: "bg.quay",
    text: "{walkin} came over through {crossing} and will only talk to you. {vos} offers you a case officer's pass. Taking it means the Directorate learns your face. Refusing means {walkin.first} goes to someone else.",
    left: {
      label: "Stay in the registry.",
      meters: { reputation: "-l" },
      result: "{walkin.first} goes to an officer from the second floor, who loses {walkin.him} in a month. The file comes down to you to be closed."
    },
    right: {
      label: "Take the pass. Run the case.",
      promote: true,
      meters: { suspicion: "+m" },
      result: "You meet {walkin.first} at [[the zoo|a swimming bath|the palm house]] every second Tuesday. By spring the Directorate has a photograph of you, a bad one, from the left."
    }
  },
  {
    id: "promo_the_section",
    kind: "promotion",
    title: "The Section",
    tags: ["service", "orders"],
    speaker: "vos",
    background: "bg.quay",
    text: "{vos} gives you the East Section: six officers, forty sources, and a safe that sticks. Taking it means every one of their mistakes is yours. Turning it down means taking orders from whoever does take it.",
    left: {
      label: "Turn the section down.",
      meters: { trust: "-l" },
      result: "The section goes to a man from the capital who has never crossed the wall. He asks you how it's done, weekly, and takes the credit, monthly."
    },
    right: {
      label: "Take the section.",
      promote: true,
      meters: { assets: "-m" },
      result: "You inherit six officers, forty files, and the safe's combination, written under the desk. Two of the forty sources are dead. Nobody had noticed."
    }
  },
  {
    id: "promo_the_station",
    kind: "promotion",
    title: "The Station",
    tags: ["service", "capital"],
    speaker: "haldane",
    background: "bg.ministry",
    text: "{haldane} asks you to run Velden Station. “It's the only job in the Service that matters,” he says, “and the only one that can end you in an afternoon.” Refusing it leaves you under a stranger. Taking it puts every crossing on your desk.",
    left: {
      label: "Turn the station down.",
      meters: { reputation: "-l" },
      result: "{haldane} gives Velden to a man from another station who doesn't know the city. You spend a year teaching him which bridges are watched."
    },
    right: {
      label: "Take the station.",
      promote: true,
      meters: { trust: "-m" },
      result: "Your first morning as Station Chief, the Directorate sends flowers to your office. The card is blank. The florist is one of yours."
    }
  },
  {
    id: "promo_the_chair",
    kind: "promotion",
    title: "The Chair",
    tags: ["capital", "orders"],
    speaker: "committee",
    background: "bg.ministry",
    text: "{committee|cap} would like you to be the next Chief. The chair comes with a car, a knighthood, and a budget you have to beg for every spring. Refusing it ends your rise. Accepting it ends your time in the field.",
    left: {
      label: "Turn down the chair.",
      meters: { trust: "-xl" },
      result: "{committee|cap} gives the Service to a diplomat. He sends you a kind letter, and then he sends you somewhere cold."
    },
    right: {
      label: "Take the chair. Become Chief.",
      promote: true,
      meters: { assets: "-m", trust: "-m" },
      result: "You move into the corner office with the clock that runs four minutes slow. You leave it slow. Every Chief before you has."
    }
  },

  // ---- The seat fallbacks ----
  {
    id: "seat_the_section_opens",
    kind: "scheduled",
    title: "An Empty Desk",
    tags: ["service"],
    when: { flags: { lacks: ["section_open"] } },
    speaker: "narrator",
    slots: { boss: { person: "officer" } },
    background: "bg.quay",
    warning: "{frieda} says the East Section's chief has been drinking at lunch.",
    text: "{boss}, who runs the East Section, is sent home in a hurry over [[a typing pool affair|a lost briefcase|a quarrel with Vos]]. The desk sits empty. Asking {vos} for it costs a favor. Working for it costs the time you'd spend on your sources.",
    left: {
      label: "Ask Vos for the desk.",
      meters: { trust: "+s", assets: "-m" },
      set: ["section_open"],
      result: "{vos} says she'll think about it, which from her is yes. It costs you two sources you hand to other officers, as a gesture."
    },
    right: {
      label: "Work the section's cases.",
      meters: { reputation: "+s", trust: "-s" },
      set: ["section_open"],
      result: "You run {boss.first}'s sources as well as your own for a season. Vos notices that the section ran better without {boss.him}."
    }
  },
  {
    id: "seat_vos_goes_home",
    kind: "scheduled",
    title: "Vos Goes Home",
    tags: ["service", "capital"],
    when: { flags: { lacks: ["station_open"] } },
    speaker: "vos",
    background: "bg.quay",
    warning: "{frieda} says Vos has started taking her lunch alone.",
    text: "{vos} has been called home to the capital, to a job with a long title and no sources. She asks you to help her pack. The station will go to whoever the Chief hears about first. Going to him costs her trust. Waiting costs you the seat.",
    left: {
      label: "Help her pack. Say nothing.",
      meters: { trust: "+s", reputation: "-s" },
      set: ["station_open"],
      cast: { vos: { bond: 1 } },
      result: "She gives you her umbrella, the good one, and the name of the man at the ministry who reads cables before the Chief does."
    },
    right: {
      label: "Cable the Chief yourself.",
      meters: { reputation: "+s", trust: "-s" },
      set: ["station_open"],
      cast: { vos: { bond: -1, remember: "went_over_her" } },
      result: "Your cable reaches {haldane} the same afternoon. Vos reads a copy of it on the train home. She doesn't send you a postcard."
    }
  },
  {
    id: "seat_haldane_retires",
    kind: "scheduled",
    title: "The Old Man",
    tags: ["capital"],
    when: { flags: { lacks: ["chair_open"] } },
    speaker: "haldane",
    background: "bg.ministry",
    warning: "{frieda} says the Chief has started reading poetry at meetings.",
    text: "{haldane} tells you over lunch that he's leaving at Easter. The Committee will choose his successor, and has started choosing. Asking him to name you costs his good opinion. Lobbying the ministers costs you the field.",
    left: {
      label: "Ask him to name you.",
      meters: { trust: "+s", reputation: "-s" },
      set: ["chair_open"],
      cast: { haldane: { bond: -1 } },
      result: "{haldane} says the Service isn't a family firm. Then he puts you at the top of a short list, in pencil."
    },
    right: {
      label: "Dine with the ministers.",
      meters: { reputation: "+s", suspicion: "+s" },
      set: ["chair_open"],
      result: "Six dinners in the capital. The ministers like you, and the Directorate, which photographs the restaurants, now knows what you eat."
    }
  }
]);
