// Prokop's arc, "A Friend" (DESIGN.md 11.3). The arrangement, the price going up,
// Internal Affairs, and what happens to a cop who falls. Exits: retired on your
// money, cooperating (A Friend on the Force), or missing (Okoro takes it personally,
// which joins her long war). Flags: arc_prokop_deal, arc_prokop_paying, arc_prokop_raise,
// arc_prokop_ia, arc_prokop_fell, arc_prokop_done.
Game.pack("mafia").cards([

  {
    id: "prokop_the_arrangement",
    title: "The Arrangement",
    arc: "prokop",
    tags: ["law", "money"],
    when: { turn: { min: 6 }, meters: { heat: { min: 35 } }, cast: { prokop: { status: "active" } },
            flags: { lacks: ["arc_prokop_deal"] }, not: { origin: "ex_cop" } },
    weight: 35,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.booth",
    slots: { nm: { pool: "name.town.last" } },
    text: "{prokop} has a proposal, over [[pie|pie and coffee|cherry pie]] at {nm}'s. A monthly envelope, [[the same day every month|the first of the month|regular as rent]], and certain complaints never leave his desk. Shaking on it costs cash every month. Saying no sends the complaints downtown.",
    left: {
      label: "Shake on it.",
      meters: { heat: "-m", cash: "-m" },
      set: ["arc_prokop_deal", "arc_prokop_paying"],
      cast: { prokop: { bond: 1 } },
      result: "You shake on it under the table. The first of every month, an envelope in a newspaper on a bench by the reservoir. It's almost restful."
    },
    right: {
      label: "No arrangements.",
      meters: { heat: "+s", cash: "+s" },
      set: ["arc_prokop_deal"],
      cast: { prokop: { bond: -1 } },
      result: "{prokop} finishes his pie and yours. “Your loss,” he says. The complaints leave his desk the following Monday, all at once."
    }
  },
  {
    id: "prokop_the_raise",
    title: "Cost of Living",
    arc: "prokop",
    tags: ["law", "money"],
    when: { flags: { has: ["arc_prokop_deal", "arc_prokop_paying"], lacks: ["arc_prokop_raise"] }, since: { arc_prokop_deal: { min: 4 } },
            cast: { prokop: { status: "active" } } },
    weight: 38,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.street",
    text: "The envelope by the reservoir isn't enough [[anymore|these days|for him now]]. {prokop}'s [[third|second|newest]] ex-wife has a lawyer, and the lawyer has [[a boat|a boat and a lake house|two boats]]. He'd like half again as much. Paying costs you. [[Refusing|Saying no|Turning it down]] sends patrol cars after your crew.",
    left: {
      label: "Refuse the raise.",
      meters: { cash: "+s", heat: "+m" },
      set: ["arc_prokop_raise"],
      cast: { prokop: { bond: -1, remember: "no_raise" } },
      result: "{prokop} says he understands. He doesn't understand. Your crew gets pulled over four times that month for broken taillights."
    },
    right: {
      label: "Pay the raise.",
      meters: { cash: "-m", heat: "-s" },
      set: ["arc_prokop_raise"],
      cast: { prokop: { bond: 1 } },
      result: "You pay it. {prokop} is so grateful he tips you about a raid you already knew about. It's the thought that counts."
    }
  },
  {
    id: "prokop_internal_affairs",
    title: "Internal Affairs",
    arc: "prokop",
    tags: ["law"],
    when: { flags: { has: ["arc_prokop_raise", "arc_prokop_paying"], lacks: ["arc_prokop_ia"] }, since: { arc_prokop_raise: { min: 4 } },
            cast: { prokop: { status: "active" } } },
    weight: 45,
    maxPerRun: 1,
    speaker: "prokop",
    background: "bg.night",
    text: "Internal Affairs has {prokop}'s bank records and a photo of the reservoir bench. He calls you at [[two|three|one]] in the morning, wanting to run to [[Costa Rica|Panama|Belize]]. Paying for it costs a fortune. Letting him fall leaves him time to think, and your name.",
    left: {
      label: "Pay for his retirement.",
      meters: { cash: "-l", heat: "-s" },
      set: ["arc_prokop_ia", "arc_prokop_done"],
      clear: ["arc_prokop_paying"],
      cast: { prokop: { status: "gone", bond: 1 } },
      result: "{prokop} retires somewhere warm on your money. He sends a photograph of himself in a hammock, holding a drink with an umbrella in it."
    },
    right: {
      label: "Let him fall.",
      meters: { cash: "+s", heat: "+m" },
      set: ["arc_prokop_ia", "arc_prokop_fell"],
      clear: ["arc_prokop_paying"],
      cast: { prokop: { bond: -2, remember: "let_him_fall" } },
      result: "You hang up. {prokop} is suspended on Monday and indicted in March. He has a great deal of time to think, and a great deal to think about."
    }
  },
  {
    id: "prokop_talking",
    title: "He Is Talking",
    arc: "prokop",
    tags: ["law", "orders"],
    when: { flags: { has: ["arc_prokop_fell"], lacks: ["arc_prokop_done"] }, since: { arc_prokop_ia: { min: 4 } },
            cast: { prokop: { status: "active" } } },
    weight: 48,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { fixer: { person: "wiseguy" } },
    background: "bg.night",
    text: "{prokop} is talking to the U.S. Attorney, a little at a time. {fixer} says it could stop, if somebody allows it. A hit on a federal witness draws all the heat there is. Forbidding it [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Allow the hit.",
      meters: { heat: "+xl", respect: "+m" },
      set: ["arc_prokop_done", "arc_okoro_war"],
      cast: { prokop: { status: "dead" }, okoro: { bond: -1 } },
      add: { style_violent: 1 },
      result: "{prokop} goes missing on the way to the courthouse. Every cop in Port Calder takes it personally. {okoro} takes it more personally than that."
    },
    right: {
      label: "Forbid the hit.",
      meters: { heat: "+m", loyalty: "-s" },
      set: ["arc_prokop_done"],
      schedule: [{ card: "prokop_the_last_envelope", in: [3, 8], note: "Prokop is saving the best for last." }],
      result: "You forbid it. Nobody kills cops, you say, which is a principle, and also a bet. {fixer.first} thinks you've gone soft."
    }
  },
  {
    id: "prokop_the_last_envelope",
    kind: "scheduled",
    title: "The Last Envelope",
    tags: ["law"],
    when: { cast: { prokop: { status: "active" } } },
    speaker: "prokop",
    background: "bg.street",
    warning: "{renzo} says Prokop got out on bail, and has been very friendly with everybody.",
    text: "{prokop} is out on bail and wants to meet at the bench by the reservoir, for old times' sake. One last envelope, he says. He needs it for the lawyer. His coat is buttoned, in July. Going risks a wire. Not going tells him you know.",
    left: {
      label: "Bring the envelope.",
      meters: { loyalty: "+s", cash: "-s" },
      end: "a_friend_on_the_force",
      result: "You bring it. He takes it, for the first time in his life, slowly, and holds it up a little higher than he needs to."
    },
    right: {
      label: "Don't go.",
      meters: { heat: "+m", respect: "-s" },
      result: "You don't go. {prokop} waits on the bench for an hour in his buttoned coat. Two men in a van across the street wait with him."
    }
  }
]);
