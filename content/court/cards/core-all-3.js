// More core cards, mostly for the lower ranks (DESIGN.md 25.6). Small chances to make
// money at court, each paid for in your name: the perks of carrying things, knowing
// things, and standing near people.
Game.pack("court").cards([

  {
    id: "all3_the_candle_perks",
    title: "Candle Ends",
    tags: ["money", "household"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { chandler: { person: "merchant" } },
    background: "bg.kitchen",
    text: "{chandler}, the chandler, buys the palace's half-burned candles from whoever carries them out, a [[penny|ha'penny|silver bit]] a pound. It's an old perk and a little shameful. Selling costs your dignity. Refusing costs you the money.",
    left: {
      label: "Leave the candles.",
      meters: { grace: "+s", repute: "-s" },
      result: "The candle ends go to another page, who buys a new hat. You keep your dignity, which doesn't keep you warm."
    },
    right: {
      label: "Sell the candle ends.",
      meters: { purse: "+m", repute: "-s" },
      result: "You carry a sack of candle ends out of the back gate every week. The gate guard calls you the Lamplighter."
    }
  },
  {
    id: "all3_the_tip",
    title: "A Tip at the Door",
    tags: ["money", "favor"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.gallery",
    text: "{lord} presses {sum} into your hand to be shown to the Queen ahead of his turn. Every doorkeeper takes such money. Taking it costs your name if it's noticed. Refusing costs you the money, and him.",
    left: {
      label: "Refuse it and keep the order.",
      meters: { grace: "+m", repute: "-s" },
      result: "{lord.first} waits his turn, red in the face. The Queen's chamberlain notices you didn't take the money, and nods."
    },
    right: {
      label: "Take it and show him in.",
      meters: { purse: "+m", repute: "-m" },
      result: "{lord.first} goes in first. The three lords he passed in line remember your face, and the coin."
    }
  },
  {
    id: "all3_the_old_clothes",
    title: "The Queen's Old Gowns",
    tags: ["money", "queen"],
    when: { rank: { max: "steward" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { dealer: { person: "merchant" } },
    background: "bg.chamber",
    text: "The Queen gives her old gowns to her household, and {dealer} in the town pays well for royal silk. Selling yours brings money and a story. Wearing it costs you the money and looks like you're copying her.",
    left: {
      label: "Wear the gown.",
      meters: { grace: "+s", repute: "-m" },
      result: "You wear it to supper. The Queen recognizes it at once and says it suited her better. The table agrees, silently."
    },
    right: {
      label: "Sell it to {dealer.first}.",
      meters: { purse: "+l", repute: "-m" },
      result: "{dealer.first} pays handsomely. A month later the gown turns up on the wife of a Morrow wool merchant, at chapel."
    }
  },
  {
    id: "all3_the_knowing",
    title: "What You Know",
    tags: ["secrets", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { merchant: { person: "merchant" }, secret: { pool: "secret" } },
    background: "bg.town",
    text: "{merchant} would pay for a hint about {secret}, which you happen to know. It's only a hint. Selling it costs your name if it's traced. Keeping quiet costs you the money, and {merchant.first}'s gratitude.",
    left: {
      label: "Keep quiet.",
      meters: { allies: "+s", repute: "-s" },
      result: "{merchant.first} thanks you for nothing, politely. You keep the secret, and it keeps its value, for now."
    },
    right: {
      label: "Sell the hint.",
      meters: { purse: "+m", repute: "-m" },
      result: "{merchant.first} pays in coin and buys low by Friday. Somebody else at court wonders how the town knew so soon."
    }
  },
  {
    id: "all3_the_godchild",
    title: "A Sponsor's Cup",
    tags: ["allies", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.chapel",
    text: "{lord} asks you to stand as sponsor to his new [[son|daughter|twins]], an honor that comes with a silver cup and a lifelong interest. Accepting costs the cup and ties you to his feuds. Refusing costs you {lord.first}.",
    left: {
      label: "Refuse the honor.",
      meters: { repute: "+s", allies: "-m" },
      result: "{lord.first} asks someone else, who brings a bigger cup. The child grows up never knowing your name."
    },
    right: {
      label: "Stand sponsor.",
      meters: { allies: "+m", purse: "-s" },
      result: "You buy the cup and hold the baby, who cries. {lord.first} calls you family. His enemies start to as well."
    }
  },
  {
    id: "all3_the_gift_returned",
    title: "The Gift",
    tags: ["money", "rivals"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { rival: { person: "courtier" }, gift: { pool: "gift" } },
    background: "bg.chamber",
    text: "{rival}, who has never liked you, sends {gift} with a note of friendship. It's worth a great deal. Keeping it makes you {rival.first}'s debtor. Sending it back costs you the gift and starts a feud.",
    left: {
      label: "Send it back.",
      meters: { repute: "+s", allies: "-m" },
      result: "{rival.first} receives it back unopened and tells everyone you're proud. You are. It doesn't help."
    },
    right: {
      label: "Keep the gift.",
      meters: { purse: "+m", repute: "-m" },
      result: "Three months later {rival.first} asks you for a small favor in council. You owe {rival.him}, and everyone knows it."
    }
  },
  {
    id: "all3_the_portrait_miniature",
    title: "The Miniature",
    tags: ["queen", "favor"],
    weight: 10,
    cooldown: 30,
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} gives you a miniature of herself set in [[pearls|garnets|gold]], a sign of favor everyone will see. Wearing it is a boast. Selling it would pay your debts and is unthinkable. Keeping it in a drawer costs you the boast.",
    left: {
      label: "Keep it in a drawer.",
      meters: { allies: "+s", grace: "-s" },
      result: "You show it to nobody. The Queen asks, a month later, why you never wear it, and seems hurt."
    },
    right: {
      label: "Wear it at your throat.",
      meters: { grace: "+m", allies: "-m" },
      result: "Every eye in the gallery goes to your throat. Six people who wanted that miniature start counting your faults."
    }
  },
  {
    id: "all3_the_family_debt",
    title: "Your Family's Debt",
    tags: ["home", "money"],
    when: { cast: { home: { status: "active" } } },
    weight: 8,
    cooldown: 40,
    speaker: "home",
    background: "bg.home",
    text: "{home} writes that the family owes the [[miller|bishop|county]] more than the farm is worth, and asks you to pay. Paying costs you a year at court. Refusing costs the family the farm, and {home} won't forgive it.",
    left: {
      label: "Pay the debt.",
      meters: { allies: "+s", purse: "-m" },
      result: "The farm is saved. You wear last year's coat to the masque. {home} writes that everyone at home prays for you now."
    },
    right: {
      label: "Refuse to pay.",
      meters: { purse: "+s", allies: "-m" },
      result: "The farm is sold. {home} moves to a cousin's and stops writing. You hear the news from someone else."
    }
  },
  {
    id: "all3_the_borrowed_jewels",
    title: "The Borrowed Jewels",
    tags: ["masque", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "fenn",
    background: "bg.town",
    text: "{fenn} will hire you a set of [[emeralds|diamonds|rubies]] for the masque, for a night, at a price. Wearing them makes you the talk of the room. Going plain costs you the room. Losing one would cost everything.",
    left: {
      label: "Go plain.",
      meters: { purse: "+s", repute: "-s" },
      result: "You go plain and nobody notices you, which is restful. A lady in hired emeralds is noticed all night, for the wrong reasons."
    },
    right: {
      label: "Hire the jewels.",
      meters: { repute: "+m", purse: "-s" },
      result: "You glitter. Every eye follows you. At dawn you count the stones twice before you give them back."
    }
  },
  {
    id: "all3_the_tithe_of_honors",
    title: "The Honors List",
    tags: ["money", "favor"],
    when: { rank: { min: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { merchant: { person: "merchant" } },
    background: "bg.council",
    text: "{merchant} wants a knighthood and will pay whoever gets {merchant.his} name on the honors list. Getting it there costs your name if anyone asks why. Refusing costs you the money.",
    left: {
      label: "Refuse {merchant.first}.",
      meters: { allies: "+s", repute: "-s" },
      result: "{merchant.first} finds someone else by spring and is knighted by summer. {merchant.he|cap} sends you no thanks, naturally."
    },
    right: {
      label: "Put the name on the list.",
      meters: { purse: "+l", repute: "-m" },
      result: "{merchant.first} is knighted in the spring. The old knights grumble about tradesmen. One of them looks at you."
    }
  }
]);
