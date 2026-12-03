// Pressure cards. Each one only appears while a meter is in the danger zone
// (20 or below, 80 or above). One choice pulls back from the edge at a price.
// The other leans in. A card that comes back reads differently the second
// and third time (again_* counters).
Game.pack("court").cards([

  // ---- Favor, high ----
  {
    id: "press_favor_the_bedchamber",
    kind: "pressure",
    title: "The Night Reader",
    tags: ["favor", "queen"],
    when: { meters: { grace: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "queen",
    background: "bg.chamber",
    text: [
      { when: { count: { again_favor_the_bedchamber: { min: 2 } } },
        say: "{queen|cap} wants you in the antechamber every night again, and has had a cot put there with your name on the pillow. Asking for leave once more costs her smile for good. Staying puts you where the knives can find you." },
      { when: { count: { again_favor_the_bedchamber: { min: 1 } } },
        say: "{queen|cap} can't sleep again, and sends for you again, and the gallery sees you go in again. Pleading a fever costs you her warmth for a season. Going costs you the last few lords who weren't yet counting your visits." },
      "{queen|cap} can't sleep, and wants you to read to her at night, [[every night|until she sleeps|from now on]]. The whole court will know by breakfast. Pleading duties costs you her warmth. Going puts you closer to the throne than anyone is safe."
    ],
    left: {
      label: "Plead your duties.",
      add: { again_favor_the_bedchamber: 1 },
      meters: { grace: "-l", allies: "-s" },
      result: "She sends for a bishop's chaplain instead, who reads sermons. She sleeps well, and doesn't thank you for it."
    },
    right: {
      label: "Read to her until dawn.",
      add: { again_favor_the_bedchamber: 1 },
      meters: { grace: "+m", allies: "-s" },
      result: "You read her a whole romance, all the voices. In the gallery at dawn, a lord you barely know bows to you far too low."
    }
  },
  {
    id: "press_favor_the_jewel",
    kind: "pressure",
    title: "The Queen's Jewel",
    tags: ["favor", "queen"],
    when: { meters: { grace: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "queen",
    background: "bg.throne",
    text: [
      { when: { count: { again_favor_the_jewel: { min: 2 } } },
        say: "A third jewel from {queen|cap}, the best yet, given at the long table where the Prince can watch. Sending it back costs you a gift she'll never repeat. Wearing it puts a third stone on a target the whole court can see." },
      { when: { count: { again_favor_the_jewel: { min: 1 } } },
        say: "{queen|cap} gives you another jewel in open court, and Prince Ansel leaves the room before she's finished. Returning it costs you her pleasure and its price. Wearing it tells the heir exactly where he stands, below you." },
      "{queen|cap} gives you [[a ruby|an emerald|a sapphire]] from her own [[collar|sleeve|crown jewels]] in open court, and the court goes quiet. Sending it back costs you her pleasure and a fortune. Wearing it makes you the court's favorite target."
    ],
    left: {
      label: "Return it, with thanks.",
      add: { again_favor_the_jewel: 1 },
      meters: { grace: "-l", purse: "-s" },
      result: "She takes it back with a tight little smile and gives it to a lady in waiting the same evening, where you can see it."
    },
    right: {
      label: "Wear it at supper.",
      add: { again_favor_the_jewel: 1 },
      meters: { grace: "+m", allies: "-s" },
      result: "It catches every candle in the hall. Three people ask to borrow money from you before the fish. One of them is a duke."
    }
  },

  // ---- Favor, low ----
  {
    id: "press_favor_the_cold_shoulder",
    kind: "pressure",
    title: "Looked Through",
    tags: ["favor", "queen"],
    when: { meters: { grace: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "corrow",
    background: "bg.chapel",
    text: [
      { when: { count: { again_favor_the_cold_shoulder: { min: 1 } } },
        say: "{queen|cap} looks through you again, at [[supper|the hunt|chapel]], and this time the court laughs. {corrow} could get you a word once more, for a larger favor. Keeping away lets the court forget you entirely." },
      "{queen|cap} looks straight through you at [[chapel|supper|the hunt]], as if you were a window. {corrow} could get you five minutes in the antechamber, for a favor you'll owe her. Keeping your distance costs you more of the Queen's memory."
    ],
    left: {
      label: "Beg Lady Sabine for a word.",
      add: { again_favor_the_cold_shoulder: 1 },
      meters: { grace: "+l", allies: "-m" },
      cast: { corrow: { bond: -1 } },
      result: "You get four minutes. {queen|cap} is gracious, and asks after your mother. {corrow} makes a note of what it cost her."
    },
    right: {
      label: "Keep a dignified distance.",
      add: { again_favor_the_cold_shoulder: 1 },
      meters: { repute: "+s", grace: "-m" },
      result: "You keep away. People admire your dignity, and stop inviting you to things where dignity is required."
    }
  },
  {
    id: "press_favor_the_gift_returned",
    kind: "pressure",
    title: "Returned Unopened",
    tags: ["favor", "gifts"],
    when: { meters: { grace: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { gift: { pool: "gift" } },
    background: "bg.gallery",
    text: [
      { when: { count: { again_favor_the_gift_returned: { min: 1 } } },
        say: "Your second gift to {queen}, {gift}, comes back unopened like the first, by the same footman. A third, costlier gift costs money you don't have. Sending nothing tells the court you've given up." },
      "Your New Year's gift to {queen|cap}, {gift}, comes back unopened, carried [[through the gallery|past the long table|across the courtyard]] by a footman. A costlier gift costs you a season's money. Sending nothing tells the court you've stopped trying."
    ],
    left: {
      label: "Send a costlier gift.",
      add: { again_favor_the_gift_returned: 1 },
      meters: { grace: "+l", purse: "-m" },
      result: "This one she keeps, and wears once, at a supper you're not invited to. A friend tells you it suited her."
    },
    right: {
      label: "Send nothing at all.",
      add: { again_favor_the_gift_returned: 1 },
      meters: { purse: "+s", grace: "-m" },
      result: "You keep your money. The footman who carried the gift back tells the kitchens, and the kitchens tell everyone."
    }
  },

  // ---- Purse, high ----
  {
    id: "press_purse_the_crown_loan",
    kind: "pressure",
    title: "A Loan to the Crown",
    tags: ["money", "council"],
    when: { meters: { purse: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "vell",
    background: "bg.council",
    text: [
      { when: { count: { again_purse_the_crown_loan: { min: 2 } } },
        say: "{vell} asks for a third loan to the Crown, and this time brings a clerk to write down your answer. Lending costs you a fortune you won't see again. Refusing tells the treasury exactly how much it's being refused, in writing." },
      { when: { count: { again_purse_the_crown_loan: { min: 1 } } },
        say: "{vell} is back for another loan to the Crown, smaller, he says, and longer. You haven't seen the last one again. Lending costs you a fortune. Pleading poverty, with your coach in the yard, costs you his belief." },
      "{vell} asks whether you'd lend the Crown [[ten|fifteen|twenty]] thousand crowns for [[the fleet|the harvest|the border forts]], to be repaid some year. Lending costs you a fortune. Refusing tells the treasury what you're worth."
    ],
    left: {
      label: "Lend the Crown the money.",
      add: { again_purse_the_crown_loan: 1 },
      meters: { purse: "-l", grace: "+s" },
      result: "The money goes into the treasury like a stone into the river. {queen|cap} thanks you in council, by name, which is a kind of receipt."
    },
    right: {
      label: "Plead poverty.",
      add: { again_purse_the_crown_loan: 1 },
      meters: { purse: "+m", grace: "-s" },
      result: "{vell} nods sadly, as if you'd told him of a death. That afternoon a clerk from the treasury asks your steward for your rents."
    }
  },
  {
    id: "press_purse_the_new_house",
    kind: "pressure",
    title: "The New House",
    tags: ["money", "town"],
    when: { meters: { purse: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { estate: { pool: "estate" } },
    background: "bg.estate",
    text: [
      { when: { count: { again_purse_the_new_house: { min: 2 } } },
        say: "Your house at {estate} has a third wing now, and a lake, and a rumor that the Queen's hunting lodge would fit in its stables. Giving it to the Crown costs you the house. Finishing it ends all doubt about how rich you are." },
      { when: { count: { again_purse_the_new_house: { min: 1 } } },
        say: "The builders at {estate} want a second wing, and the Assembly has started asking where the stone came from. Stopping costs money already spent. Building on costs whatever the Assembly asks next." },
      "Your new house at {estate} has [[forty|sixty|fifty-two]] windows, which is more than the Queen's hunting lodge. Somebody counted. Stopping the builders costs you the money already spent. Finishing it tells the court exactly how rich you've become."
    ],
    left: {
      label: "Offer the house to the Queen.",
      add: { again_purse_the_new_house: 1 },
      meters: { purse: "-l", grace: "+s" },
      result: "{queen|cap} accepts, graciously, and lends it back to you for weekends. The windows are hers now. So is the bill for the roof."
    },
    right: {
      label: "Finish the house.",
      add: { again_purse_the_new_house: 1 },
      meters: { purse: "+m", repute: "-s" },
      result: "It's beautiful, and everyone who visits says so, and goes home and writes down what they saw. The Assembly's clerk visits twice."
    }
  },

  // ---- Purse, low ----
  {
    id: "press_purse_fenns_parlor",
    kind: "pressure",
    title: "Master Fenn's Parlor",
    tags: ["money", "fenn"],
    when: { meters: { purse: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "fenn",
    background: "bg.town",
    text: [
      { when: { count: { again_purse_fenns_parlor: { min: 1 } } },
        say: "{fenn} offers you a second loan, at the same smile and a slightly worse rate, and asks after the first one as if it were a relative. Taking it costs you a lien on everything you have. Refusing costs you the season's coat and candles." },
      "{fenn} offers you a loan at [[one in five|one in four|one in six]], with your [[horse|plate|name]] as surety and his usual smile. Taking it costs you a lien on your future. Refusing costs you the coat, candles, and supper a courtier needs."
    ],
    left: {
      label: "Take Fenn's loan.",
      add: { again_purse_fenns_parlor: 1 },
      meters: { purse: "+l", allies: "-m" },
      cast: { fenn: { bond: 1 } },
      result: "The money is in your hand by evening. {fenn} enters your name in a red ledger, carefully, the way he writes everything."
    },
    right: {
      label: "Refuse and keep up appearances.",
      add: { again_purse_fenns_parlor: 1 },
      meters: { repute: "+s", purse: "-m" },
      result: "You wear last year's coat with great confidence. Your landlady has stopped saying good morning. You've started counting candles."
    }
  },
  {
    id: "press_purse_the_bailiff",
    kind: "pressure",
    title: "A Man at the Gate",
    tags: ["money", "town"],
    when: { meters: { purse: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.town",
    text: [
      { when: { count: { again_purse_the_bailiff: { min: 1 } } },
        say: "The bailiff is back at the palace gate, with a second writ and a friend. Pawning the last of the family plate costs you the plate and the story of it. Hiding inside costs you every errand beyond the walls, and your friends' patience." },
      "A bailiff with a writ waits at the palace gate, where the Guard can't touch him and you can't pass. Pawning the family plate costs you the plate and your name in the pawnshop's window. Hiding inside costs you the town."
    ],
    left: {
      label: "Pawn the family plate.",
      add: { again_purse_the_bailiff: 1 },
      meters: { purse: "+l", repute: "-m" },
      result: "The bailiff goes away paid. Your grandmother's salt cellar sits in a goldsmith's window on the bridge, with your crest facing out."
    },
    right: {
      label: "Stay inside the palace.",
      add: { again_purse_the_bailiff: 1 },
      meters: { grace: "+s", purse: "-m" },
      result: "You don't leave the palace for a month. You're very attentive at court. The bailiff waits, and eats his lunch on the step."
    }
  },

  // ---- Allies, high ----
  {
    id: "press_allies_the_supper_club",
    kind: "pressure",
    title: "The Supper Club",
    tags: ["allies", "succession"],
    when: { meters: { allies: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.night",
    text: [
      { when: { count: { again_allies_the_supper_club: { min: 2 } } },
        say: "Your friends' suppers have a toast now, and the toast is to the Prince, and the Prince isn't king. Breaking it up a third time costs you the friends for good. Hosting it puts your house on a list Captain Varga keeps." },
      { when: { count: { again_allies_the_supper_club: { min: 1 } } },
        say: "Your friends are meeting for supper again, more of them this time, and they've started talking about what happens when the Queen dies. Breaking it up costs you half of them. Hosting it costs you your innocence, if anyone asks." },
      "Your friends meet [[every Friday|twice a week|after the hunt]] at supper, and lately they talk about the succession, quietly, with the servants sent out. Breaking it up costs you friends. Hosting it puts your name beside theirs."
    ],
    left: {
      label: "Stop inviting them.",
      add: { again_allies_the_supper_club: 1 },
      meters: { allies: "-l", grace: "+s" },
      result: "The suppers stop, or move to someone else's house. Nobody tells you which. A few friends stop bowing in the gallery."
    },
    right: {
      label: "Host the next supper.",
      add: { again_allies_the_supper_club: 1 },
      meters: { allies: "+m", grace: "-s" },
      result: "A fine supper, and a long toast. Somebody's footman takes the leftovers home, and the names, to a buyer on Water Lane."
    }
  },
  {
    id: "press_allies_the_petitioners",
    kind: "pressure",
    title: "The Corridor",
    tags: ["allies", "household"],
    when: { meters: { allies: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "varga",
    background: "bg.gallery",
    text: [
      { when: { count: { again_allies_the_petitioners: { min: 2 } } },
        say: "Your corridor is full again, and {varga} has started posting a guardsman at the end of it, to count. Sending them away costs you a third of your clients for good. Receiving them all tells her how many people would follow you." },
      { when: { count: { again_allies_the_petitioners: { min: 1 } } },
        say: "Your petitioners are back, more of them, sitting on the stairs now. {varga} asks, politely, whether you're holding court. Sending them away costs you followers. Receiving them costs you her good opinion." },
      "[[Forty|Sixty|Thirty]] petitioners wait in the corridor outside your rooms every morning, more than wait for the Prince. {varga} has noticed. Sending them away costs you followers. Receiving them all tells the Guard what you've become."
    ],
    left: {
      label: "Send them home.",
      add: { again_allies_the_petitioners: 1 },
      meters: { allies: "-l", purse: "+s" },
      result: "The corridor empties. So does the line of small gifts that came with it. {varga} nods to you in the courtyard, once."
    },
    right: {
      label: "Receive every one of them.",
      add: { again_allies_the_petitioners: 1 },
      meters: { allies: "+m", grace: "-s" },
      result: "You hear every petition before noon and grant most of them. They'd follow you anywhere now. {varga} writes down where they'd follow you."
    }
  },

  // ---- Allies, low ----
  {
    id: "press_allies_the_insult",
    kind: "pressure",
    title: "The Insult",
    tags: ["allies", "honor"],
    when: { meters: { allies: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "rival",
    slots: { rival: { person: "lord" } },
    background: "bg.gallery",
    text: [
      { when: { count: { again_allies_the_insult: { min: 1 } } },
        say: "{rival} insults you at table again, louder, because the last one worked. A fencing master and his friends cost a season's money. Answering in kind means a challenge, and you still have no second." },
      "{rival} says something about your [[mother|tailor|family]] at the long table, loudly enough to need an answer. A fencing master and his friends cost money. Answering in kind means a challenge, and you have no second."
    ],
    left: {
      label: "Hire a fencing master.",
      add: { again_allies_the_insult: 1 },
      meters: { allies: "+l", purse: "-m" },
      result: "He has many friends, and they come with him. By spring you have six people who would hold your coat. {rival.first} insults someone else."
    },
    right: {
      label: "Answer him in kind.",
      add: { again_allies_the_insult: 1 },
      meters: { repute: "+s", allies: "-m" },
      result: "Your answer is very good. People repeat it for a week. Nobody repeats it to {rival.first}'s face, or stands near you while you say it."
    }
  },
  {
    id: "press_allies_the_empty_table",
    kind: "pressure",
    title: "Supper for Twelve",
    tags: ["allies", "household"],
    when: { meters: { allies: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { dish: { pool: "dish" } },
    background: "bg.chamber",
    text: [
      { when: { count: { again_allies_the_empty_table: { min: 1 } } },
        say: "You give another supper, and set {dish} for twelve again, and nobody comes again. Inviting your enemies next time costs you money and pride. Eating alone again costs you the last people who might have come." },
      "You set {dish} for twelve, and [[two|three|nobody]] came, and the candles burn down on empty chairs. Inviting your enemies next time costs money and pride. Eating alone costs you the few who might still have come."
    ],
    left: {
      label: "Invite your enemies next time.",
      add: { again_allies_the_empty_table: 1 },
      meters: { allies: "+l", purse: "-m" },
      result: "They all come, out of curiosity, and eat everything. One of them stays late to talk. It's a start, and an expensive one."
    },
    right: {
      label: "Eat the supper alone.",
      add: { again_allies_the_empty_table: 1 },
      meters: { purse: "+s", allies: "-m" },
      result: "You eat well, and alone, and send the rest to the pages. The pages tell everyone how much there was."
    }
  },

  // ---- Name, high ----
  {
    id: "press_repute_the_crowd",
    kind: "pressure",
    title: "The Cheering",
    tags: ["name", "town"],
    when: { meters: { repute: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: [
      { when: { count: { again_repute_the_crowd: { min: 2 } } },
        say: "The crowd at {town} cheered you a third time, and this time someone shouted that you should be king. Riding closed from now on costs you the city for good. Waving back makes you the shout the Crown remembers." },
      { when: { count: { again_repute_the_crowd: { min: 1 } } },
        say: "The crowds cheered you again in {town}, louder than they cheered the Queen's carriage just ahead. Riding in a closed carriage costs you the city's love. Waving costs you whatever the Queen felt hearing it." },
      "The market at {town} cheered you [[louder than the Queen|for a full minute|all the way to the bridge]] when you rode through. Riding in a closed carriage costs you the city's love. Waving back tells the palace the city has a favorite."
    ],
    left: {
      label: "Ride in a closed carriage.",
      add: { again_repute_the_crowd: 1 },
      meters: { repute: "-l", allies: "-s" },
      result: "The city decides you've grown proud, and finds a new favorite by the end of the month. He's a horse that won a race."
    },
    right: {
      label: "Wave to the crowd.",
      add: { again_repute_the_crowd: 1 },
      meters: { repute: "+m", grace: "-s" },
      result: "They throw flowers. A child gives you an apple. That evening {queen|cap} asks, lightly, how the city was."
    }
  },
  {
    id: "press_repute_the_ballad",
    kind: "pressure",
    title: "The Good Ballad",
    tags: ["name", "town"],
    when: { meters: { repute: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.town",
    text: [
      { when: { count: { again_repute_the_ballad: { min: 2 } } },
        say: "There's a third ballad about you, and in this one you save the kingdom and the Queen is barely mentioned. Paying the printers to stop costs a fortune. Buying the singers a drink tells the palace who you think the hero is." },
      { when: { count: { again_repute_the_ballad: { min: 1 } } },
        say: "The ballad has new verses, about your kindness, and the crowds at the palace gate sing it when you pass. Paying the printer to stop costs you money and goodwill. Thanking the singers costs you the Queen's good humor." },
      "A ballad about your [[kindness|courage|honesty]] is sung in every tavern in the city, and it's a good one. Paying the printer to stop costs you money and the singers. Buying them a drink tells the palace you enjoy it."
    ],
    left: {
      label: "Pay the printer to stop.",
      add: { again_repute_the_ballad: 1 },
      meters: { repute: "-l", purse: "-s" },
      result: "The printer takes your money and prints something else, about a pig. The city likes the pig ballad nearly as much."
    },
    right: {
      label: "Buy the singers a drink.",
      add: { again_repute_the_ballad: 1 },
      meters: { repute: "+m", grace: "-s" },
      result: "They sing it twice more, in your honor, under the palace windows. The windows are the Queen's. She doesn't open them."
    }
  },

  // ---- Name, low ----
  {
    id: "press_repute_the_broadside",
    kind: "pressure",
    title: "The Broadside",
    tags: ["name", "town"],
    when: { meters: { repute: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.town",
    text: [
      { when: { count: { again_repute_the_broadside: { min: 1 } } },
        say: "A second broadside, with a worse drawing, is pasted on the palace gate where the pages read it out loud. Paying a printer to answer it costs money and dignity. Laughing it off at court costs you whatever the city still thinks." },
      "A broadside with a drawing of you as [[a fat goose|a weasel in a wig|a peacock]] is pasted on every door in town. Paying a printer to answer it costs money and dignity. Laughing it off at court costs you the town's opinion for good."
    ],
    left: {
      label: "Pay a printer to answer it.",
      add: { again_repute_the_broadside: 1 },
      meters: { repute: "+l", purse: "-m" },
      result: "The answer is wittier than the attack, and sells better. The town starts to come round, mostly for the jokes."
    },
    right: {
      label: "Laugh it off at court.",
      add: { again_repute_the_broadside: 1 },
      meters: { grace: "+s", repute: "-m" },
      result: "The court thinks you're a good sport. The town thinks you didn't deny it. A copy goes up in the Debtors' Tower."
    }
  },
  {
    id: "press_repute_the_snub",
    kind: "pressure",
    title: "The Empty Room",
    tags: ["name", "household"],
    when: { meters: { repute: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: [
      { when: { count: { again_repute_the_snub: { min: 1 } } },
        say: "The ladies leave {room} again when you come in, and this time the gentlemen go with them. Giving alms in public costs money and makes you look desperate. Staying put costs you the last of your name at court." },
      "When you walk into {room}, the ladies [[stand and leave|find somewhere else to be|go quiet and go]], one by one. Giving alms in the square costs money and looks desperate. Staying put costs you the last of your name at court."
    ],
    left: {
      label: "Give alms in the square.",
      add: { again_repute_the_snub: 1 },
      meters: { repute: "+l", purse: "-m" },
      result: "You give away a hundred crowns in an afternoon, in full view. The beggars bless you. One of the ladies sends a note."
    },
    right: {
      label: "Stay in the room.",
      add: { again_repute_the_snub: 1 },
      meters: { allies: "+s", repute: "-m" },
      result: "You stay, and read, alone. One old lord who didn't hear the news sits down beside you and talks about hounds for an hour."
    }
  }
]);
