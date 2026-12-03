// More core cards for every rank (DESIGN.md 25.6). Most of these are forced moves: the
// thing has already happened, both answers pay the same price, and the choice is what
// you buy with it.
Game.pack("court").cards([

  {
    id: "all2_the_card_table_win",
    title: "Winning at Her Table",
    tags: ["money", "queen"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.chamber",
    text: "You won {sum} from {lord} at the Queen's table, and she dislikes winners. Collecting costs you her smile and fills your purse. Forgiving costs her smile too, and makes {lord.first} a friend.",
    left: {
      label: "Collect the debt.",
      meters: { purse: "+l", grace: "-m" },
      result: "{lord.first} pays in a week, in coin, counted out loud. {queen|cap} deals you out of the next game, pleasantly."
    },
    right: {
      label: "Tear up {lord.first}'s note.",
      meters: { allies: "+l", grace: "-m" },
      result: "{lord.first} kisses your hand and tells the gallery you're a prince. The Queen says nothing, and shuffles."
    }
  },
  {
    id: "all2_the_morrow_hat",
    title: "The Morrow Hat",
    tags: ["morrow", "chapel"],
    weight: 10,
    cooldown: 30,
    speaker: "hale",
    background: "bg.chapel",
    text: "{hale} preached against Morrow fashions on Sunday while you sat in the front pew in a Morrow [[hat|cloak|ruff]]. The Queen saw you both. Burning it in the yard costs the price, and her frown stays. Wearing it again costs you the Bishop.",
    left: {
      label: "Burn it in the yard.",
      meters: { repute: "+s", grace: "-s" },
      cast: { hale: { bond: 1 } },
      result: "It burns with a smell of good wool and Morrow dye. {hale} blesses the ashes. The Queen remembers the pew anyway."
    },
    right: {
      label: "Wear it to supper.",
      meters: { allies: "+s", grace: "-s" },
      cast: { hale: { bond: -1 } },
      result: "The young courtiers order the same one by Friday. {hale} preaches the next Sunday about vanity, and looks at you."
    }
  },
  {
    id: "all2_the_late_arrival",
    title: "After the Queen",
    tags: ["queen", "household"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { room: { pool: "room" }, friend: { person: "courtier" } },
    background: "bg.gallery",
    text: "You arrived in {room} after the Queen, which is never done. {friend} offers to say you were with {friend.him}. Taking the excuse costs you a debt to {friend.first}. Owning it costs your dignity.",
    left: {
      label: "Take {friend.first}'s excuse.",
      meters: { allies: "+m", grace: "-m" },
      result: "{friend.first} tells it well. The Queen believes neither of you, and is pleased you bothered to lie."
    },
    right: {
      label: "Own it and bow low.",
      meters: { repute: "+s", grace: "-m" },
      result: "You bow so low your hat falls off. The gallery laughs. The Queen doesn't, and then she does, a little."
    }
  },
  {
    id: "all2_the_overheard_joke",
    title: "The Joke Overheard",
    tags: ["queen", "name"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lady: { person: "lady" } },
    background: "bg.garden",
    text: "{lady} repeated your joke about the Queen's [[dogs|wigs|nephews]] in the garden, and the Queen heard it. She knows whose it was. Denying it costs you {lady.first}, who'll be blamed. Admitting it costs you a little more of the Queen.",
    left: {
      label: "Admit it was yours.",
      meters: { repute: "+m", grace: "-l" },
      result: "You admit it, and add that it was a good joke. She agrees it was. She also stops sending you cakes."
    },
    right: {
      label: "Let {lady.first} take it.",
      meters: { allies: "-l", grace: "-l" },
      cast: { queen: { remember: "crossed_her" } },
      result: "{lady.first} is sent to the country for a month. The Queen knows anyway, and now thinks less of both of you."
    }
  },
  {
    id: "all2_the_masque_costume",
    title: "The Masque Costume",
    tags: ["masque", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { tailor: { person: "merchant" } },
    background: "bg.town",
    text: "For the Queen's masque, {tailor} offers you [[a swan|the moon|a sea serpent]] in cloth of gold, or a shepherd in good wool. The gold costs a fortune. The wool costs less, and the gallery's laughter.",
    left: {
      label: "Order the cloth of gold.",
      meters: { repute: "+m", purse: "-s" },
      result: "You shine all night. The bill from {tailor.first} comes in three parts, like a very long poem."
    },
    right: {
      label: "Go as a shepherd.",
      meters: { allies: "+s", repute: "-s" },
      result: "You're the only shepherd. The real shepherds of the court, the ones without money, drink with you all night."
    }
  },
  {
    id: "all2_the_doctors_bill",
    title: "The Fever",
    tags: ["home", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { servant: { person: "servant" } },
    background: "bg.chamber",
    text: "{servant}, who has served you for years, has a fever. The court physician charges like a lord. The herb woman in town charges like a herb woman. Either costs you something. The court will hear which one you paid for.",
    left: {
      label: "Send for the court physician.",
      meters: { allies: "+m", purse: "-s" },
      result: "{servant.first} recovers, and tells every servant in the palace who paid. Doors open for you a little faster."
    },
    right: {
      label: "Send for the herb woman.",
      meters: { repute: "+s", purse: "-s" },
      result: "{servant.first} recovers on willow bark and broth. The herb woman tells the town you're sensible, which the town respects."
    }
  },
  {
    id: "all2_the_chapel_pew",
    title: "The Pew Rent",
    tags: ["chapel", "money"],
    weight: 10,
    cooldown: 30,
    speaker: "hale",
    background: "bg.chapel",
    text: "{hale} has raised the pew rents. A front pew, near the Queen, costs [[double|triple|a fortune]]. A back pew costs less, and everyone notices who sits where. Paying for the front costs your purse. The back costs your place.",
    left: {
      label: "Rent the front pew.",
      meters: { grace: "+l", purse: "-m" },
      result: "You sit two rows behind the Queen and see the back of her head every Sunday. She sees you see it."
    },
    right: {
      label: "Rent a back pew.",
      meters: { repute: "+m", purse: "-m" },
      result: "You sit with the merchants and the Morrow clerks. The sermons are the same length from the back."
    }
  },
  {
    id: "all2_the_new_wing",
    title: "The New Wing",
    tags: ["money", "household"],
    weight: 10,
    cooldown: 30,
    when: { rank: { min: "courtier" } },
    speaker: "vell",
    background: "bg.council",
    text: "{vell} is collecting from every courtier for the Queen's new wing, and posting the sums on the gallery door. Giving well costs a season's money. Giving a little costs less, and the door shows it.",
    left: {
      label: "Give well.",
      meters: { grace: "+s", purse: "-s" },
      result: "Your name goes near the top of the list, in larger letters. The wing is never finished. The list stays up for years."
    },
    right: {
      label: "Give a little.",
      meters: { repute: "+s", purse: "-s" },
      result: "Your name goes near the bottom, next to a bishop's nephew. {vell} reads it out at supper, kindly."
    }
  },
  {
    id: "all2_the_party_after",
    title: "The Party After",
    tags: ["allies", "supper"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.chamber",
    text: "Your friends want a supper in {room} to celebrate your [[birthday|good luck|new coat]]. Throwing it at court costs a fortune and the Queen hears every word. Throwing it in town costs less, and the gossip comes back to court anyway.",
    left: {
      label: "Hold it at court.",
      meters: { allies: "+s", purse: "-s" },
      result: "Forty guests, sixty bottles, one broken window. The Queen asks, next morning, who was singing about her."
    },
    right: {
      label: "Hold it in town.",
      meters: { allies: "+s", repute: "-s" },
      result: "The tavern is loud and cheap. By Monday the court has heard a version with a goat in it. There was no goat."
    }
  },
  {
    id: "all2_the_wedding_invitation",
    title: "Two Weddings",
    tags: ["allies", "rivals"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { a: { person: "courtier" }, b: { person: "courtier" } },
    background: "bg.chapel",
    text: "{a} and {b}, who hate each other, marry on the same day, across the city. You're asked to both. Whichever you attend gains you a friend. The one you miss costs you the other.",
    left: {
      label: "Go to {a.first}'s wedding.",
      meters: { allies: "+m", repute: "-m" },
      result: "{a.first} cries and embraces you. {b.first} sends back your gift unopened, by a footman who was told to say why."
    },
    right: {
      label: "Go to {b.first}'s wedding.",
      meters: { allies: "+m", grace: "-m" },
      result: "{b.first}'s family is in favor with the Queen, so she notices where you went, and doesn't approve of {b.first}."
    }
  },
  {
    id: "all2_the_dog",
    title: "The Queen's Dog",
    tags: ["queen", "household"],
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "Your boot came down on the Queen's [[spaniel|little greyhound|lapdog]] in {room}, and it howled. She heard. Carrying it to her yourself costs your dignity in front of the room. Sending a footman costs you more of her. Either way, she heard.",
    left: {
      label: "Carry it to her yourself.",
      meters: { repute: "-m", grace: "-m" },
      result: "The dog bites you on the way. The Queen thanks you with a look that's almost forgiving. The room enjoys it enormously."
    },
    right: {
      label: "Send a footman with it.",
      meters: { allies: "+m", grace: "-l" },
      result: "The footman tells the story in the kitchen, kindly, and the servants like you for it. The Queen doesn't speak to you for a week."
    }
  },
  {
    id: "all2_the_portrait_sitting",
    title: "Your Portrait",
    tags: ["name", "money"],
    weight: 10,
    cooldown: 30,
    when: { rank: { min: "courtier" } },
    speaker: "narrator",
    slots: { painter: { person: "merchant" } },
    background: "bg.chamber",
    text: "{painter}, the court painter, offers to paint you. Every courtier has one. A full length costs a year's money and hangs in the gallery. A small one costs less, and hangs in your rooms, where nobody sees it.",
    left: {
      label: "Sit for a full length.",
      meters: { repute: "+s", purse: "-s" },
      result: "{painter.first} gives you a better chin than you have. It hangs between two dukes, and visitors ask who you are."
    },
    right: {
      label: "Sit for a small one.",
      meters: { allies: "+m", purse: "-s" },
      result: "It's very like you. Your friends say so, kindly, which is how you know it's not flattering."
    }
  }
]);
