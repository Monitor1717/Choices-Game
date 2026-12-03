// Old age (DESIGN.md 6.3 and 14.7). From 68, health scares join the deck. Each
// adds 1 to health_scares. The third scare is the last card of the career, and
// both of its choices end in In Your Own Bed, the one good death in the game.
Game.pack("mafia").cards([

  {
    id: "health_the_chest",
    title: "Indigestion",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 160,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.bar",
    text: "At the Anchor Room your left arm goes numb halfway through a story you've told four hundred times. Everybody waits for the end. Finishing it risks your heart. The hospital [[costs money|costs cash|costs you money]], and everyone sees.",
    left: {
      label: "Finish the story.",
      meters: { respect: "+s", loyalty: "-s" },
      add: { health_scares: 1 },
      result: "You finish the story. It's a good one. On the drive home the arm comes back, mostly, and you tell nobody."
    },
    right: {
      label: "Go to Saint Brendan's.",
      meters: { cash: "-m", respect: "-s" },
      add: { health_scares: 1 },
      result: "Two nights at Saint Brendan's. A cardiologist half your age tells you to give up veal, cigars, and stress. You give up the cardiologist."
    }
  },
  {
    id: "health_the_fall",
    title: "The Stairs",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 160,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "You fall on the back stairs carrying the garbage out, and lie there a while doing arithmetic about who would find you. A nurse [[costs money|costs you money|costs cash]], and face. Walking it off risks heat when it shows.",
    left: {
      label: "Walk it off.",
      meters: { respect: "+s", heat: "+s" },
      add: { health_scares: 1 },
      result: "You walk it off, slowly, with a cane you call a walking stick. Detectives start parking a little closer. They can count too."
    },
    right: {
      label: "Get a nurse.",
      meters: { cash: "-m", respect: "-s" },
      add: { health_scares: 1 },
      result: "The nurse's name is Fiorella. She has no fear of you at all. It's the most restful thing that has happened to you in fifty years."
    }
  },
  {
    id: "health_the_name",
    title: "What Was His Name",
    tags: ["crew"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 160,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.booth",
    text: "At a sit-down you forget the name of a man you've known forty years, in front of him. The whole table starts doing arithmetic. Walking out costs their loyalty. Joking about it [[costs face|costs you face|costs some face]].",
    left: {
      label: "Walk out.",
      meters: { respect: "+s", loyalty: "-m" },
      add: { health_scares: 1 },
      result: "You walk out of your own sit-down. People decide it was a power move. You let them, because the alternative is worse."
    },
    right: {
      label: "Make a joke of it.",
      meters: { respect: "-m" },
      add: { health_scares: 1 },
      result: "You make a joke about it. Everybody laughs a little too long. Afterward somebody starts writing names down for you."
    }
  },
  {
    id: "health_the_doctor",
    title: "The Specialist",
    tags: ["home", "money"],
    when: { age: { min: 68 }, count: { health_scares: { max: 1 } } },
    weight: 160,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.office",
    text: "A specialist downtown says a word with a lot of Latin in it. There's a clinic in Switzerland, very discreet, very expensive. Hiding it risks getting worse. Switzerland costs a fortune and three weeks away from the crew.",
    left: {
      label: "Hide it. Tell nobody.",
      meters: { respect: "+s", heat: "+s" },
      add: { health_scares: 1 },
      result: "You fold the diagram into your wallet behind your mother's prayer card and tell nobody. The family notices you have stopped buying green bananas."
    },
    right: {
      label: "Fly to Switzerland.",
      meters: { cash: "-l", loyalty: "-s" },
      add: { health_scares: 1 },
      result: "Three weeks in Switzerland. The food is terrible and the doctors are wonderful. You come home lighter, poorer, and the Latin is still there."
    }
  },

  // ---- The third scare ----
  {
    id: "health_the_last_season",
    title: "The Last Season",
    tags: ["home"],
    when: { age: { min: 68 }, count: { health_scares: { min: 2 } } },
    weight: 500,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "The third time isn't a scare. A doctor comes to the house now, which in Port Calder means a priest is next. The family takes turns sitting by the bed and pretending they aren't counting.",
    left: {
      label: "Send for the family.",
      meters: { loyalty: "+s", cash: "-s" },
      end: "in_your_own_bed",
      result: "They come, all of them, in their good suits. Somebody brings sfogliatelle. You hear a lot of good stories about yourself, most of them true."
    },
    right: {
      label: "Send for a priest.",
      meters: { respect: "+s", cash: "-s" },
      end: "in_your_own_bed",
      result: "The priest is young, and very brave, and very patient. You give him a confession that takes until morning. He keeps his face perfectly still."
    }
  }
]);
