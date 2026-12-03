// Old age (DESIGN.md 6.3, 14.21, and 23.6). From 76 (tuning.oldAge), the body joins the
// deck. Each scare adds 1 to health_scares. The third is the last card of the career,
// and both of its choices end Emeritus: retirement, and a school with your name on it.
Game.pack("cityhall").cards([

  {
    id: "health_the_podium",
    title: "The Podium",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.chamber",
    text: "You lose your place in a speech at [[a ribbon cutting|the Memorial Day ceremony|a groundbreaking]] and stand at the podium for a long time, holding the card. Somebody starts the applause to cover it. Everybody joins in.",
    left: {
      label: "Make the next one longer.",
      meters: { chest: "-s", scandal: "+s" },
      add: { health_scares: 1 },
      result: "The next speech is forty minutes long and you do not miss a word. Afterward you sit in the car for a while before you start it."
    },
    right: {
      label: "Cut back your schedule.",
      meters: { approval: "-m", party: "-s", scandal: "-s" },
      add: { health_scares: 1 },
      result: "You stop doing breakfasts. The breakfasts go on without you, and a younger alderman learns to do the eggs."
    }
  },
  {
    id: "health_the_cardiologist",
    title: "The Cardiologist",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "The cardiologist has voted for you [[five|six|seven]] times and would like to keep doing it. “Stairs,” she says, “salt, and the Club's dinners. Pick two to give up.” An elevator costs the city money. Skipping dinners costs Club favor.",
    left: {
      label: "Give up the stairs.",
      meters: { approval: "-s", chest: "-m" },
      add: { health_scares: 1 },
      result: "The city puts an elevator in your building. The papers find out what it cost, to the dollar."
    },
    right: {
      label: "Give up the Club's dinners.",
      meters: { party: "-m", chest: "+s" },
      add: { health_scares: 1 },
      result: "The Club notices the empty chair before the doctor notices the improvement."
    }
  },
  {
    id: "health_the_wrong_name",
    title: "The Wrong Name",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.club",
    text: "At a precinct meeting you call a ward captain by his father's name. The father has been dead [[ten|twelve|fifteen]] years. An aide to whisper names costs money. Laughing it off costs you the captains, who are already counting.",
    left: {
      label: "Hire an aide to whisper names.",
      meters: { chest: "-m", approval: "+s" },
      add: { health_scares: 1 },
      result: "The aide is twenty-six and remembers everyone. The papers find the payroll line before the voters notice the whispering."
    },
    right: {
      label: "Laugh it off with the room.",
      meters: { party: "-m", chest: "+s" },
      add: { health_scares: 1 },
      result: "The room laughs with you. On the way out, two captains ask the Chairman, quietly, who comes after you."
    }
  },
  {
    id: "health_the_last_term",
    title: "The Last Term",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { min: 2 } } },
    weight: 500,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.home",
    text: "This time nobody says scare. The whole family sits you down with an announcement already written, short. Either way [[costs money|costs cash|costs you money]]: the steps are for the ward, the Club for the room upstairs.",
    left: {
      label: "Read it on the courthouse steps.",
      meters: { approval: "+m", chest: "-m" },
      end: "emeritus",
      result: "You read it on the steps in the cold, without your glasses. Half the people listening were born after you took office."
    },
    right: {
      label: "Tell the Club first.",
      meters: { party: "+m", chest: "-m" },
      end: "emeritus",
      result: "You climb the stairs above the bakery one last time. The Chairman pours two glasses and lets you talk as long as you want."
    }
  }
]);
