// More core cards for the bottom of the court (DESIGN.md 25.6): pages and courtiers,
// errands, galleries, and the first people who notice you.
Game.pack("court").cards([

  {
    id: "low2_the_lost_glove",
    title: "The Lost Glove",
    tags: ["favor", "rivals"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lady: { person: "lady" }, room: { pool: "room" } },
    background: "bg.gallery",
    text: "{lady} dropped a glove in {room}, and you picked it up. Everyone saw. Returning it to {lady.him} costs nothing but a bow, and starts talk. Keeping it as a token costs you the talk being true.",
    left: {
      label: "Return the glove with a bow.",
      meters: { allies: "+s", repute: "-s" },
      result: "{lady.first} thanks you with a smile that lasts a beat too long. The gallery decides you're courting, which you weren't."
    },
    right: {
      label: "Keep it as a token.",
      meters: { repute: "+m", grace: "-m" },
      result: "You wear it at your belt. {lady.first}'s family sends a cousin to ask your intentions, and the Queen asks too."
    }
  },
  {
    id: "low2_the_dancing_master",
    title: "The Dancing Master",
    tags: ["masque", "money"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { master: { person: "merchant" } },
    background: "bg.chamber",
    text: "{master}, the dancing master, says your [[galliard|bow|turn]] is the worst at court and offers lessons at a crown an hour. Paying costs money you don't have. Dancing badly at the masque costs you the room.",
    left: {
      label: "Pay for the lessons.",
      meters: { repute: "+m", purse: "-s" },
      result: "{master.first} is cruel and thorough. By the masque you dance well enough that nobody remembers how you danced before."
    },
    right: {
      label: "Dance badly with spirit.",
      meters: { allies: "+s", repute: "-s" },
      result: "You step on two duchesses and a bishop. The younger courtiers love you for it. The older ones tell the story for years."
    }
  },
  {
    id: "low2_the_message",
    title: "The Wrong Door",
    tags: ["letters", "secrets"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, lady: { person: "lady" } },
    background: "bg.night",
    text: "A love note meant for {lord} went to {lady} by your mistake, and {lady.first} isn't his wife. Owning the mistake costs you {lord.first}. Saying nothing leaves {lady.first} guessing.",
    left: {
      label: "Own the mistake.",
      meters: { repute: "+s", allies: "-m" },
      result: "{lord.first} goes white, then red, then gives you a crown to forget it. You don't forget it. Neither does he."
    },
    right: {
      label: "Say nothing.",
      meters: { allies: "+s", repute: "-s" },
      result: "{lady.first} assumes the note was from you, and is flattered. This becomes a problem by Thursday."
    }
  },
  {
    id: "low2_the_page_fight",
    title: "In the Stable Yard",
    tags: ["honor", "household"],
    when: { rank: { max: "courtier" }, origin: ["page", "second_son", "merchants_daughter", "ward"] },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { boy: { person: "courtier" } },
    background: "bg.stables",
    text: "{boy} called your family [[beggars|nobodies|horse thieves]] in the stable yard, in front of the grooms. Fighting {boy.him} costs you the Household's patience. Walking away costs you the yard.",
    left: {
      label: "Walk away.",
      meters: { grace: "+s", allies: "-m" },
      result: "You walk away with your ears burning. The grooms call you the bishop for a month, which isn't meant kindly."
    },
    right: {
      label: "Fight {boy.first} in the yard.",
      meters: { allies: "+m", grace: "-m" },
      result: "You both end up in the trough. The grooms cheer. Lord Vell hears about it and docks your allowance a month."
    }
  },
  {
    id: "low2_the_poem",
    title: "A Poem for Lady Sabine",
    tags: ["corrow", "letters"],
    when: { rank: { max: "courtier" }, cast: { corrow: { status: "active" } } },
    weight: 8,
    cooldown: 40,
    speaker: "corrow",
    background: "bg.gallery",
    text: "{corrow} asks you to write a poem for her [[birthday|niece's wedding|dead husband]], to be read aloud at supper. Writing a good one costs you a week of nights. A quick one costs her opinion of you.",
    left: {
      label: "Write a quick one.",
      meters: { allies: "+s", grace: "-s" },
      cast: { corrow: { bond: -1 } },
      result: "It rhymes, mostly. {corrow} reads it aloud in a flat voice and thanks you in a flatter one."
    },
    right: {
      label: "Write a good one.",
      meters: { repute: "+s", allies: "-s" },
      cast: { corrow: { bond: 1 } },
      result: "It's good. People ask for copies. You miss three suppers writing it, and three friends notice."
    }
  },
  {
    id: "low2_the_hunt_kill",
    title: "The Kill",
    tags: ["ansel", "honor"],
    when: { rank: { max: "courtier" }, cast: { ansel: { status: "active" } } },
    weight: 8,
    cooldown: 40,
    speaker: "ansel",
    background: "bg.garden",
    text: "On the hunt you have a clear shot at the [[stag|boar|wolf]], and {ansel} is behind you, aiming at it too. Taking the shot wins you the kill and costs the Prince his. Lowering your bow costs you the glory.",
    left: {
      label: "Lower your bow.",
      meters: { grace: "+m", repute: "-s" },
      cast: { ansel: { bond: 1 } },
      result: "{ansel} brings it down and roars. He gives you the tusks, which you didn't want, and his friendship, which you did."
    },
    right: {
      label: "Take the shot.",
      meters: { repute: "+m", grace: "-m" },
      cast: { ansel: { bond: -1 } },
      result: "Your arrow is first. The huntsmen cheer. {ansel} rides home without speaking, and his friends ride with him."
    }
  },
  {
    id: "low2_the_borrowed_horse",
    title: "The Borrowed Hawk",
    tags: ["money", "allies"],
    when: { rank: { max: "courtier" }, origin: ["page", "second_son", "merchants_daughter", "ward"] },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.garden",
    text: "You flew {lord}'s best hawk at the Queen's hunt, and it went after a heron and never came back. Paying for it costs you a quarter's allowance. Blaming the falconer costs him his place, and you the mews.",
    left: {
      label: "Pay for the hawk.",
      meters: { allies: "+m", purse: "-m" },
      result: "{lord.first} takes your money and says you're an honest sort. You eat bread and cheese until the next quarter."
    },
    right: {
      label: "Blame the falconer.",
      meters: { purse: "+s", allies: "-m" },
      result: "The falconer is turned off. The new one gives you the hawk nobody can manage, every hunt, for a year."
    }
  },
  {
    id: "low2_the_ring",
    title: "The Ring at Cards",
    tags: ["money", "rivals"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { rival: { person: "courtier" } },
    background: "bg.chamber",
    text: "{rival} put up a [[ruby|pearl|sapphire]] ring at cards and lost it to you, and it was {rival.his} mother's. Keeping it costs you {rival.first}'s friendship. Giving it back costs you the ring.",
    left: {
      label: "Give the ring back.",
      meters: { allies: "+m", purse: "-s" },
      result: "{rival.first} takes it with shaking hands and swears you'll never regret it. You regret it when the rent is due."
    },
    right: {
      label: "Keep the ring.",
      meters: { purse: "+m", allies: "-m" },
      result: "You sell it to Fenn. {rival.first} sees it on a merchant's wife at chapel, and looks at you all through the sermon."
    }
  },
  {
    id: "low2_the_corridor",
    title: "The Long Corridor",
    tags: ["secrets", "favor"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" }, lady: { person: "lady" } },
    background: "bg.night",
    text: "At midnight {lord} leaves {lady}'s rooms by the long corridor. They aren't married to each other. Telling Lady Sabine buys favor and two enemies. Silence buys their gratitude, maybe.",
    left: {
      label: "Keep quiet.",
      meters: { allies: "+m", grace: "-s" },
      result: "{lord.first} nods to you at breakfast, once, very carefully. {lady.first} sends you a box of sweetmeats, unsigned."
    },
    right: {
      label: "Tell Lady Sabine.",
      meters: { grace: "+m", allies: "-m" },
      result: "{corrow} thanks you and writes it in a small book. By the end of the week both of them know who told."
    }
  },
  {
    id: "low2_the_copyist",
    title: "Fair Copies",
    tags: ["letters", "money"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{lord} will pay you to make fair copies of his letters at night, a [[penny|two pennies|silver bit]] a page. It's good money and bad for your eyes. Turning it down costs the money. Taking it puts his secrets in your hand.",
    left: {
      label: "Turn down the work.",
      meters: { repute: "+s", purse: "-s" },
      result: "{lord.first} finds another copyist, who sells the letters within the month. You're very glad it wasn't you."
    },
    right: {
      label: "Copy his letters.",
      meters: { purse: "+m", repute: "-s" },
      result: "You copy his letters by candle. You learn he owes everyone, loves nobody, and writes to his mother every week."
    }
  },
  {
    id: "low2_the_kitchen_friend",
    title: "A Friend in the Kitchen",
    tags: ["servants", "household"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { cook: { person: "servant" } },
    background: "bg.kitchen",
    text: "{cook}, an undercook, slips you a meat pie every night and asks you to [[put in a word for a cousin|carry a letter upstairs|find out who's to be dismissed]]. Helping costs you a favor upstairs. Refusing costs you the pies, and the kitchen.",
    left: {
      label: "Refuse {cook.first}.",
      meters: { grace: "+s", allies: "-m" },
      result: "The pies stop. So do the clean cups and the hot water. The kitchen has a long memory and short tempers."
    },
    right: {
      label: "Help {cook.first}.",
      meters: { allies: "+m", grace: "-s" },
      result: "You do it, and it costs you a little upstairs. Downstairs, you're never cold or hungry again, and you hear everything."
    }
  },
  {
    id: "low2_the_old_courtier",
    title: "Advice from an Old Courtier",
    tags: ["allies", "favor"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { old: { person: "lord" } },
    background: "bg.gallery",
    text: "{old}, who served the Queen's father, will teach you how the court works if you read to him at night. His eyes are going. It costs your evenings. Refusing costs you forty years of what he knows.",
    left: {
      label: "Refuse the old man.",
      meters: { allies: "+s", repute: "-s" },
      result: "You spend your evenings at cards with people your age. {old.first} finds another reader, who learns everything."
    },
    right: {
      label: "Read to {old.first}.",
      meters: { grace: "+m", allies: "-s" },
      result: "You read him dull books and he tells you who poisoned whom in the old reign. Half of it is useful. All of it is true."
    }
  },
  {
    id: "low2_the_ballad",
    title: "Your Name in a Ballad",
    tags: ["name", "pell"],
    when: { rank: { max: "courtier" } },
    weight: 8,
    cooldown: 40,
    speaker: "pell",
    background: "bg.town",
    text: "{pell} has put your name in a ballad, as a [[gallant|fool|lover]], and the town is singing it. Paying him to change the verse costs a crown. Leaving it costs you, if the Queen hears the town version.",
    left: {
      label: "Pay Pell to change it.",
      meters: { repute: "+s", purse: "-s" },
      result: "He changes the verse. The new one is about your hat, which is somehow worse, and much more popular."
    },
    right: {
      label: "Leave the ballad alone.",
      meters: { allies: "+s", grace: "-s" },
      result: "The Queen hears it from her maids, and asks you to sing it. You do, badly. She laughs, and then she doesn't."
    }
  },
  {
    id: "low2_the_first_patron",
    title: "A Patron",
    tags: ["allies", "council"],
    when: { rank: { max: "courtier" }, turn: { min: 4 } },
    weight: 8,
    cooldown: 40,
    speaker: "narrator",
    slots: { lord: { person: "lord" } },
    background: "bg.council",
    text: "{lord}, a councillor, offers to be your patron: his name opens doors, and his enemies become yours. Accepting costs you every rival he has. Refusing costs you the doors.",
    left: {
      label: "Refuse his patronage.",
      meters: { repute: "+s", allies: "-m" },
      result: "{lord.first} says you'll regret it, pleasantly. You do, a little, every time a door stays shut."
    },
    right: {
      label: "Accept his patronage.",
      meters: { allies: "+l", grace: "-m" },
      result: "Doors open. So do his feuds. The Queen, who dislikes {lord.first}, starts to notice whose coat you wear."
    }
  },
  {
    id: "low2_the_stolen_kiss",
    title: "In the Maze",
    tags: ["honor", "favor"],
    when: { rank: { max: "courtier" } },
    weight: 8,
    cooldown: 40,
    speaker: "narrator",
    slots: { maid: { person: "courtier" } },
    background: "bg.garden",
    text: "{maid}, one of the Queen's own attendants, kissed you in the hedge maze, and a gardener saw. Asking the gardener to forget costs a crown and a secret. Courting {maid.first} openly costs you the Queen's say in it.",
    left: {
      label: "Pay the gardener.",
      meters: { grace: "+s", purse: "-s" },
      result: "The gardener takes the crown and forgets loudly. {maid.first} avoids your eye for a month, then doesn't."
    },
    right: {
      label: "Court {maid.first} openly.",
      meters: { allies: "+m", grace: "-m" },
      result: "The Queen asks why her attendants are kissing in her hedges. She allows it, coldly. The maze is closed for repairs."
    }
  },
  {
    id: "low2_the_seating_mistake",
    title: "Below the Salt",
    tags: ["supper", "household"],
    when: { rank: { max: "courtier" } },
    weight: 10,
    cooldown: 30,
    speaker: "narrator",
    slots: { steward: { person: "servant" } },
    background: "bg.chamber",
    text: "{steward}, the under steward, has seated you below the salt, with the clerks. Complaining to Lord Vell costs you a favor. Staying put costs you the room's opinion.",
    left: {
      label: "Stay below the salt.",
      meters: { allies: "+s", repute: "-s" },
      result: "The clerks are better company than the lords. One of them tells you what the council will decide tomorrow."
    },
    right: {
      label: "Complain to Lord Vell.",
      meters: { repute: "+s", grace: "-s" },
      cast: { vell: { bond: -1 } },
      result: "{vell} moves you up, with a look. {steward.first} seats you next to a deaf bishop every night for a month."
    }
  }
]);
