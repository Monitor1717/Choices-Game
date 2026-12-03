// Old age (DESIGN.md 6.3 and 24.6). From 76 (tuning.oldAge), the body joins the deck.
// Each scare adds 1 to health_scares. The third is the last card of the career, and
// both of its choices end Retired to the Coast: a pension, a garden, and a car that follows.
Game.pack("velden").cards([

  {
    id: "health_the_stairs",
    title: "Four Flights",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "You stop on the third landing of a safe house on {west} with your hand on your chest, and the source [[waiting|upstairs|at the door]] hears you stop. A younger officer could take your meetings, [[for good|from now on|forever]].",
    left: {
      label: "Climb the last flight.",
      meters: { reputation: "+s", trust: "-m" },
      add: { health_scares: 1 },
      result: "You make it up, and the meeting goes well, and on the way down you hold the rail with both hands. The source saw. Sources always see."
    },
    right: {
      label: "Hand the meetings on.",
      meters: { assets: "-m", trust: "+s" },
      add: { health_scares: 1 },
      result: "The new officer is twenty-nine and takes notes in shorthand. Your source sends a message asking where you went, then stops asking."
    }
  },
  {
    id: "health_the_name",
    title: "The Wrong Cryptonym",
    tags: ["service"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.quay",
    text: "Briefing on {secret}, you give a source's real name instead of [[the cryptonym|the file number|the code word]], in a room of [[eleven|nine|twelve]]. Nobody writes it down. Asking for the room to be vetted costs you face. Saying nothing risks the source.",
    left: {
      label: "Have the room vetted.",
      meters: { reputation: "-m", suspicion: "-s" },
      add: { health_scares: 1 },
      result: "Counterintelligence interviews everyone in the room. Nothing leaks. The story of why they were interviewed leaks everywhere."
    },
    right: {
      label: "Say nothing. Watch the source.",
      meters: { suspicion: "+m", reputation: "+s" },
      add: { health_scares: 1 },
      result: "Nothing happens for a month. Then the source is moved to a factory in the provinces, which is either a coincidence or isn't."
    }
  },
  {
    id: "health_the_clinic",
    title: "The Clinic",
    tags: ["home", "money"],
    when: { age: { min: 76 }, count: { health_scares: { max: 1 } } },
    weight: 90,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.station",
    text: "The Service doctor on {west} sends you to a clinic in the [[mountains|spa town|south]] for your [[heart|lungs|blood pressure]]. Going means a month with no cables. Refusing means the doctor puts it in writing, and the Service reads everything that's written.",
    left: {
      label: "Go to the clinic.",
      meters: { assets: "-s", trust: "+s" },
      add: { health_scares: 1 },
      result: "A month of broth and walks. Your deputy runs things very well in your absence, and tells everyone so, very modestly."
    },
    right: {
      label: "Refuse it in writing.",
      meters: { trust: "-m", reputation: "+s" },
      add: { health_scares: 1 },
      result: "The doctor files your refusal. Personnel files a copy. Somebody in the capital starts a folder with a nice blue cover."
    }
  },

  // ---- The third scare ----
  {
    id: "health_the_last_posting",
    title: "The Last Posting",
    tags: ["home"],
    when: { age: { min: 76 }, count: { health_scares: { min: 2 } } },
    weight: 500,
    maxPerRun: 1,
    speaker: "narrator",
    background: "bg.flat",
    text: "No scare this time. The doctor comes, and a young man from Personnel with a pension, a coast cottage, and a form: you'll never write a word. Signing now leaves your notebooks to them. Burning them first loses thirty years of names.",
    left: {
      label: "Sign the form and go.",
      meters: { trust: "+s", assets: "-s" },
      end: "retired_to_the_coast",
      result: "You sign. The young man shakes your hand like a nephew. On the drive to the coast, a gray car follows you for the first forty miles."
    },
    right: {
      label: "Burn your notebooks first.",
      meters: { suspicion: "-s", reputation: "+s" },
      end: "retired_to_the_coast",
      result: "You burn thirty years of notebooks in the bathtub, page by page. Then you sign, and open a window, and pack for the sea."
    }
  }
]);
