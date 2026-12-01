// Arc: the war with the Tailor's company over the coast road (DESIGN.md 22.5).
// It opens at Lieutenant. Pay his toll and a truce follows; refuse and the war counter
// climbs. Three endings: The Handshake (a sit-down goes wrong), The Wedding (you strike
// where you should not), and The Coast Road (you win, and the Partners fear the winner).
// Counter: war (how hot the war on the coast road is).
Game.pack("cartel").cards([

  {
    id: "tailor_the_toll",
    title: "The Toll",
    arc: "tailor_war",
    tags: ["rivals", "loads"],
    when: { rank: { min: "lieutenant" } },
    weight: 30,
    maxPerRun: 1,
    speaker: "tailor",
    slots: { village: { pool: "village" } },
    background: "bg.road",
    text: "{tailor|cap} has put a checkpoint of his own on the coast road outside {village}: [[two trucks and a folding table|a tent and six men|a school bus across both lanes]]. Every truck that passes pays him [[a toll|a tenth|five hundred dollars]]. Yours included.",
    left: {
      label: "Pay the toll.",
      meters: { product: "-m", fear: "-m", heat: "-s" },
      set: ["tailor_paid"],
      result: "Your drivers pay, and get a receipt, [[handwritten|stamped|with a smiley face]]. {tailor|cap} sends word that he appreciates a reasonable neighbor."
    },
    right: {
      label: "Ram the checkpoint.",
      meters: { fear: "+m", heat: "+s", product: "+m" },
      set: ["tailor_war_on"],
      add: { war: 1, style_violent: 1 },
      result: "Your first truck goes through the folding table at eighty. The second one doesn't get that far. The war has a start date now."
    }
  },
  {
    id: "tailor_the_burned_trucks",
    title: "Burned",
    arc: "tailor_war",
    tags: ["rivals", "loads"],
    when: { flags: { has: ["tailor_war_on"] } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.road",
    text: "[[Three|Four|Five]] of your trucks burn [[on one night|in one week|at the same gas station]], up and down the coast road. The drivers got out. The {cover} didn't. The fire trucks came from Puerto Garza and [[watched|took photographs|arrived after]].",
    slots: { cover: { pool: "cover" } },
    left: {
      label: "Reroute through the villages.",
      meters: { product: "-s", fear: "-m", heat: "-m" },
      result: "Your trucks crawl through every village on the coast. The children learn the drivers' names. So does the Tailor."
    },
    right: {
      label: "Burn his warehouse.",
      meters: { fear: "+m", heat: "+m", product: "-s" },
      add: { war: 1, style_violent: 1 },
      result: "His warehouse burns for two days. You can see the smoke from {evaristo}'s ranch. He calls to ask whether that's yours."
    }
  },
  {
    id: "tailor_the_truce",
    title: "Terms",
    arc: "tailor_war",
    tags: ["rivals", "rituals"],
    when: { any: [ { flags: { has: ["tailor_paid"] } }, { count: { war: { min: 2 } } } ],
            flags: { lacks: ["tailor_truce"] } },
    weight: 50,
    maxPerRun: 1,
    speaker: "anselmo",
    background: "bg.church",
    text: "{anselmo} has been driving up and down the coast road with [[a basket of bread|holy water|the bishop's letter]], talking to both sides. He has terms: a sit-down, on [[a beach|neutral ground|the church steps]], with no guns. He has the Tailor's word. He'd like yours.",
    left: {
      label: "Give your word.",
      meters: { fear: "-m", loyalty: "-s", heat: "-s" },
      set: ["tailor_truce"],
      cast: { anselmo: { bond: 1 } },
      result: "{anselmo} writes it in his little book and blesses you, which he has never done before. He looks very tired."
    },
    right: {
      label: "Tell him the war goes on.",
      meters: { fear: "+m", heat: "+s" },
      add: { war: 1 },
      result: "{anselmo} closes his little book. “Then I'll do your funerals,” he says. “Both sides. I'm not proud.”"
    }
  },
  {
    id: "tailor_the_sitdown",
    title: "The Sit-Down",
    arc: "tailor_war",
    tags: ["rivals", "orders"],
    when: { flags: { has: ["tailor_truce"] }, since: { tailor_truce: { min: 2 } } },
    weight: 70,
    maxPerRun: 1,
    speaker: "tailor",
    background: "bg.beach",
    text: "The beach at [[dawn|low tide|sunrise]]. {tailor|cap} has come with [[two men|one man and a dog|his lawyer]], as agreed, and a [[thermos of coffee|bottle of mezcal|bag of oranges]]. He offers you a cup. Your men say there's a boat behind the point that wasn't there yesterday.",
    left: {
      label: "Drink the coffee. Talk.",
      meters: { product: "+m", fear: "-m" },
      end: "the_handshake",
      result: "You drink. It's very good coffee."
    },
    right: {
      label: "Walk away from the table.",
      meters: { fear: "+s", loyalty: "-m" },
      add: { war: 1 },
      result: "You walk back up the beach without a word. Behind you {tailor} pours your coffee out on the sand, slowly, and the boat behind the point starts its engine."
    }
  },
  {
    id: "tailor_the_wedding",
    title: "The Nephew's Wedding",
    arc: "tailor_war",
    tags: ["rivals", "rituals"],
    when: { count: { war: { min: 3 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.church",
    text: "{tailor|cap}'s nephew is getting married on Saturday at [[the church in Tres Palmas|a hotel in El Ancla|a ranch outside La Salina]]. Every man on his side will be there, unarmed, in a rented suit. Your men say it's the only chance you'll ever get.",
    left: {
      label: "Send a gift.",
      meters: { fear: "-m", loyalty: "+s", heat: "-s" },
      result: "You send a set of good knives, which is a joke, and a check, which isn't. {tailor|cap} sends a slice of cake back. The war cools by one degree."
    },
    right: {
      label: "Hit the wedding.",
      meters: { fear: "+xl", heat: "+l" },
      end: "the_wedding",
      result: "You take the chance."
    }
  },
  {
    id: "tailor_the_last_truck",
    title: "The Last Truck",
    arc: "tailor_war",
    tags: ["rivals", "orders"],
    when: { count: { war: { min: 3 } }, rank: { min: "lieutenant" } },
    weight: 70,
    maxPerRun: 1,
    speaker: "partners",
    background: "bg.ranch",
    text: "{tailor|cap}'s last truck crossed back over the river [[this morning|on Tuesday|at dawn]]. The coast road is yours, from Puerto Garza to the bridge. The Partners send their congratulations, [[warmly|in writing|in person]], and ask to see you at the ranch on Sunday.",
    left: {
      label: "Give the road to the Company.",
      meters: { fear: "-l", loyalty: "+m" },
      result: "You hand the road to {evaristo}'s people, every checkpoint and every driver. You keep nothing. The Partners say that was wise. They still watch you."
    },
    right: {
      label: "Keep the road.",
      meters: { fear: "+l", product: "+l" },
      end: "the_coast_road",
      result: "You keep the road."
    }
  }
]);
