// Short cards that allow twists (DESIGN.md 20.3). Each keeps its own text to 160
// characters so a twist line fits after it, and puts the careful choice on the
// left and the bold choice on the right.
Game.pack("court").cards([

  // ---- money ----
  {
    id: "short_the_office_for_sale",
    title: "An Office for Sale",
    tags: ["money", "council"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, office: { pool: "office" } },
    background: "bg.council",
    text: "{lord} will pay well for {office}, yours to give. Selling it costs your name. Giving it free costs the money.",
    left: {
      label: "Give it to the best man.",
      meters: { repute: "+s", purse: "-s" },
      result: "The best man thanks you and does the job well. {lord.first} tells everyone you're a fool, and means a saint."
    },
    right: {
      label: "Sell it to {lord.first}.",
      meters: { purse: "+m", repute: "-s" },
      result: "{lord.first} pays in gold and does the job badly. People ask who sold it to him, and somebody always knows."
    }
  },
  {
    id: "short_the_gift_horse",
    title: "The Gift Horse",
    tags: ["money", "morrow"],
    twists: true,
    weight: 8,
    speaker: "ambassador",
    background: "bg.stables",
    text: "{ambassador|cap} sends you a [[gray mare|bay gelding|black stallion]] from Morrow's stud. Keeping it is worth a fortune and a debt. Sending it back costs his friendship.",
    left: {
      label: "Send the horse back.",
      meters: { grace: "+s", allies: "-s" },
      result: "The horse goes back with a letter of thanks. {ambassador|cap} writes that Morrow horses are hard to refuse, but you managed."
    },
    right: {
      label: "Keep the horse.",
      meters: { purse: "+m", grace: "-s" },
      result: "It's the finest horse in Ardell. {varga} asks, very politely, where you got it, and writes down the answer."
    }
  },
  {
    id: "short_the_wager",
    title: "The Wager",
    tags: ["money", "allies"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.gallery",
    text: "{lord} bets {sum} the Queen wears [[green|pearls|the old crown]] to chapel. She won't. Taking it makes an enemy. Declining costs money.",
    left: {
      label: "Decline the bet.",
      meters: { allies: "+m", purse: "-m" },
      result: "{lord.first} loses the bet to somebody else, loudly. He thanks you for not taking his money, and owes you one."
    },
    right: {
      label: "Take the bet.",
      meters: { purse: "+l", allies: "-m" },
      result: "You win. {lord.first} pays you in front of the gallery and asks how you knew. You say you guessed. He doesn't believe you."
    }
  },
  {
    id: "short_the_patent",
    title: "The Patent",
    tags: ["money", "kingdom"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { merchant: { person: "merchant" } },
    background: "bg.town",
    text: "{merchant} wants a royal patent for [[salt|starch|playing cards]] and will share the profit. Signing it costs the town. Refusing costs your share.",
    left: {
      label: "Refuse the patent.",
      meters: { repute: "+s", purse: "-s" },
      result: "{merchant.first} finds another courtier by spring. The price of {merchant.his} goods doubles, and the town knows who refused."
    },
    right: {
      label: "Get the patent signed.",
      meters: { purse: "+m", repute: "-s" },
      result: "The patent is signed with three others on a busy afternoon. Your share arrives every quarter, with the town's opinion of you."
    }
  },
  {
    id: "short_the_lottery",
    title: "The Crown Lottery",
    tags: ["money", "queen"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    background: "bg.gallery",
    text: "The Crown is selling lottery tickets to pay for the [[navy|new bridge|Queen's wing]], and courtiers are expected to buy. Buying a few costs a little. Buying many is a gamble.",
    left: {
      label: "Buy a few tickets.",
      meters: { grace: "+m", purse: "-m" },
      result: "Your few tickets win nothing, which is what they're for. The Queen thanks the buyers by name, including yours."
    },
    right: {
      label: "Buy a sheaf of them.",
      meters: { purse: "+l", grace: "-m" },
      result: "One of them wins, a good prize. The Queen, who drew it, looks at you as if you'd cheated, which is impossible, probably."
    }
  },

  // ---- the Queen ----
  {
    id: "short_her_new_dress",
    title: "Her New Dress",
    tags: ["queen", "favor"],
    twists: true,
    weight: 8,
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} asks what you think of her new gown, which is [[orange|very tight|covered in bows]]. Praising it is safe and false. The truth costs her mood, and earns her trust.",
    left: {
      label: "Praise the gown.",
      meters: { grace: "+s", repute: "-s" },
      result: "She smiles, and wears it to three suppers running. Everyone else praises it too. Nobody means it, and she knows."
    },
    right: {
      label: "Tell her the truth.",
      meters: { repute: "+m", grace: "-s" },
      result: "Her face goes still. She changes before supper, and for a month asks your opinion on everything, which is exhausting."
    }
  },
  {
    id: "short_the_petition",
    title: "A Petition",
    tags: ["queen", "kingdom"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { widow: { person: "servant" } },
    background: "bg.throne",
    text: "{widow} walked from the country to petition the Queen about [[a stolen field|a hanged son|lost wages]]. Carrying it in costs her mood. Refusing costs your name.",
    left: {
      label: "Turn {widow.first} away.",
      meters: { grace: "+s", repute: "-s" },
      result: "{widow.first} sits on the palace steps for three days. The gallery steps around {widow.him}, and around you."
    },
    right: {
      label: "Carry the petition in.",
      meters: { repute: "+m", grace: "-s" },
      result: "The Queen reads it with a sigh and signs it with a frown. {widow.first} goes home happy. The Queen remembers who brought it."
    }
  },
  {
    id: "short_the_queens_cards",
    title: "Her Partner at Cards",
    tags: ["queen", "money"],
    twists: true,
    weight: 8,
    speaker: "queen",
    background: "bg.chamber",
    text: "{queen|cap} wants you as her card partner tonight, and she plays [[badly|recklessly|very slowly]]. Covering her mistakes costs you money. Playing to win costs her pride.",
    left: {
      label: "Cover her mistakes.",
      meters: { grace: "+s", purse: "-s" },
      result: "You lose a little, gracefully. She thanks you for a pleasant evening and asks for you again on Thursday."
    },
    right: {
      label: "Play to win.",
      meters: { purse: "+m", grace: "-s" },
      result: "You win the rubber and most of the table's money. She says you play like a merchant. It isn't a compliment, quite."
    }
  },
  {
    id: "short_the_sermon_seat",
    title: "Asleep in Chapel",
    tags: ["chapel", "queen"],
    twists: true,
    weight: 6,
    speaker: "hale",
    background: "bg.chapel",
    text: "You fell asleep during {hale}'s sermon, and snored, [[twice|loudly|in the prayers]]. Apologizing to him costs your pride. Laughing it off costs his goodwill.",
    left: {
      label: "Apologize to the Bishop.",
      meters: { grace: "+m", repute: "-m" },
      cast: { hale: { bond: 1 } },
      result: "{hale} forgives you graciously, at length, in a second sermon just for you. You stay awake for all of it."
    },
    right: {
      label: "Laugh it off.",
      meters: { repute: "+m", grace: "-m" },
      cast: { hale: { bond: -1 } },
      result: "The gallery thinks it's the best thing that's happened in chapel for years. {hale} preaches on sloth for a month."
    }
  },

  // ---- friends ----
  {
    id: "short_the_loan_to_a_friend",
    title: "A Loan to a Friend",
    tags: ["allies", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { friend: { person: "courtier" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.chamber",
    text: "{friend} needs {sum} by Friday or the bailiffs come. Lending it costs money you won't see again. Refusing costs the friend.",
    left: {
      label: "Lend {friend.first} the money.",
      meters: { allies: "+s", purse: "-s" },
      result: "{friend.first} weeps and swears to repay you by spring. Spring comes and goes. {friend.first} is very good company."
    },
    right: {
      label: "Refuse {friend.first}.",
      meters: { purse: "+s", allies: "-m" },
      result: "{friend.first} finds the money elsewhere, at a worse rate, and tells the story of your refusal at every supper."
    }
  },
  {
    id: "short_the_duel_second",
    title: "A Second",
    tags: ["honor", "allies"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { friend: { person: "lord" } },
    background: "bg.garden",
    text: "{friend} is challenged over a [[card game|lady|horse]] and wants you as second at dawn. Going risks the Queen's anger. Refusing costs a friend.",
    left: {
      label: "Refuse to second him.",
      meters: { grace: "+s", allies: "-s" },
      result: "{friend.first} finds another second, and a scratch on the arm. He doesn't speak to you for a season."
    },
    right: {
      label: "Stand second at dawn.",
      meters: { allies: "+m", grace: "-s" },
      result: "Nobody dies. The Queen hears by breakfast, and asks who was holding coats. {friend.first} buys you dinner for a year."
    }
  },
  {
    id: "short_the_introduction",
    title: "An Introduction",
    tags: ["allies", "rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { young: { person: "courtier" } },
    background: "bg.gallery",
    text: "{young}, new at court and clever, wants an introduction to {corrow}. Helping costs you a rival later. Refusing costs an ally now.",
    left: {
      label: "Refuse the introduction.",
      meters: { repute: "+m", allies: "-m" },
      result: "{young.first} finds another way in, by spring, and remembers who didn't help."
    },
    right: {
      label: "Make the introduction.",
      meters: { allies: "+l", repute: "-m" },
      result: "{corrow} likes {young.first} at once. Within a year, {young.first} has the seat beside her you wanted."
    }
  },
  {
    id: "short_the_supper_seat",
    title: "The Seating",
    tags: ["supper", "allies"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.chamber",
    text: "{lord} has taken your seat near the top of the supper table. Sitting lower costs your pride. Asking him to move costs his goodwill.",
    left: {
      label: "Take a lower seat.",
      meters: { allies: "+m", repute: "-m" },
      result: "You sit lower, among people who are grateful to see you. The talk is better down there."
    },
    right: {
      label: "Ask {lord.first} to move.",
      meters: { repute: "+l", allies: "-m" },
      result: "{lord.first} moves, slowly, with a bow that is almost an insult. The top of the table watches all of it."
    }
  },

  // ---- talk ----
  {
    id: "short_the_rumor",
    title: "A Rumor",
    tags: ["name", "rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { rival: { person: "courtier" } },
    background: "bg.gallery",
    text: "{rival} is telling people you [[cheat at cards|dye your hair|owe Fenn a fortune]]. Ignoring it lets it spread. Answering it in public makes {rival.him} an enemy for life.",
    left: {
      label: "Ignore it.",
      meters: { allies: "+m", repute: "-m" },
      result: "It spreads, then bores everyone, then stops. Your friends say they never believed it. Some of them did."
    },
    right: {
      label: "Answer {rival.first} in public.",
      meters: { repute: "+l", allies: "-m" },
      result: "You answer with a better story about {rival.first}. The gallery enjoys it. {rival.first} starts keeping a list."
    }
  },
  {
    id: "short_the_pamphlet",
    title: "The Pamphlet",
    tags: ["name", "kingdom"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    background: "bg.town",
    text: "A pamphlet in the town calls you [[a leech|the Queen's lapdog|a Morrow pensioner]]. Buying up the copies costs money. Answering in print gets you read.",
    left: {
      label: "Buy up the copies.",
      meters: { repute: "+m", purse: "-m" },
      result: "You buy every copy you can find. The printer prints more, gratefully. A few are always for sale somewhere."
    },
    right: {
      label: "Answer it in print.",
      meters: { repute: "+m", grace: "-m" },
      result: "Your answer is sharper than the attack, and sells better. The Queen dislikes courtiers who argue in print."
    }
  },
  {
    id: "short_pells_verse",
    title: "Pell's Verse",
    tags: ["pell", "name"],
    twists: true,
    weight: 8,
    speaker: "pell",
    background: "bg.gallery",
    text: "{pell} has a verse about your [[new coat|old debts|bad Morrow accent]], and offers not to sing it, for a crown. Paying costs a crown. Daring him costs you the verse.",
    left: {
      label: "Pay Pell the crown.",
      meters: { repute: "+m", purse: "-m" },
      result: "He takes the crown and sings a verse about someone else, which is worse, and funnier."
    },
    right: {
      label: "Dare him to sing it.",
      meters: { allies: "+m", repute: "-m" },
      result: "He sings it, beautifully. The gallery laughs, and so do you, which saves you most of it."
    }
  },

  // ---- household ----
  {
    id: "short_the_valet",
    title: "Your Valet",
    tags: ["servants", "household"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { valet: { person: "servant" } },
    background: "bg.chamber",
    text: "{valet}, your valet, sold your old letters to a [[printer|Morrow clerk|rival's maid]]. Dismissing {valet.him} costs a good valet. A whipping costs the servants.",
    left: {
      label: "Dismiss {valet.first} quietly.",
      meters: { allies: "+s", repute: "-s" },
      result: "{valet.first} goes with a reference. The letters go on turning up for a year, one at a time."
    },
    right: {
      label: "Have {valet.first} whipped.",
      meters: { repute: "+s", allies: "-m" },
      result: "The servants' hall goes quiet when you pass now. Your boots are never quite as clean again."
    }
  },
  {
    id: "short_the_horse_fair",
    title: "The Horse Fair",
    tags: ["money", "household"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { dealer: { person: "merchant" } },
    background: "bg.stables",
    text: "{dealer} offers you the Crown's old carriage horses for [[half|a third|a song]], to sell on. Passing costs a profit. Buying is a gamble.",
    left: {
      label: "Pass on the horses.",
      meters: { repute: "+s", purse: "-s" },
      result: "Someone else buys them and sells them on for double. {dealer.first} says you have a good eye, for missing things."
    },
    right: {
      label: "Buy the carriage horses.",
      meters: { purse: "+m", repute: "-s" },
      result: "You sell them on at a profit. One of them turns up pulling a coal cart, with the Crown's brand on its flank."
    }
  },
  {
    id: "short_the_kitchen_bill",
    title: "The Kitchen Bill",
    tags: ["household", "money"],
    twists: true,
    weight: 6,
    when: { rank: { min: "courtier" } },
    speaker: "narrator",
    slots: { cook: { person: "servant" } },
    background: "bg.kitchen",
    text: "{cook} sends up a supper bill that's [[too high|very creative|twice last year's]]. Paying keeps the kitchen sweet. Disputing it saves money.",
    left: {
      label: "Pay the bill.",
      meters: { allies: "+m", purse: "-m" },
      result: "The bill is paid. Your suppers improve, noticeably. {cook.first} sends up a cake, unasked."
    },
    right: {
      label: "Dispute it line by line.",
      meters: { purse: "+l", allies: "-m" },
      result: "You win every line. Your soup arrives cold for a month, which is the kitchen's way of discussing it."
    }
  },

  // ---- Morrow and the river ----
  {
    id: "short_the_morrow_wine",
    title: "Morrow Wine",
    tags: ["morrow", "money"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { merchant: { person: "merchant" } },
    background: "bg.river",
    text: "{merchant} offers you Morrow wine at half price, duty unpaid. Buying it is cheap and illegal. Refusing costs you {merchant.his} goodwill.",
    left: {
      label: "Refuse the wine.",
      meters: { repute: "+s", allies: "-s" },
      result: "{merchant.first} sells it to someone else. You hear it was excellent, from three lords who drank it."
    },
    right: {
      label: "Buy a cask.",
      meters: { allies: "+s", repute: "-s" },
      result: "It's very good wine. {varga} comes to supper, tastes it, and says it reminds her of Morrow."
    }
  },
  {
    id: "short_the_water_stairs",
    title: "The Water Stairs",
    tags: ["morrow", "letters"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    slots: { boatman: { person: "servant" } },
    background: "bg.river",
    text: "{boatman} will row a letter across the river for [[a crown|two crowns|a spoon]], no questions asked. Paying risks the Guard. Refusing costs time.",
    left: {
      label: "Send it the slow way.",
      meters: { grace: "+s", allies: "-s" },
      result: "Your letter goes through the Guard, opened and resealed. It arrives in a month, a little shorter."
    },
    right: {
      label: "Pay the boatman.",
      meters: { allies: "+s", grace: "-s" },
      result: "{boatman.first} takes it across that night. {varga} has a list of {boatman.first}'s customers, and you're on it."
    }
  },

  // ---- medicine ----
  {
    id: "short_the_bleeding",
    title: "The Physician",
    tags: ["medicine", "home"],
    twists: true,
    weight: 6,
    speaker: "narrator",
    background: "bg.chamber",
    text: "You have a [[fever|cough|bad back]], and the court physician wants to bleed you. Being bled costs a fee and a weak week. Refusing costs you his advice.",
    left: {
      label: "Let him bleed you.",
      meters: { grace: "+s", purse: "-s" },
      result: "You lie in bed for a week, pale and interesting. The Queen sends grapes, which is a sign."
    },
    right: {
      label: "Refuse and work through it.",
      meters: { allies: "+s", grace: "-s" },
      result: "You suffer through every meeting for a month. People are kind about it, and sit farther away."
    }
  }
]);
