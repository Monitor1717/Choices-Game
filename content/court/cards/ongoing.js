// Ongoing effects (DESIGN.md 14.16): choices that start something that runs every
// season, and the later cards that stop them. Each effect is named on its result
// line, ticks beside its meters, and sits in the Ledger's Running list.
// Starters come once a life. A stop card comes only while its effect runs.
Game.pack("court").cards([

  // ---- Morrow's pension: money from across the river, every quarter ----
  {
    id: "ong_morrow_pension",
    title: "A Quiet Pension",
    tags: ["morrow", "money"],
    when: { rank: { min: "courtier", max: "privy_councillor" } },
    weight: 12, cooldown: 200,
    speaker: "ambassador",
    background: "bg.river",
    text: "{ambassador|cap} says Morrow pays a small pension to [[friends of peace|its well-wishers|good neighbors]] at every court, [[quarterly|by the season|in gold]], asking nothing. Taking it is money every season, and a name in Morrow's book. Refusing it costs you his warmth.",
    left: {
      label: "Decline the pension.",
      meters: { purse: "-s", grace: "+s" },
      cast: { ambassador: { bond: -1 } },
      result: "{ambassador|cap} says he admires your scruples, and goes to the next name on his list, who accepts."
    },
    right: {
      label: "Accept the pension.",
      meters: { purse: "+m", allies: "-s" },
      ongoing: { id: "morrow_pension", label: "Morrow's pension", per: { purse: 1 }, seasons: 12 },
      result: "Morrow's pension arrives every quarter in a box of candied fruit, under the fruit. You develop a taste for candied fruit."
    }
  },
  {
    id: "ong_stop_the_pension",
    title: "Where Your Money Comes From",
    tags: ["morrow", "varga"],
    when: { running: ["morrow_pension"] },
    weight: 30, cooldown: 8,
    speaker: "varga",
    background: "bg.chamber",
    text: "{varga} asks, very pleasantly, why you get so many boxes of candied fruit from Morrow. Giving up the pension costs you the money. Keeping it costs you the Captain's good opinion, and she keeps a list.",
    left: {
      label: "Keep the pension.",
      meters: { grace: "-s", allies: "-s" },
      result: "You say you're fond of fruit. {varga} says so is she, and takes one, and writes something down while she chews it."
    },
    right: {
      label: "Give up the pension.",
      meters: { purse: "-s", grace: "+s" },
      stop: ["morrow_pension"],
      result: "You send the last box back unopened. {ambassador|cap} sends a note of regret. {varga} sends nothing, which is a good sign."
    }
  },

  // ---- The salon: an evening a week, and a following that grows ----
  {
    id: "ong_the_salon",
    title: "Thursday Evenings",
    tags: ["allies", "supper"],
    when: { rank: { min: "courtier" }, turn: { min: 5 } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.chamber",
    text: "You could hold a salon every Thursday in {room}: [[cards|music|poetry]], wine, and talk that stops when the door opens. Hosting it brings friends every week and costs wine every week. Not hosting costs you the court's best evening.",
    left: {
      label: "Don't start a salon.",
      meters: { allies: "-s", purse: "+s" },
      result: "Somebody else starts a Thursday salon, and it's very good. You go twice and are seated near the door."
    },
    right: {
      label: "Host Thursday evenings.",
      meters: { allies: "+m", purse: "-m" },
      ongoing: { id: "salon", label: "Thursday evenings", per: { allies: 1 }, seasons: 10 },
      result: "Thursday evenings begin with six guests and end, by spring, with forty. The wine bill could pay a regiment."
    }
  },
  {
    id: "ong_stop_the_salon",
    title: "The Thursday Talk",
    tags: ["allies", "varga"],
    when: { running: ["salon"] },
    weight: 30, cooldown: 8,
    speaker: "corrow",
    background: "bg.chamber",
    text: "{corrow} warns you that the talk at your Thursdays has turned to [[the succession|the Queen's age|the Prince]], and the Queen has asked who goes. Closing the salon costs you the following. Keeping it costs you her warning, unheeded.",
    left: {
      label: "Keep Thursdays going.",
      meters: { grace: "-m", repute: "+s" },
      result: "The talk goes on. A new guest comes every week now, who drinks nothing and remembers everything."
    },
    right: {
      label: "Close the salon.",
      meters: { allies: "-m", grace: "+s" },
      stop: ["salon"],
      result: "You send your regrets to forty people. Thirty of them stop bowing. {corrow} bows a little lower."
    }
  },

  // ---- Fenn's long loan: interest that runs every season ----
  {
    id: "ong_fenns_long_loan",
    title: "The Long Loan",
    tags: ["fenn", "money"],
    when: { rank: { min: "courtier" }, meters: { purse: { max: 45 } } },
    weight: 12, cooldown: 200,
    speaker: "fenn",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.town",
    text: "{fenn} offers {sum} now, at a long term, interest paid every season for as long as it takes. Taking it fills your purse today and drains it every quarter after. Refusing costs you the money you need now.",
    left: {
      label: "Refuse the long loan.",
      meters: { purse: "-s", repute: "+s" },
      result: "{fenn} smiles and says the offer stands, as offers from {fenn} always do."
    },
    right: {
      label: "Take the long loan.",
      meters: { purse: "+l", allies: "-s" },
      ongoing: { id: "fenn_loan", label: "Fenn's interest", per: { purse: -1 }, seasons: 14 },
      result: "The money comes in a single chest. Fenn's interest goes out in small purses, every quarter, carried by a boy who whistles."
    }
  },
  {
    id: "ong_stop_the_loan",
    title: "Paying Fenn Off",
    tags: ["fenn", "money"],
    when: { running: ["fenn_loan"], meters: { purse: { min: 45 } } },
    weight: 30, cooldown: 8,
    speaker: "fenn",
    background: "bg.town",
    text: "You have enough to pay {fenn} off in one sum, if you sell [[your carriage|the plate|your horses]]. Paying it all costs you the sale. Letting the interest run costs you a little every season, for years.",
    left: {
      label: "Let the interest run.",
      meters: { purse: "+s", repute: "-s" },
      result: "You keep the carriage. The boy with the whistle comes every quarter, and the neighbors know his tune."
    },
    right: {
      label: "Pay Fenn off in full.",
      meters: { purse: "-m", repute: "+s" },
      stop: ["fenn_loan"],
      result: "{fenn} counts it twice, tears the bond across, and says he'll miss your custom, which is true."
    }
  }
]);
