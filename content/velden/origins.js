// Origins: the career a run starts in (DESIGN.md 19 and 24.4). One entry each.
// To add an origin: add an entry here, two intro cards, two endings, its own cards,
// and an art key for the reveal screen.
Game.pack("velden").origins([
  {
    id: "clerk",
    title: "The Clerk",
    blurb: "You are twenty-four and you read other people's secrets for a living, in a basement registry on the Weber Quay. You would like a few secrets of your own. Anna Vos has asked to see you.",
    weight: 10,
    art: "origin.clerk",
    player: { age: 24, pronoun: "any" },
    start: {
      rank: "clerk",
      meters: { suspicion: 40, assets: 45, reputation: 50, trust: 50 },
      cast: {
        vos:      { bond: 0, line: "Signed your transfer to Velden" },
        haldane:  { bond: 0, line: "Has never heard of you" },
        frieda:   { bond: 0, line: "Serves you coffee and watches you read" },
        home:     { status: "absent" }
      }
    },
    intro: ["intro_clerk_1", "intro_clerk_2"],
    ends: { suspicion: { min: "the_vault" } },
    endings: ["the_vault", "the_carbon_copies"]
  },
  {
    id: "soldier",
    title: "The Soldier",
    blurb: "Eleven years in army intelligence, the last three watching the wall through binoculars. The Service was short of people who can run, so it borrowed you. You are thirty-three and you still stand up when officers come in.",
    weight: 10,
    art: "origin.soldier",
    player: { age: 33, pronoun: "any" },
    start: {
      rank: "case_officer",
      meters: { suspicion: 45, assets: 40, reputation: 55, trust: 45 },
      cast: {
        vos:      { bond: 0, line: "Asked for an officer and got a soldier" },
        kovac:    { bond: 1, line: "Served in the same regiment, years apart" },
        home:     { status: "active", line: "Married you in uniform" }
      }
    },
    intro: ["intro_soldier_1", "intro_soldier_2"],
    ends: { assets: { min: "back_to_the_regiment" } },
    endings: ["back_to_the_regiment", "blue_on_blue"]
  },
  {
    id: "professor",
    title: "The Professor",
    blurb: "You teach languages at the university in West Velden, and every few years a student is good enough to be introduced to a friend of yours. You are forty-seven. The Service has decided you should run them yourself.",
    weight: 10,
    art: "origin.professor",
    player: { age: 47, pronoun: "any" },
    start: {
      rank: "case_officer",
      meters: { suspicion: 35, assets: 50, reputation: 50, trust: 50 },
      cast: {
        vos:      { bond: 1, line: "Was your student, once, for a term" },
        lotte:    { bond: 1, line: "Took your seminar and still writes to you" },
        home:     { status: "active", line: "Has heard every lecture twice" }
      }
    },
    intro: ["intro_professor_1", "intro_professor_2"],
    ends: { reputation: { min: "the_last_lecture" } },
    endings: ["the_last_lecture", "the_best_student"]
  },
  {
    id: "defector",
    title: "The Defector",
    blurb: "Four years ago you walked across the Linden Bridge with a Directorate pass and a suitcase of files. The Service is grateful. The Service is also still checking. You are thirty-eight, and you run sources against your old friends.",
    weight: 10,
    art: "origin.defector",
    player: { age: 38, pronoun: "any" },
    start: {
      rank: "case_officer",
      meters: { suspicion: 50, assets: 50, reputation: 45, trust: 35 },
      cast: {
        vos:      { bond: 1, line: "Debriefed you for a year" },
        ashgrove: { bond: -1, line: "Has never closed your file" },
        reinholt: { bond: -1, line: "Trained you, and wants you back" },
        home:     { status: "absent" }
      }
    },
    intro: ["intro_defector_1", "intro_defector_2"],
    ends: { trust: { min: "sent_back" } },
    endings: ["sent_back", "both_sides"]
  },
  {
    id: "illegal",
    title: "The Illegal",
    blurb: "For ten years you lived in East Velden under a name the Service made up, with a job, a flat, and neighbors who liked you. You are home now, and forty-one, and you still answer to the other name first.",
    weight: 10,
    art: "origin.illegal",
    player: { age: 41, pronoun: "any" },
    unlock: { when: { ending: ["blown"], rank: { min: "head_of_section" } }, hint: "Someone senior was caught at a checkpoint. Someone else came home." },
    start: {
      rank: "head_of_section",
      meters: { suspicion: 50, assets: 40, reputation: 55, trust: 45 },
      cast: {
        vos:      { bond: 1, line: "Ran you for ten years by post" },
        ashgrove: { bond: -1, line: "Wonders who came home" },
        reinholt: { bond: 0, line: "Lived three streets from your old flat" },
        home:     { status: "absent" }
      }
    },
    intro: ["intro_illegal_1", "intro_illegal_2"],
    ends: { reputation: { max: "no_such_person" } },
    endings: ["no_such_person", "gone_back_under"]
  },
  {
    id: "correspondent",
    title: "The Correspondent",
    blurb: "You write about Velden for a newspaper in the capital, which lets you go anywhere and ask anything. The Service noticed. You are thirty-eight, on half a salary from each, and both want the better story.",
    weight: 10,
    art: "origin.correspondent",
    player: { age: 38, pronoun: "any" },
    unlock: { when: { rank: { min: "station_chief" } }, hint: "Somebody ran Velden. Somebody else wrote about it." },
    start: {
      rank: "clerk",
      meters: { suspicion: 40, assets: 45, reputation: 50, trust: 45 },
      cast: {
        vos:      { bond: 0, line: "Reads your column before your editor does" },
        lotte:    { bond: 1, line: "Your rival, and the only one who buys you a drink" },
        kovac:    { bond: 0, line: "Gives you quotes, and keeps a list of your questions" },
        home:     { status: "active", line: "Reads everything you write, twice" }
      }
    },
    intro: ["intro_correspondent_1", "intro_correspondent_2"],
    ends: { suspicion: { max: "expelled" } },
    endings: ["expelled", "the_byline"]
  }
]);
