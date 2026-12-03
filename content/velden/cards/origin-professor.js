// The Professor's own cards (DESIGN.md 24.4). Students, the university, and the one
// student who was too good. That thread leads to The Best Student; losing the Service's
// interest leads to The Last Lecture. The Professor starts at 47, so late cards keep
// old age rare.
Game.pack("velden").cards([

  {
    id: "prof_the_ministry_job",
    title: "A Job in the Ministry",
    tags: ["recruiting", "sources"],
    when: { origin: "professor", flags: { has: ["prof_student"] }, since: { prof_student: { min: 4 } } },
    weight: 40,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.office",
    text: "Your student has landed a job in a ministry on {east}, a [[remarkable|lucky|very quick]] appointment for someone so young. Running the student there could make your name. Testing the student first costs you [[a season|months|the summer]].",
    left: {
      label: "Run the student now.",
      meters: { reputation: "+m", assets: "+s", trust: "-s" },
      set: ["prof_trusted"],
      result: "The first film is superb. So is the second. The Service sends you a bottle of something old and a note that says “more.”"
    },
    right: {
      label: "Test the student first.",
      meters: { reputation: "-m", suspicion: "-m" },
      clear: ["prof_student"],
      result: "You feed the student a false name and watch where it goes. It goes, within a month, to the Directorate. You end the student's career quietly."
    }
  },
  {
    id: "prof_the_last_name",
    title: "One More Name",
    tags: ["recruiting", "mole"],
    when: { origin: "professor", flags: { has: ["prof_trusted"] }, since: { prof_trusted: { min: 4 } } },
    weight: 50,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "Your student asks at {spot} for the name of [[one more|another|a second]] contact, to widen the network. It's a reasonable request. Giving it trusts the student completely. Refusing means admitting, at last, that [[you wonder|you've wondered|it bothers you]].",
    left: {
      label: "Give the name.",
      meters: { assets: "+s", trust: "+s" },
      end: "the_best_student",
      result: "You write the name on a napkin. The student folds it carefully, thanks you, and pays for the coffee, which has never happened before."
    },
    right: {
      label: "Refuse. Start checking.",
      meters: { assets: "-l", reputation: "-l" },
      clear: ["prof_trusted"],
      result: "You check every film the student ever brought. Half of it was true. The other half was written for you, by someone who knew your taste."
    }
  },
  {
    id: "prof_the_dean",
    title: "The Dean",
    tags: ["recruiting", "west"],
    when: { origin: "professor" },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { dean: { person: "officer" }, west: { pool: "west" } },
    background: "bg.office",
    text: "{dean}, the dean, has noticed that your best students keep taking jobs on {west} that [[nobody can describe|pay too well|come with cars]]. Explaining costs you the university. Lying costs you [[a friend|the dean|your office]] when it comes out.",
    left: {
      label: "Tell the dean the truth.",
      meters: { trust: "-s", suspicion: "-m" },
      result: "{dean.first} listens, pours two glasses, and asks if the Service might fund a chair. It might. It does."
    },
    right: {
      label: "Say it's the economy.",
      meters: { suspicion: "+s", reputation: "+s" },
      result: "{dean.first} nods and doesn't believe a word. At the next faculty meeting your teaching load is doubled, for your own good."
    }
  },
  {
    id: "prof_the_conference",
    title: "The Conference",
    tags: ["east", "recruiting"],
    when: { origin: "professor", turn: { min: 5 } },
    weight: 20,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { scholar: { person: "east" }, spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "At a conference in a neutral city, {scholar}, a philologist from the East, invites you to [[dinner|a concert|a walk]] after a paper on verb endings. A dinner recruits a scholar. It also lets a scholar [[recruit|study|report on]] you.",
    left: {
      label: "Accept the invitation.",
      meters: { assets: "+m", suspicion: "+s" },
      result: "You talk about verbs for three hours. At the end {scholar.first} asks, very casually, about a former student of yours by name."
    },
    right: {
      label: "Plead a headache.",
      meters: { assets: "-l", trust: "+s" },
      result: "You eat alone at {spot}. {scholar.first} writes the next morning to say it's a pity, and posts you a book with nothing inside but the book."
    }
  },
  {
    id: "prof_late_emeritus",
    title: "Emeritus",
    tags: ["recruiting", "home"],
    when: { origin: "professor", age: { min: 58 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The university wants to make you emeritus: a title, a smaller office on {west}, and [[no students|half the students|no seminar]]. Accepting ends your recruiting. Refusing means a fight with the [[dean|faculty|rector]] you'll lose in public.",
    left: {
      label: "Accept the title.",
      meters: { assets: "-l", trust: "+s" },
      result: "You move into a room with a window that faces another window. Your last students go to a younger lecturer the Service doesn't know yet."
    },
    right: {
      label: "Fight to keep teaching.",
      meters: { suspicion: "+s", reputation: "-m" },
      result: "You win the fight, narrowly, and loudly. Everybody in the faculty knows why you wanted to keep teaching, or thinks they do."
    }
  },
  {
    id: "prof_late_the_festschrift",
    title: "The Festschrift",
    tags: ["recruiting", "press"],
    when: { origin: "professor", age: { min: 62 } },
    weight: 60,
    cooldown: 14,
    speaker: "narrator",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "Your former students are writing you a festschrift, and half of them [[are|were|still are]] the Service's. A launch at {spot} would bring them all into one room. Cancelling it costs you [[their affection|the honor|a lifetime's thanks]].",
    left: {
      label: "Hold the launch.",
      meters: { reputation: "+s", suspicion: "+l" },
      result: "Forty students and two photographers. Each of the forty is now on a list in the East, captioned in your handwriting."
    },
    right: {
      label: "Cancel it.",
      meters: { reputation: "-l", trust: "+s" },
      result: "The book is printed without a launch. A copy reaches you by post with every name inside blacked out, by someone kind."
    }
  }
]);
