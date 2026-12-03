// Mrs. Dunleavy's arc, "The Waterfront" (DESIGN.md 11.3). Her tax on your swag, a
// favor you did not ask for, the day she calls it in, and then alliance or war.
// War has an ending risk: Low Tide. Memories are in cast.js. Flags:
// arc_dunleavy_tax, arc_dunleavy_favor, arc_dunleavy_called, dock_war, dock_ally.
Game.pack("mafia").cards([

  {
    id: "dunleavy_the_tax",
    title: "The Tax",
    arc: "dunleavy",
    tags: ["money", "rivals"],
    when: { turn: { min: 6 }, cast: { dunleavy: { status: "active" } }, flags: { lacks: ["arc_dunleavy_tax"] } },
    weight: 35,
    maxPerRun: 1,
    speaker: "dunleavy",
    slots: { swag: { pool: "swag" } },
    background: "bg.docks",
    text: "A load of yours came through pier six [[last night|on Tuesday|in the fog]]: {swag}. {dunleavy} wants [[ten percent|a tenth|ten percent, off the top]] for the union's widows. Paying [[costs money|costs you money|costs cash]] and face. Refusing [[draws heat|brings heat|draws the heat]] on the pier.",
    left: {
      label: "Refuse to pay.",
      meters: { cash: "+s", heat: "+s" },
      set: ["arc_dunleavy_tax"],
      cast: { dunleavy: { bond: -1, remember: "refused_tax" } },
      result: "{dunleavy} agrees that the pier is public. The next week, pier six has a strike, which is also public, and lasts exactly as long as you need it."
    },
    right: {
      label: "Pay the ten percent.",
      meters: { cash: "-m", respect: "-s" },
      set: ["arc_dunleavy_tax"],
      cast: { dunleavy: { bond: 1, remember: "paid_tax" } },
      result: "You pay in cash, with a little extra for the orphans. {dunleavy} writes you a receipt, which is the most frightening thing anyone has ever handed you."
    }
  },
  {
    id: "dunleavy_the_favor",
    title: "A Favor You Did Not Ask For",
    arc: "dunleavy",
    tags: ["favors", "law"],
    when: { flags: { has: ["arc_dunleavy_tax"], lacks: ["arc_dunleavy_favor"] }, since: { arc_dunleavy_tax: { min: 4 } },
            cast: { dunleavy: { status: "active" } } },
    weight: 38,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "The customs inspector about to open your container at [[pier nine|pier four|pier eleven]] has been transferred to [[Duluth|Buffalo|Toledo]]. {dunleavy} mentions it over tea, [[as news|in passing|as gossip]]. You owe her now. Thanking her [[admits the debt|admits you owe her|owns the debt]]. Refusing to owe her invites a test.",
    left: {
      label: "Thank her properly.",
      meters: { cash: "-s", loyalty: "-s" },
      set: ["arc_dunleavy_favor"],
      cast: { dunleavy: { bond: 1 } },
      schedule: [{ card: "dunleavy_calls_it_in", in: [6, 14], note: "You owe Mrs. Dunleavy one." }],
      result: "You thank her properly, with flowers for her husband's grave. She says he'd have liked them. He hated flowers. That's the point."
    },
    right: {
      label: "Refuse to owe her.",
      meters: { respect: "+s", heat: "+s" },
      set: ["arc_dunleavy_favor"],
      cast: { dunleavy: { bond: -1 } },
      schedule: [{ card: "dunleavy_calls_it_in", in: [6, 14], note: "You owe Mrs. Dunleavy one, whether you asked or not." }],
      result: "{dunleavy} agrees that you didn't. She pours more tea. “Nobody ever asks,” she says. “And yet everyone owes.”"
    }
  },
  {
    id: "dunleavy_calls_it_in",
    kind: "scheduled",
    title: "Called In",
    tags: ["favors", "rivals"],
    when: { cast: { dunleavy: { status: "active" } } },
    speaker: "dunleavy",
    background: "bg.docks",
    warning: "{renzo} says Mrs. Dunleavy has been asking where you'll be on Saturday.",
    text: "{dunleavy} calls it in [[on the worst night|at the worst time|on your one night off]]: your [[godson's|niece's|goddaughter's]] christening. A rival local is organizing her piers, and she wants them discouraged tonight. Doing it costs your family the night. [[Refusing|Saying no|Turning it down]] costs her favor.",
    left: {
      label: "Miss the christening.",
      meters: { loyalty: "-m", heat: "+m" },
      set: ["arc_dunleavy_called"],
      cast: { dunleavy: { bond: 1 } },
      result: "The rival local is discouraged. Your family is discouraged too. {dunleavy} sends a silver baby cup, engraved, the next morning."
    },
    right: {
      label: "Refuse. Go to the christening.",
      meters: { respect: "-s", heat: "+s" },
      set: ["arc_dunleavy_called"],
      cast: { dunleavy: { bond: -2, remember: "said_not_tonight" } },
      result: "You go to the christening. {dunleavy} sends a silver baby cup too, unengraved, with nothing in it, which is a different message."
    }
  },
  {
    id: "dunleavy_alliance_or_war",
    title: "The Waterfront",
    arc: "dunleavy",
    tags: ["rivals", "money"],
    when: { flags: { has: ["arc_dunleavy_called"], lacks: ["dock_war", "dock_ally"] }, since: { arc_dunleavy_called: { min: 3 } },
            cast: { dunleavy: { status: "active" } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: [
      { when: { cast: { dunleavy: { bond: { max: -1 } } } },
        say: "{dunleavy} wants your crews off every pier by [[the first of the month|the first|Labor Day]], unless you sign her terms on a napkin: half of everything. [[Refusing|Saying no|Turning it down]] means war on the water. [[Four hundred|Three hundred|Five hundred]] longshoremen applaud." },
      "{dunleavy} [[proposes|offers|lays out]] an alliance: her piers, your trucks, one envelope, split down the middle every Friday, forever. She has brought a contract. It is written on a [[napkin|bar napkin|cocktail napkin]], in [[green|green|red]] ink."
    ],
    left: {
      label: "Sign the napkin.",
      meters: { cash: "+m", respect: "-m" },
      set: ["dock_ally"],
      cast: { dunleavy: { bond: 1 } },
      result: "You sign the napkin. The docks open to you like a church door. You hand over half of everything every Friday, to a widow with colored ink."
    },
    right: {
      label: "Go to war.",
      meters: { respect: "+m", heat: "+m" },
      set: ["dock_war"],
      cast: { dunleavy: { bond: -2 } },
      add: { style_violent: 1 },
      result: "It starts with a forklift through a windshield and goes on from there. Every crate on the waterfront becomes a question."
    }
  },
  {
    id: "dunleavy_the_dock_war",
    title: "Pier Six",
    tags: ["rivals", "scores"],
    when: { flags: { has: ["dock_war"] }, cast: { dunleavy: { status: "active" } } },
    weight: 30,
    cooldown: 4,
    speaker: "narrator",
    background: "bg.docks",
    text: "The dock war goes on. Last night somebody tipped two of your trucks into the harbor at pier six. The union says it was the tide. A truce [[costs money and face|costs cash and face|costs money and pride]]. Hitting back costs heat, and more trucks.",
    left: {
      label: "Ask for a truce.",
      meters: { respect: "-m", cash: "-m" },
      result: "{dunleavy} agrees to a truce for a month and charges you for the trucks. You pay for your own trucks, which is a special feeling."
    },
    right: {
      label: "Hit back.",
      meters: { respect: "+s", heat: "+m" },
      add: { dock_war_hits: 1 },
      result: "You hit back at the union hall. The windows are replaced by Monday. Everybody keeps count, especially the harbor."
    }
  },
  {
    id: "dunleavy_low_tide",
    title: "A Walk on the Pier",
    tags: ["rivals"],
    when: { flags: { has: ["dock_war"] }, since: { dock_war: { min: 3 } }, cast: { dunleavy: { status: "active" } } },
    weight: { base: 60, mods: [{ when: { count: { dock_war_hits: { min: 1 } } }, mul: 1.6 }] },
    maxPerRun: 1,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} invites you to walk the end of pier six with her, at night, to talk about peace. The longshoremen have gone home early. Walking alone with her could be peace or the harbor. Sending someone else is an insult she'll remember.",
    left: {
      label: "Walk with her.",
      meters: { loyalty: "+s", heat: "-s" },
      end: "low_tide",
      result: "You walk with her. She talks about her husband, and the pier he worked for thirty years, and how the harbor always gives things back."
    },
    right: {
      label: "Send someone else.",
      meters: { respect: "-m", heat: "+m" },
      cast: { dunleavy: { status: "gone" } },
      result: "You send someone else. He comes back, which surprises everyone. {dunleavy} retires to Galway the next month, and the war ends without a treaty."
    }
  }
]);
