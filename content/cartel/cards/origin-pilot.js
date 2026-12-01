// The Pilot's own cards. Dirt strips, weight, fuel, and the radar on the base.
// Three of them form the arc that can end in Over the Weight.
Game.pack("cartel").cards([

  // ---- Arc: Over the Weight ----
  {
    id: "pilot_the_extra_bags",
    title: "A Little More",
    arc: "pilot_weight",
    tags: ["loads", "orders"],
    when: { origin: "pilot", turn: { min: 4 } },
    weight: 50,
    maxPerRun: 1,
    speaker: "tavo",
    background: "bg.ranch",
    text: "{tavo} wants [[ten|twelve|fifteen]] percent more on every flight. The plane can lift it, he says, he asked a man. You ask which man. He says a man who knows planes. The man [[sells tractors|is his cousin|has never seen your plane]].",
    left: {
      label: "Fly at the old weight.",
      meters: { loyalty: "-m", product: "-s", heat: "-s" },
      result: "You fly at the old weight. {tavo} sends the extra on a truck, which gets stopped, which he mentions to you every week for a year."
    },
    right: {
      label: "Take the extra weight.",
      meters: { product: "+m", loyalty: "+s", heat: "+s" },
      set: ["arc_pilot_heavy"],
      result: "The plane takes it, just. On takeoff the wheels clip the top of the windsock. Nobody mentions it but the windsock."
    }
  },
  {
    id: "pilot_the_mechanic",
    title: "The Mechanic",
    arc: "pilot_weight",
    tags: ["loads", "money"],
    when: { origin: "pilot", flags: { has: ["arc_pilot_heavy"] }, since: { arc_pilot_heavy: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "mechanic",
    slots: { mechanic: { person: "townie" } },
    background: "bg.ranch",
    text: "{mechanic}, who keeps your plane flying, says the landing gear is [[cracked|bending|tired]] from the extra weight. A new one comes from up north in [[six weeks|two months|a while]]. {tavo} has a flight on Friday that can't wait.",
    left: {
      label: "Ground the plane.",
      meters: { loyalty: "-m", product: "-m", heat: "-s" },
      result: "The plane sits under a tarp until the part comes. {tavo} rents a pilot from the Tailor's side, at a price, and tells you the price."
    },
    right: {
      label: "Weld it and fly.",
      meters: { product: "+m", heat: "+s" },
      set: ["arc_pilot_welded"],
      result: "{mechanic.first} welds it by flashlight and says a prayer over it, out loud, which {mechanic.he} has never done before."
    }
  },
  {
    id: "pilot_the_hot_night",
    title: "A Hot Night",
    arc: "pilot_weight",
    tags: ["loads"],
    when: { origin: "pilot", flags: { has: ["arc_pilot_welded"] }, since: { arc_pilot_welded: { min: 3 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.night",
    text: "It's the hottest night of the year, which makes the air thin, which makes the plane heavy. The strip is the short one. The load is the big one. {tavo}'s buyer is waiting on the other end with [[his engine running|a stopwatch|a very short temper]].",
    left: {
      label: "Leave a fifth of it behind.",
      meters: { product: "-l", loyalty: "-m", heat: "-s" },
      result: "You leave a fifth of it in the sorghum. You make it over the trees with room to spare. The buyer counts it, short, and calls {tavo} from the strip."
    },
    right: {
      label: "Take all of it.",
      meters: { product: "+l", heat: "+s" },
      end: "over_the_weight",
      result: "You open the throttle all the way."
    }
  },

  // ---- The work ----
  {
    id: "pilot_the_low_flight",
    title: "Palm Height",
    tags: ["loads", "law"],
    when: { origin: "pilot", flags: { has: ["pilot_flies_low"] } },
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.night",
    text: "Flying at palm height, you come over a beach at [[two in the morning|midnight|dawn]] and there's a family camping on it, [[around a fire|with a radio|in a tent]]. They look up. You're close enough to see the children's faces.",
    left: {
      label: "Climb over them, into radar.",
      meters: { heat: "+m", fear: "-s" },
      result: "You climb over them, into the radar. You land on time, and the next morning {ruelas}'s men are asking about a plane."
    },
    right: {
      label: "Stay low.",
      meters: { fear: "+s", loyalty: "+s", heat: "+s" },
      result: "You pass so low the sand jumps. The children wave. One of them, years later, tells a reporter about it."
    }
  },
  {
    id: "pilot_the_dinner_bill",
    title: "The Bill",
    tags: ["law", "money"],
    when: { origin: "pilot", flags: { has: ["pilot_pays_ruelas"] } },
    maxPerRun: 1,
    speaker: "ruelas",
    background: "bg.cantina",
    text: "{ruelas}'s dinners have gotten bigger. Last Tuesday it was [[lobster for twelve|a christening party|his whole officers' mess]]. The radar was switched off for exactly the length of the meal, and the meal was [[two hours|very fast|three courses]].",
    left: {
      label: "Pay for his dinners.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      result: "You pay, and shave four minutes off the route. {ruelas} adds dessert."
    },
    right: {
      label: "Refuse to pay for dinner.",
      meters: { fear: "+m", heat: "+s", product: "+s" },
      cast: { ruelas: { bond: -1 } },
      result: "He eats at home the next Tuesday. The radar is on. You fly on Wednesday instead, which is when the Americans fly."
    }
  },
  {
    id: "pilot_the_northern_end",
    title: "The Other End",
    tags: ["loads", "rivals"],
    when: { origin: "pilot", cast: { dunleavy: { status: "active" } } },
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} meets your plane herself at a strip [[in a potato field|by a lake|behind a racetrack]] up north, in a raincoat. She looks at the load, then at you. “You're early,” she says. “Nobody's early. Who are you running from?”",
    left: {
      label: "Credit a good tail wind.",
      meters: { fear: "-s", loyalty: "+s", heat: "+s" },
      result: "She says she'll remember that the wind is good for you. She pays exactly. She doesn't ask again."
    },
    right: {
      label: "Say you're always early.",
      meters: { fear: "+m", product: "-s", heat: "-s" },
      cast: { dunleavy: { bond: 1 } },
      result: "She almost smiles. Next time she asks for you by name, and pays a little extra, which she says is for being early."
    }
  }
]);
