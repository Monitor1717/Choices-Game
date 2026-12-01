// Core cards for the Patrón (DESIGN.md 22.3): the Company itself, the other companies,
// and the people who want the chair. Restraint on the left where there is a restrained choice.
Game.pack("cartel").cards([

  {
    id: "top_the_partners_dinner",
    title: "Dinner",
    tags: ["orders", "rivals"],
    when: { rank: "patron" },
    speaker: "partners",
    background: "bg.ranch",
    text: "The Partners come to [[dinner|Sunday dinner|a birthday dinner]] at the ranch, [[all five families|four families and a lawyer|five families and their wives]]. [[Over dessert|Over coffee|Between courses]] the oldest of them asks, [[mildly|politely|very gently]], whether the coast is being run for the Company or for you. [[Everyone keeps eating.|Nobody stops eating.|The forks keep moving.]]",
    left: {
      label: "Raise their share.",
      meters: { product: "-m", loyalty: "+m" },
      result: "You raise every family's share by a point. They thank you warmly and leave early, to count what a point is worth."
    },
    right: {
      label: "Ask which of them wants to know.",
      meters: { fear: "+s", loyalty: "-m", product: "+m" },
      result: "Nobody answers. The oldest of them compliments the flan. The next week, two of the families stop returning your calls."
    }
  },
  {
    id: "top_the_bank",
    title: "The Bank",
    tags: ["money", "law"],
    when: { rank: "patron" },
    speaker: "banker",
    slots: { banker: { person: "american" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "{banker}, from a bank in a country with no taxes and a great many palm trees, flies down to explain that {banker.he} can take {sum} a month, clean, for [[eleven|twelve|fourteen]] percent. {banker.he|cap} brought a brochure.",
    left: {
      label: "Keep the money at home.",
      meters: { product: "+m", heat: "+m" },
      result: "You keep it in the walls and under the floors. The walls start to bulge. Somebody in a federal office notices your water bill."
    },
    right: {
      label: "Sign with the bank.",
      meters: { product: "-m", heat: "-m", loyalty: "-s" },
      result: "{banker.first} takes it all, cleanly, and sends a fruit basket every Christmas. The Partners wonder whose money it's now."
    }
  },
  {
    id: "top_the_admiral",
    title: "The Admiral",
    tags: ["law", "orders"],
    when: { rank: "patron" },
    speaker: "ruelas",
    background: "bg.base",
    text: "There's a new admiral [[above|over]] {ruelas}, from [[the capital|the north|a navy family]], who [[doesn't drink|goes to Mass every day|has no family on the coast]]. {ruelas} says the admiral can't be [[bought|bought, or frightened|reached]]. {ruelas} says it with [[the look|the face|the smile]] of a man about to be very expensive.",
    left: {
      label: "Wait the admiral out.",
      meters: { product: "-m", heat: "-s" },
      result: "You stop every boat for four months. The admiral seizes nothing, and is transferred to a desk in the capital for not seizing anything."
    },
    right: {
      label: "Find the admiral's weak spot.",
      meters: { heat: "+s", fear: "+s", product: "+m" },
      add: { style_quiet: 1 },
      result: "It's his son, who's at a university up north. You never do anything about the son. You only make sure the admiral knows the address."
    }
  },
  {
    id: "top_the_succession",
    title: "After You",
    tags: ["rituals", "crew"],
    when: { rank: "patron", age: { min: 45 } },
    speaker: "partners",
    background: "bg.ranch",
    text: "[[The Partners|Two of the Partners|The oldest Partners]] would like to know, [[as friends|for planning purposes|purely as a courtesy]], who sits in [[the chair|your chair|the big chair]] after you. Nobody has asked you that [[since you sat down|to your face|in years]]. [[Everyone at the table has|Every man at the table has|Each of them has]] already decided who they think it should be.",
    left: {
      label: "Name nobody.",
      meters: { fear: "+s", loyalty: "-m", heat: "-s" },
      result: "You say the chair will decide that itself. Three men at the table quietly begin to campaign for it."
    },
    right: {
      label: "Name your plaza boss.",
      meters: { loyalty: "+m", fear: "-m" },
      result: "Your plaza boss thanks you, kisses your cheek, and starts counting how many years you've left. He's good with numbers."
    }
  },
  {
    id: "top_the_governor",
    title: "The Governor",
    tags: ["town", "favors"],
    when: { rank: "patron" },
    speaker: "peralta",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "{peralta} wants to be governor. It will cost {sum}, he says, and he'll [[remember who paid|not forget who paid|remember it]]. He has brought a [[map of the state|road map|map from a gas station]] with your roads already drawn on it, [[in pencil|in red ink|lightly, in pencil]].",
    left: {
      label: "Stay out of politics.",
      meters: { fear: "-m", heat: "-s", product: "+m" },
      result: "{peralta} finds the money somewhere else. When he wins, he remembers who didn't pay, too."
    },
    right: {
      label: "Pay for the campaign.",
      meters: { product: "-m", fear: "+m", heat: "+s" },
      result: "{peralta} wins by eleven points. His first speech is about the scourge of organized crime. He winks at nobody in particular."
    }
  },
  {
    id: "top_the_northern_buyer",
    title: "Port Calder",
    tags: ["money", "rivals"],
    when: { rank: { min: "plaza_boss" } },
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy}, who buys [[at the northern end|for the north]] in Port Calder, has come down herself, [[in a raincoat, in the heat|in a wool coat, in August|with an umbrella, in May]]. She'd like [[a better price|a lower price|ten percent off]]. She mentions that the Tailor's people have [[offered one|offered her one|made an offer]], and doesn't [[raise her voice once|smile once|touch her coffee]].",
    left: {
      label: "Give her the better price.",
      meters: { product: "+m", loyalty: "+s", fear: "-m" },
      cast: { dunleavy: { status: "active", bond: 1 } },
      result: "She shakes your hand like a man closing a gate. Her orders double by spring."
    },
    right: {
      label: "Tell her to buy from the Tailor.",
      meters: { fear: "+m", product: "-m" },
      cast: { dunleavy: { status: "active", bond: -1 } },
      result: "She thanks you for your time and buys from the Tailor for exactly one season. Then she comes back, and the price is hers."
    }
  }
]);
