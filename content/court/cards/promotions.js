// Promotions (DESIGN.md 8.3, 8.4, 14.7, and 25.3). One card per rank, named by that
// rank's offer in pack.js. The accepting side has promote: true. Only the first
// refusal's cost is written here; the engine raises it for each refusal after that.
// Also here: the three seat fallbacks, for when no story has opened a seat.
Game.pack("court").cards([

  // ---- The four offers ----
  {
    id: "promo_the_long_table",
    kind: "promotion",
    title: "A Place at the Long Table",
    tags: ["household", "favor"],
    speaker: "corrow",
    background: "bg.gallery",
    text: "{corrow} says the Queen has noticed you, and there's a room going in the east wing and a place at the long table. Taking it means you're a courtier, with a courtier's tailor bills. Refusing means carrying gloves another year.",
    left: {
      label: "Stay a page a while longer.",
      meters: { grace: "-l" },
      result: "The room goes to a lord's nephew who can't read. He's at the long table by midwinter. You hold his chair."
    },
    right: {
      label: "Take the room and the seat.",
      promote: true,
      meters: { purse: "-m" },
      result: "Your first supper at the long table, you're seated below the salt, beside a deaf baron. You've never been happier, or more in debt to a tailor."
    }
  },
  {
    id: "promo_the_household",
    kind: "promotion",
    title: "The Household",
    tags: ["household", "favor"],
    speaker: "vell",
    background: "bg.council",
    text: "{vell} offers you the Household: four hundred servants, the kitchens, the stables, and the seating plan for every supper. Taking it means every insult at table is yours. Turning it down leaves you a courtier under whoever takes it.",
    left: {
      label: "Turn down the Household.",
      meters: { grace: "-l" },
      result: "The Household goes to a cousin of the Bishop's who seats two enemies side by side in his first week. Somebody draws a knife over the fish."
    },
    right: {
      label: "Take the keys of the Household.",
      promote: true,
      meters: { allies: "-m" },
      result: "The keys weigh as much as a cat. By the end of the first week you know who steals the candles, and who you can't afford to stop."
    }
  },
  {
    id: "promo_the_council",
    kind: "promotion",
    title: "The Council Table",
    tags: ["council", "favor"],
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} offers you a seat on the Privy Council, at the table beside her, where every vote is remembered. Taking it makes you a target for every lord who wanted the chair. Refusing it ends her interest, perhaps for good.",
    left: {
      label: "Ask to stay in the Household.",
      meters: { grace: "-xl" },
      result: "{queen|cap} says she's sorry to hear it, in the voice she uses for ambassadors. The chair goes to a lord who votes the way {vell} tells him."
    },
    right: {
      label: "Take the chair.",
      promote: true,
      meters: { allies: "-m", purse: "-s" },
      result: "Your first council lasts six hours and decides nothing. On the way out, three lords you've never met ask you to dine. None of them means it kindly."
    }
  },
  {
    id: "promo_the_seals",
    kind: "promotion",
    title: "The Great Seals",
    tags: ["council", "kingdom"],
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} holds out the Great Seals of Ardell: the Lord Chancellor's office, the kingdom's business, and the blame for all of it. Refusing ends your rise here. Accepting makes every failure in the realm yours by name.",
    left: {
      label: "Decline the seals.",
      meters: { grace: "-xl" },
      result: "The seals go to a lord from the Assembly who has never read a treaty. {queen|cap} sends you a gift afterward. It's a very small one."
    },
    right: {
      label: "Take the seals of Ardell.",
      promote: true,
      meters: { allies: "-m", repute: "-s" },
      result: "The seals are heavier than they look, and the box they live in has your name on it by evening. The old name is painted out, not quite."
    }
  },

  // ---- The seat fallbacks ----
  {
    id: "seat_the_old_steward",
    kind: "scheduled",
    title: "The Old Steward",
    tags: ["household"],
    when: { flags: { lacks: ["household_open"] } },
    speaker: "narrator",
    slots: { steward: { person: "lord" } },
    background: "bg.kitchen",
    warning: "{pell} sings that the Steward has started counting the spoons twice.",
    text: "{steward}, Steward of the Household for [[twenty|eighteen|twenty-six]] years, is retiring to [[his sister's|the country|a smaller house]]. Asking {vell} for the keys costs a favor. Running the kitchens for him first costs a season you'd spend at court.",
    left: {
      label: "Ask Vell for the keys.",
      meters: { grace: "+s", allies: "-m" },
      set: ["household_open"],
      result: "{vell} says he'll mention it, which from him is yes. It costs you a promise to support his nephew's lawsuit. You don't know the nephew."
    },
    right: {
      label: "Run the kitchens for a season.",
      meters: { allies: "+s", purse: "-s" },
      set: ["household_open"],
      result: "You run the Household in all but name for a season. The cooks like you. {steward.first} says so in his farewell speech, which is most of his speech."
    }
  },
  {
    id: "seat_the_empty_chair",
    kind: "scheduled",
    title: "The Empty Chair",
    tags: ["council"],
    when: { flags: { lacks: ["council_open"] } },
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    warning: "{pell} sings that an old councillor has started to cough at council.",
    text: "{lord}, who has sat on the Privy Council since [[before the Queen|her coronation|the last war]], has died at supper. Canvassing for his chair costs you allies who wanted it. Waiting to be asked costs you the seat, probably.",
    left: {
      label: "Canvass for the chair.",
      meters: { allies: "-m", grace: "+s" },
      set: ["council_open"],
      result: "You visit eleven lords in four days. Seven promise their support. You only need four, and you're not sure about any of them."
    },
    right: {
      label: "Wait to be asked.",
      meters: { repute: "+s", grace: "-s" },
      set: ["council_open"],
      result: "You wait, very visibly, in the antechamber. The Queen likes modesty, or says she does. The chair stays empty a month while she decides."
    }
  },
  {
    id: "seat_vell_steps_down",
    kind: "scheduled",
    title: "The Old Man's Gout",
    tags: ["council", "kingdom"],
    when: { flags: { lacks: ["seals_open"] } },
    speaker: "vell",
    background: "bg.council",
    warning: "{pell} sings that the Chancellor's gout is in both feet now.",
    text: "{vell} tells you over cards that his gout has won and he's giving back the seals at midsummer. Asking for his blessing costs his regard. Courting the Assembly instead costs you time at the Queen's side.",
    left: {
      label: "Ask him to name you.",
      meters: { grace: "+s", allies: "-s" },
      set: ["seals_open"],
      cast: { vell: { bond: -1 } },
      result: "{vell} says the seals aren't his to give. Then he jots your name on a playing card, and tucks it in his sleeve."
    },
    right: {
      label: "Dine with the Assembly.",
      meters: { allies: "+s", grace: "-s" },
      set: ["seals_open"],
      result: "Six dinners with the lords of the Assembly. They like your wine. The Queen hears you've been dining out, and asks with whom."
    }
  }
]);
