// Core cards for the bottom of the ladder: Page and Courtier.
// Errands, coats on credit, the hunt, the card table, and learning whose door is whose.
Game.pack("court").cards([

  {
    id: "low_the_borrowed_coat",
    title: "The Birthday Coat",
    tags: ["money", "town"],
    when: { rank: { max: "courtier" } },
    speaker: "tailor",
    slots: { tailor: { person: "merchant" }, town: { pool: "town" } },
    background: "bg.town",
    text: "The Queen's birthday is in a week, and your coat is from {town} and looks it. {tailor} will make a new one in [[blue velvet|green silk|black satin]], on credit, which costs you later. The old coat costs you every glance.",
    left: {
      label: "Wear the old coat proudly.",
      meters: { purse: "+m", grace: "-m" },
      result: "You wear it with your chin up. A countess asks if you came straight from the country. You say yes, and she laughs, and moves away."
    },
    right: {
      label: "Order the coat on credit.",
      meters: { grace: "+m", repute: "+s" },
      schedule: [{ card: "csq_the_tailors_bill", in: [3, 6], chance: 0.6, carry: ["tailor"], note: "{tailor.first} made your coat on credit." }],
      result: "It fits like a rumor. {queen|cap} looks at you twice at the birthday supper, once at the coat. {tailor.first} writes the bill that evening."
    }
  },
  {
    id: "low_the_love_letter",
    title: "The Love Letter",
    tags: ["letters", "rivals"],
    when: { rank: { max: "courtier" } },
    speaker: "lord",
    slots: { lord: { person: "lord" }, lady: { person: "lady" } },
    background: "bg.gallery",
    text: "{lord} pays you to carry a letter to {lady}, whose husband is [[on the council|in the Guard|away in Morrow]]. Carrying it pays and makes you part of it. Refusing costs the money, and {lord.first} doesn't forget.",
    left: {
      label: "Carry the letter.",
      meters: { purse: "+m", repute: "-s" },
      add: { style_greedy: 1 },
      result: "{lady.first} reads it at the window and writes an answer on the back. You carry letters both ways all winter, and get paid both ways."
    },
    right: {
      label: "Hand back the letter.",
      meters: { repute: "+s", allies: "-s" },
      result: "{lord.first} finds a less particular page. That page is very well paid until spring, when the husband comes home early."
    }
  },
  {
    id: "low_the_royal_hunt",
    title: "The Royal Hunt",
    tags: ["ansel", "hunt"],
    when: { rank: { max: "courtier" } },
    speaker: "ansel",
    slots: { estate: { pool: "estate" } },
    background: "bg.stables",
    text: "Riding at the hunt at {estate}, your borrowed horse is faster than {ansel}'s, and the stag is [[just ahead|in the open|turning]]. Passing him wins you the kill and the court's applause. Reining in keeps the heir happy, and you invisible.",
    left: {
      label: "Ride past the Prince.",
      meters: { repute: "+m", grace: "-s" },
      cast: { ansel: { bond: -1 } },
      result: "You make the kill, and the horns blow for you. {ansel} rides home without speaking. His friends say your horse was too good for you."
    },
    right: {
      label: "Rein in and let him take it.",
      meters: { grace: "+s", repute: "-s" },
      result: "{ansel} makes the kill, badly, on the third try. He's in a wonderful mood all evening, and says you ride well, for a nobody."
    }
  },
  {
    id: "low_the_dance",
    title: "The Galliard",
    tags: ["rivals", "favor"],
    when: { rank: { max: "courtier" } },
    speaker: "lady",
    slots: { lady: { person: "lady" }, rival: { person: "lord" } },
    background: "bg.gallery",
    text: "{lady}, a lady of the Queen's, asks you to dance, just as {rival} crosses the floor to ask her. Dancing puts you before the Queen and against {rival.first}. Declining costs {lady.first}'s pride.",
    left: {
      label: "Take her hand and dance.",
      meters: { grace: "+m", allies: "-s" },
      result: "You dance well enough. {queen|cap} claps. {rival.first} dances with a lady of seventy, and watches you over her head the whole time."
    },
    right: {
      label: "Bow and step aside.",
      meters: { allies: "+m", grace: "-s" },
      result: "{rival.first} takes her hand and remembers your courtesy. {lady.first} remembers it too, differently, and tells the Queen's other ladies."
    }
  },
  {
    id: "low_the_second",
    title: "Will You Be My Second",
    tags: ["honor", "allies"],
    when: { rank: { max: "courtier" } },
    speaker: "friend",
    slots: { friend: { person: "lord" }, room: { pool: "room" } },
    background: "bg.night",
    text: "{friend} has been challenged over a word said in {room}, and asks you to be his second at dawn. Yes puts your name on a duel the Queen forbade. No costs you a friend who'll remember.",
    left: {
      label: "Stand as his second.",
      meters: { allies: "+m", grace: "-s" },
      cast: { varga: { bond: -1 } },
      result: "It's over in a minute: a cut arm and an apology. {varga} hears of it by noon and asks your name, which she already knows."
    },
    right: {
      label: "Say you can't be there.",
      meters: { grace: "+m", allies: "-m" },
      result: "{friend.first} finds another second, and wins, and tells the story at supper for a year. Your part in it is that you weren't there."
    }
  },
  {
    id: "low_the_spaniel",
    title: "The Queen's Spaniel",
    tags: ["queen", "letters"],
    when: { rank: { max: "courtier" } },
    speaker: "narrator",
    slots: { lord: { person: "lord" }, secret: { pool: "secret" } },
    background: "bg.throne",
    text: "The Queen's spaniel ate a letter about {secret} that {lord} dropped [[by the throne|under the table|in the antechamber]]. Telling {lord.first} wins a friend and shames the Queen's dog. Silence costs nothing, until he asks.",
    left: {
      label: "Tell him what the dog ate.",
      meters: { allies: "+m", grace: "-s" },
      result: "{lord.first} laughs until he cries, then tells everyone, including the Queen, who doesn't. The dog is forgiven. You're remembered."
    },
    right: {
      label: "Say nothing about the dog.",
      meters: { grace: "+m", allies: "-s" },
      result: "{lord.first} turns the palace upside down for a week and has a footman dismissed. The spaniel is sick on the Bishop's shoes, unrelated."
    }
  },
  {
    id: "low_the_chapel_pew",
    title: "The Front Pew",
    tags: ["chapel", "rivals"],
    when: { rank: { max: "courtier" } },
    speaker: "hale",
    slots: { lady: { person: "lady" } },
    background: "bg.chapel",
    text: "By mistake you're seated in chapel ahead of {lady}, a dowager baroness, who stands in the aisle looking at you. Giving up the pew costs you face. Keeping it makes an enemy of a family with [[seven|five|nine]] sons.",
    left: {
      label: "Give her the pew.",
      meters: { repute: "+s", grace: "-s" },
      result: "{lady.first} sits without thanking you, which is how dowagers thank people. {hale} mentions your humility in the sermon, by accident."
    },
    right: {
      label: "Keep your seat.",
      meters: { grace: "+s", allies: "-m" },
      add: { style_hardball: 1 },
      result: "You sit through the whole sermon with her breathing behind you. Her sons, all of them, nod to you afterward, very slowly."
    }
  },
  {
    id: "low_the_masque",
    title: "The Masque",
    tags: ["masque", "money"],
    when: { rank: { max: "courtier" } },
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "The midsummer masque in {room} needs [[a tree|the north wind|a talking lion]], and you've been offered the part, in a costume you pay for. Taking it costs money and dignity. Asking for a better part costs more money, and a lord's nephew wanted it.",
    left: {
      label: "Play the part you're given.",
      meters: { purse: "-s", grace: "+s" },
      result: "You stand very still for two hours in a heavy costume. {queen|cap} says you were the most convincing thing in it, which is a compliment."
    },
    right: {
      label: "Pay for a speaking part.",
      meters: { purse: "-s", repute: "+m", allies: "-s" },
      result: "You have four lines and deliver them beautifully. The lord's nephew, now the tree, delivers none, and glares through the leaves."
    }
  },
  {
    id: "low_the_tennis_match",
    title: "Tennis with the Prince",
    tags: ["ansel", "sport"],
    when: { rank: { max: "courtier" } },
    speaker: "ansel",
    slots: { friend: { person: "courtier" } },
    background: "bg.garden",
    text: "{ansel} plays tennis every morning and has run out of people to beat. You're [[up a set|ahead by two games|level at the last game]] and he's red in the face. Winning costs you a prince's goodwill. Losing costs you {friend}, who bet on you.",
    left: {
      label: "Win the match.",
      meters: { repute: "+m", grace: "-s" },
      cast: { ansel: { bond: -1 } },
      result: "You win, and he throws his racket over the wall. A footman fetches it. He doesn't play with you again, and tells his mother why."
    },
    right: {
      label: "Miss the last ball.",
      meters: { allies: "+s", repute: "-s" },
      result: "He wins, and slaps your back, and invites you to play tomorrow. The ladies in the gallery saw the last ball. They say nothing, kindly."
    }
  },
  {
    id: "low_the_lame_horse",
    title: "The Lame Horse",
    tags: ["money", "stables"],
    when: { rank: { max: "courtier" } },
    speaker: "lord",
    slots: { lord: { person: "lord" }, groom: { person: "servant" } },
    background: "bg.stables",
    text: "The mare {lord} lent you came back lame from {groom}'s stable. Paying her worth costs a year's money. Paying the groom to say she was lame before costs less, and grooms talk.",
    left: {
      label: "Pay for the mare.",
      meters: { purse: "-l", allies: "+l" },
      result: "You pay her worth, which is more than you're worth. {lord.first} is so touched that he lends you his second-best horse. You walk."
    },
    right: {
      label: "Pay the groom to lie.",
      meters: { purse: "-m", repute: "-l" },
      add: { style_greedy: 1 },
      result: "{groom.first} takes the money and tells the story, badly. The other grooms know the truth by evening. Grooms talk to footmen."
    }
  },
  {
    id: "low_the_wager",
    title: "The Wager Book",
    tags: ["money", "rivals"],
    when: { rank: { max: "courtier" } },
    speaker: "narrator",
    slots: { lady: { person: "lady" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.chamber",
    text: "The wager book has {sum} on whether the Ambassador dances with {lady} tonight, and you know she's promised him. Betting wins the pot and looks like you knew. Warning her costs you the money.",
    left: {
      label: "Put your money down.",
      meters: { purse: "+m", repute: "-s" },
      add: { style_greedy: 1 },
      result: "She dances with him twice. You collect. The losers want to know how you knew, and decide, between them, that you're in Morrow's pay."
    },
    right: {
      label: "Warn her about the book.",
      meters: { allies: "+m", repute: "-s" },
      result: "She dances with the Ambassador anyway, just once, and looks at the card room while she does it. Nobody wins. The Ambassador is put out."
    }
  },
  {
    id: "low_the_candle_ends",
    title: "Candle Ends",
    tags: ["servants", "money"],
    when: { rank: { max: "courtier" } },
    speaker: "maid",
    slots: { maid: { person: "servant" } },
    background: "bg.kitchen",
    text: "{maid} sells the palace candle ends in town, [[by the sackful|every Friday|to a chandler]], and offers you a share to look the other way. Taking it is easy money and makes you a thief. Stopping it costs you every servant in the east wing.",
    left: {
      label: "Take your share.",
      meters: { purse: "+m", repute: "-s" },
      add: { style_greedy: 1 },
      result: "A small purse appears under your pillow every week. Your rooms are the best lit in the palace. Nobody asks why, yet."
    },
    right: {
      label: "Report the candle ends.",
      meters: { grace: "+s", allies: "-m" },
      result: "{maid.first} is dismissed. Your fire is laid badly every morning after, and your boots are blacked on the inside."
    }
  },
  {
    id: "low_the_birthday_poem",
    title: "A Poem for the Queen",
    tags: ["queen", "letters"],
    when: { rank: { max: "courtier" } },
    speaker: "narrator",
    slots: { gift: { pool: "gift" } },
    background: "bg.throne",
    text: "Every courtier gives {queen} a poem on her birthday, with {gift} or something like it. Flattery pleases her and costs you the court's respect. Wit wins the court, and risks her temper if she's in no mood to [[laugh|share it|be teased]].",
    left: {
      label: "Write pure flattery.",
      meters: { grace: "+l", repute: "-m" },
      result: "You compare her to the moon, the sun, and a lighthouse. She reads it twice. A wit at the card table reads it aloud, once."
    },
    right: {
      label: "Write something witty.",
      meters: { repute: "+l", grace: "-m" },
      result: "The court repeats your best line for a week. {queen|cap} repeats it too, with an expression that could be amusement."
    }
  },
  {
    id: "low_the_old_tutor",
    title: "The Old Tutor",
    tags: ["ansel", "money"],
    when: { rank: { max: "courtier" } },
    speaker: "tutor",
    slots: { tutor: { person: "cleric" } },
    background: "bg.gallery",
    text: "{tutor}, who taught {ansel} his letters, has been turned out without a pension, and asks you to carry a petition to {vell}. Carrying it costs Vell's patience. Refusing costs you the tutor's stories.",
    left: {
      label: "Carry the petition.",
      meters: { allies: "+s", grace: "-s" },
      cast: { vell: { bond: -1 } },
      result: "{vell} grants a small pension, sighing. {tutor.first} tells you, in gratitude, what {ansel} was like at ten. It explains a great deal."
    },
    right: {
      label: "Say it isn't your place.",
      meters: { grace: "+m", allies: "-s" },
      result: "{tutor.first} goes home to the country. You hear later that {tutor.he} writes letters to the Prince, which the Prince reads."
    }
  },
  {
    id: "low_the_card_cheat",
    title: "The Marked Deck",
    tags: ["rivals", "morrow"],
    when: { rank: { max: "courtier" } },
    speaker: "narrator",
    slots: { cheat: { person: "lord" }, sec: { person: "morrow" } },
    background: "bg.chamber",
    text: "{cheat} is cheating {sec}, the Ambassador's secretary, at cards, and has already taken [[three hundred|five hundred|a thousand]] crowns. Calling it out makes a lord your enemy. Saying nothing lets Morrow think all Ardell cheats.",
    left: {
      label: "Call out the marked deck.",
      meters: { repute: "+m", allies: "-m" },
      result: "{cheat.first} goes white, then red, and pays back every crown. {sec.first} shakes your hand. {cheat.first} doesn't shake anything."
    },
    right: {
      label: "Watch and say nothing.",
      meters: { allies: "+s", repute: "-s" },
      result: "{cheat.first} wins all evening and buys the table wine. {sec.first} writes a long letter home about the gentlemen of Ardell."
    }
  },
  {
    id: "low_the_footmans_coins",
    title: "The Footman's Coins",
    tags: ["morrow", "letters"],
    when: { rank: { max: "courtier" } },
    speaker: "footman",
    slots: { footman: { person: "morrow" }, sum: { pool: "sum", tags: ["small"] } },
    background: "bg.river",
    text: "{footman}, a footman of the Ambassador's, offers you {sum} a month just to say who you carry letters to, not what's in them. Taking it makes you Morrow's. Reporting it costs the money and his goodwill.",
    left: {
      label: "Take the coins.",
      meters: { purse: "+m", grace: "-s" },
      cast: { ambassador: { bond: 1, remember: "took_his_gift" } },
      result: "You tell {footman.first} names, only names, every month. The Ambassador starts to smile at you in the gallery, as if you were a nephew."
    },
    right: {
      label: "Report it to Captain Varga.",
      meters: { grace: "+s", purse: "-s" },
      result: "{varga} thanks you and does nothing you can see. {footman.first} is sent home to Morrow within the month, with a cold."
    }
  },
  {
    id: "low_the_sedan_chair",
    title: "The Last Chair",
    tags: ["chapel", "town"],
    when: { rank: { max: "courtier" } },
    speaker: "hale",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: "It's pouring in {town}, and the last sedan chair is yours. {hale} stands in the rain in his good robes, looking at it. Giving it to him costs you the walk home and your coat. Keeping it costs a bishop's blessing.",
    left: {
      label: "Climb in and close the door.",
      meters: { purse: "+l", allies: "-l" },
      result: "You ride home dry. {hale} preaches on Sunday about charity in bad weather, and looks at your pew the whole time."
    },
    right: {
      label: "Give the Bishop your chair.",
      meters: { repute: "+m", purse: "-l" },
      cast: { hale: { bond: 1, remember: "found_his_vote" } },
      result: "You walk home through the river that was the street. {hale} blesses you from the window of your chair as it passes."
    }
  },
  {
    id: "low_the_portrait",
    title: "In the Background",
    tags: ["queen", "money"],
    when: { rank: { max: "courtier" } },
    speaker: "painter",
    slots: { painter: { person: "merchant" } },
    background: "bg.throne",
    text: "{painter}, painting the Queen's state portrait, will put you in the background, [[holding a dog|behind a pillar|holding her gloves]], for a fee. Paying costs a season's money. Refusing means some other courtier hangs in the throne room forever.",
    left: {
      label: "Pay to be painted.",
      meters: { purse: "-s", repute: "+s" },
      result: "You're painted, small and noble, beside a column. Visitors to the throne room ask who you are. The guides say you're the dog's keeper."
    },
    right: {
      label: "Keep your money.",
      meters: { purse: "+s", grace: "-s" },
      result: "{painter.first} paints a lord's nephew there instead. {queen|cap} looks at the finished picture and asks where you were."
    }
  },
  {
    id: "low_the_running_footman",
    title: "The Race",
    tags: ["money", "household"],
    when: { rank: { max: "courtier" } },
    speaker: "runner",
    slots: { runner: { person: "servant" }, estate: { pool: "estate" } },
    background: "bg.garden",
    text: "The lords are racing their footmen from the palace to {estate}, and {runner}, the fastest, has no lord to run for. Backing {runner.first} costs a stake and a lord's annoyance. Keeping out costs the winnings.",
    left: {
      label: "Back {runner.first}.",
      meters: { purse: "+m", allies: "-s" },
      cast: { pell: { bond: 1 } },
      result: "{runner.first} wins by a field and collapses at the gate. You split the winnings. {pell} composes a song about it that you quite like."
    },
    right: {
      label: "Keep out of it.",
      meters: { allies: "+m", repute: "-s" },
      result: "A duke's footman wins, and the duke is pleased you didn't back a rival. {runner.first} runs for the duke next year."
    }
  },
  {
    id: "low_the_whispered_name",
    title: "A Name in the Gallery",
    tags: ["rivals", "name"],
    when: { rank: { max: "courtier" } },
    speaker: "rival",
    slots: { rival: { person: "courtier" }, secret: { pool: "secret" } },
    background: "bg.gallery",
    text: "{rival} tells the gallery you wrote a letter about {secret}, which you didn't. Answering it makes a scene, and scenes are remembered. Letting it pass costs a little of your name each day.",
    left: {
      label: "Answer it in the gallery.",
      meters: { repute: "+l", allies: "-m" },
      result: "You deny it loudly, in front of twenty people, and {rival.first} apologizes, beautifully. Now twenty more people have heard of the letter."
    },
    right: {
      label: "Let it pass, smiling.",
      meters: { allies: "+l", repute: "-l" },
      add: { style_quiet: 1 },
      result: "It passes, slowly, like weather. By spring the gallery has a new scandal and you're only a little worse for the old one."
    }
  }
]);
