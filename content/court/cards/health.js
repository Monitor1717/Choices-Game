// Old age (DESIGN.md 6.3 and 25.6). From 70 (tuning.oldAge), the body joins the deck.
// Each scare adds 1 to health_scares. The third is the last card of the career, and
// both of its choices end A Quiet Estate: a house in the country, a dog, and unopened letters.
Game.pack("court").cards([

  {
    id: "health_the_great_stair",
    title: "The Great Stair",
    tags: ["home"],
    when: { age: { min: 70 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { room: { pool: "room" } },
    background: "bg.gallery",
    text: "You stop halfway up the great stair to {room} with your hand on the rail, and a [[page|young lord|lady in waiting]] stops behind you to wait. Taking a chair to be carried in costs you face. Climbing on costs you [[your breath|a fall|your knees]].",
    left: {
      label: "Climb the rest yourself.",
      meters: { repute: "+s", grace: "-m" },
      add: { health_scares: 1 },
      result: "You make it, and sit down in the first chair you find, which happens to be the Bishop's. He lets you keep it. Everyone saw."
    },
    right: {
      label: "Send for a carrying chair.",
      meters: { purse: "-s", grace: "+s" },
      add: { health_scares: 1 },
      result: "Four footmen carry you up like a wardrobe. {queen|cap} asks after your health, kindly, in front of people who will remember it."
    }
  },
  {
    id: "health_the_wrong_name",
    title: "The Wrong Name",
    tags: ["council"],
    when: { age: { min: 70 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { estate: { pool: "estate" } },
    background: "bg.council",
    text: "Speaking about the lands at {estate}, you call a lord by his dead father's name, before [[eleven|nine|twelve]] councillors. Nobody corrects you. Apologizing costs you face. Pressing on means somebody writes it down for later, [[politely|in a diary|in a letter]].",
    left: {
      label: "Apologize to the room.",
      meters: { repute: "-m", allies: "+s" },
      add: { health_scares: 1 },
      result: "The lord says his father would have been honored. Everyone laughs, warmly. The story is told at three suppers that week, less warmly."
    },
    right: {
      label: "Press on as if nothing happened.",
      meters: { allies: "-m", repute: "+s" },
      add: { health_scares: 1 },
      result: "Nobody mentions it. A month later, a young lord on the council starts finishing your sentences for you, helpfully, every time."
    }
  },
  {
    id: "health_the_physician",
    title: "The Physician's Advice",
    tags: ["home", "money"],
    when: { age: { min: 70 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.chamber",
    text: "The Queen's physician wants you at the waters in {town} to cure your [[heart|lungs|gout]]. A month away from court is a long time at court. Refusing means he tells the Queen, and she will worry about you aloud.",
    left: {
      label: "Go to the waters.",
      meters: { grace: "-s", repute: "+m" },
      add: { health_scares: 1 },
      result: "A month of foul water and gentle walks. Your rivals use the time well, but you come back looking ten years younger, and people say so."
    },
    right: {
      label: "Refuse the waters.",
      meters: { grace: "-m", repute: "+s" },
      add: { health_scares: 1 },
      result: "{queen|cap} hears, and worries aloud at supper. By morning three lords have asked who would take your place if anything happened."
    }
  },

  // ---- The third scare ----
  {
    id: "health_the_last_lantern",
    title: "The Last Lantern",
    tags: ["home"],
    when: { age: { min: 70 }, count: { health_scares: { min: 2 } } },
    weight: 500,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.estate",
    text: "No scare this time. {queen|cap} sends a letter: you've served long enough, and there's a house waiting in the country. Going quietly leaves your papers to your rivals. Burning them first loses forty years of other people's secrets.",
    left: {
      label: "Kiss her hand and go.",
      meters: { grace: "+s", allies: "-s" },
      end: "a_quiet_estate",
      result: "You kiss her hand. She holds yours a moment longer than the ceremony needs. The carriage is waiting, and so, at the other end, is a dog."
    },
    right: {
      label: "Burn your papers first.",
      meters: { repute: "+s", purse: "-s" },
      end: "a_quiet_estate",
      result: "You burn forty years of letters in your own fireplace, a few at a time, over three nights. Then you go home to the country, lighter."
    }
  }
]);
