// Core cards for the bottom of the ladder: Volunteer and Precinct Captain.
// Doors, streetlights, sample ballots, and the favors that start it all.
Game.pack("cityhall").cards([

  {
    id: "street_the_streetlight",
    title: "The Light",
    tags: ["precinct", "favors"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" }, fix: { pool: "fix" }, street: { pool: "street" } },
    background: "bg.street",
    text: "{voter} on {street} has called the city about {fix} [[nine|eleven|fourteen]] times. {voter.he|cap} would like to know if calling you is any different, and {voter.he} would like it fixed [[by Friday|before the snow|before Easter]].",
    left: {
      label: "File it the right way.",
      meters: { party: "+s", approval: "-m", scandal: "-s" },
      result: "You file the form. The city sends a letter thanking {voter.first} for {voter.his} patience. {voter.he|cap} frames it, sarcastically."
    },
    right: {
      label: "Call in a favor downtown.",
      meters: { approval: "+m", party: "-s" },
      result: "It is fixed in two days. {voter.first} tells the whole block. The man downtown tells {teddy} you owe him one."
    }
  },
  {
    id: "street_the_sample_ballots",
    title: "Sample Ballots",
    tags: ["precinct", "orders"],
    when: { rank: { max: "captain" } },
    speaker: "teddy",
    slots: { street: { pool: "street" } },
    background: "bg.precinct",
    text: "{teddy} gives you [[five hundred|four hundred|six hundred]] sample ballots with the Club's picks marked in red. He wants them under every door on {street} by [[Sunday|tonight|the six o'clock mass]]. One of the red marks is for a judge you know is a drunk.",
    left: {
      label: "Deliver every one.",
      meters: { party: "+m", approval: "-s" },
      result: "Every door, on time. The judge wins by six thousand. He sends {teddy} a bottle, which seems right."
    },
    right: {
      label: "Skip the judge's line.",
      meters: { approval: "+s", party: "-m" },
      result: "You white out one line on every ballot, by hand, at your kitchen table. {teddy} counts the ballots that come back and notices."
    }
  },
  {
    id: "street_the_nursing_home",
    title: "Absentee",
    tags: ["precinct", "law"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { nurse: { person: "staffer" }, street: { pool: "street" } },
    background: "bg.precinct",
    text: "{nurse}, who runs the nursing home on {street}, says [[forty|thirty-two|fifty]] residents want absentee ballots and could use some help filling them out. {nurse.he|cap} says it the way you say something you have said before.",
    left: {
      label: "Help them fill them out.",
      meters: { party: "+m", scandal: "+m" },
      add: { style_greedy: 1 },
      result: "Every ballot comes back for the Club. Two of the voters, it turns out, died in the spring. {nurse.first} says they would have wanted it."
    },
    right: {
      label: "Bring a notary instead.",
      meters: { party: "-s", scandal: "-s" },
      result: "The notary costs you a day's pay. The residents vote however they like, which turns out to be mostly for the Club anyway."
    }
  },
  {
    id: "street_the_turkey",
    title: "Turkeys",
    tags: ["precinct", "rituals"],
    when: { rank: { max: "captain" } },
    speaker: "teddy",
    slots: { spot: { pool: "spot" } },
    background: "bg.club",
    text: "It is the week before Thanksgiving. {teddy} has [[two hundred|a hundred and fifty|three hundred]] frozen turkeys in a truck behind {spot} and a list of who gets one. Some of the people on the list did not vote [[last time|in the primary|at all]].",
    left: {
      label: "Hand them all out.",
      meters: { approval: "+m", chest: "-s" },
      add: { style_generous: 1 },
      result: "You hand out turkeys until dark. A woman cries. A man asks for a second one for his brother. You give it to him."
    },
    right: {
      label: "Skip the ones who stayed home.",
      meters: { party: "+m", approval: "-m", chest: "+s" },
      add: { style_hardball: 1 },
      result: "Forty turkeys go back on the truck. Forty families know exactly why. Next November, most of them vote."
    }
  },
  {
    id: "street_the_job",
    title: "A Job",
    tags: ["favors", "precinct"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" }, job: { pool: "job" } },
    background: "bg.street",
    text: "{voter} has been out of work since [[the plant closed|the strike|the spring]]. {voter.he|cap} has heard you can get people on with the city, and {voter.he} would take {job}. {voter.he|cap} would take anything.",
    left: {
      label: "Hand {voter.him} the exam form.",
      meters: { party: "+s", approval: "-m" },
      result: "{voter.first} takes the exam and scores a ninety-one. The list is four years long. {voter.he|cap} does not vote at all that fall."
    },
    right: {
      label: "Put {voter.him} on Teddy's list.",
      meters: { approval: "+m", party: "-s" },
      result: "{voter.first} starts on Monday. {voter.his|cap} whole family will vote for the Club until the sun goes out. {teddy} sends you a bill for it, in favors."
    }
  },
  {
    id: "street_the_rival_captain",
    title: "The Other Captain",
    tags: ["precinct", "rivals"],
    when: { rank: "captain" },
    speaker: "narrator",
    slots: { pol: { person: "pol" }, street: { pool: "street" } },
    background: "bg.street",
    text: "{pol}, the precinct captain next to yours, has been knocking on doors on your side of {street}. [[Twice|Three times|Every Saturday]] this month. {pol.he|cap} says the line on the map is old.",
    left: {
      label: "Knock on {pol.his} side too.",
      meters: { approval: "+m", party: "-m" },
      add: { style_hardball: 1 },
      result: "You take forty doors from {pol.first} by October. {pol.he|cap} says nothing at the Club, and keeps a list."
    },
    right: {
      label: "Complain to Teddy.",
      meters: { party: "+s", approval: "-m", chest: "-s" },
      result: "{teddy} redraws the line with a ruler at the Club, in front of both of you. It costs you a bottle of something good."
    }
  },
  {
    id: "street_the_poll_watcher",
    title: "The Poll Watcher",
    tags: ["precinct", "law"],
    when: { rank: "captain" },
    speaker: "narrator",
    slots: { watcher: { person: "staffer" } },
    background: "bg.precinct",
    text: "On election morning there is a poll watcher from [[the reform slate|a good-government group|the state's attorney]] at your table: {watcher}, with a clipboard of {watcher.his} own and very sharp pencils. {watcher.he|cap} is writing down everyone you wave at.",
    left: {
      label: "Bring {watcher.him} a coffee.",
      meters: { party: "-s", scandal: "-s" },
      result: "{watcher.first} drinks the coffee and keeps writing. Your precinct comes in a little light, and a little honest."
    },
    right: {
      label: "Have the judge move {watcher.him}.",
      meters: { party: "+m", scandal: "+m" },
      result: "The election judge moves {watcher.first} to a chair by the radiator, behind a pillar. {watcher.he|cap} writes that down too."
    }
  },
  {
    id: "street_the_church_supper",
    title: "Church Supper",
    tags: ["rituals", "precinct"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    background: "bg.church",
    text: "The parish supper at [[St. Casimir's|Our Lady of the Harbor|Holy Trinity]] is [[pierogi|spaghetti|fish]] and a speech from anyone who asks. The pastor would like a donation for the roof. The roof would like one too: it is raining in the coat room.",
    left: {
      label: "Write a check for the roof.",
      meters: { chest: "-s", approval: "+s", scandal: "-s" },
      result: "The pastor reads your name from the pulpit on Sunday. So does the plaque, for the next forty years."
    },
    right: {
      label: "Give the speech instead.",
      meters: { party: "-s", chest: "+s" },
      result: "You speak for three minutes about the Club's record on roofs. Everyone claps politely. The coat room is still wet."
    }
  },
  {
    id: "street_the_block_club",
    title: "The Block Club",
    tags: ["precinct", "rivals"],
    when: { rank: { max: "captain" } },
    speaker: "gloria",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "{gloria} is at the {street} block club meeting, as always, taking notes on what the city has not [[done|fixed|paved]]. She asks you, in front of [[thirty|everyone|the whole block]], why the Club only fixes things before elections.",
    left: {
      label: "Admit she has a point.",
      meters: { approval: "+m", party: "-m" },
      cast: { gloria: { bond: 1 } },
      result: "The block likes you for it. {teddy} does not. {gloria} gives you a small nod on the way out."
    },
    right: {
      label: "List what the Club has fixed.",
      meters: { party: "+m", approval: "-m" },
      cast: { gloria: { bond: -1 } },
      result: "You list eleven things from memory. {gloria} writes them down and checks every one. Nine are true."
    }
  },
  {
    id: "street_the_flyer",
    title: "The Flyer",
    tags: ["press", "rivals"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.street",
    text: "Someone has put a flyer under every door on {street} saying that the Club's candidate [[owes back taxes|lives in the suburbs|has never ridden a city bus]]. It is not true. It is very [[well designed|well printed|nicely spelled]].",
    left: {
      label: "Print an answer overnight.",
      meters: { chest: "-m", approval: "+m", scandal: "-m" },
      result: "Your answer is under every door by six. It is accurate and ugly. Most people read the first one."
    },
    right: {
      label: "Find out who printed it.",
      meters: { party: "+m", scandal: "+m", approval: "-m" },
      add: { style_hardball: 1 },
      result: "It was a print shop on Pell Street. The owner loses the city's business the next month. Nobody has to explain why."
    }
  },
  {
    id: "street_the_parking_ticket",
    title: "Tickets",
    tags: ["favors", "law"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" } },
    background: "bg.street",
    text: "{voter} has [[fourteen|twenty-two|nine]] parking tickets and a car that will be towed on Monday. {voter.he|cap} drives {voter.his} mother to dialysis in it. {voter.he|cap} has heard that tickets in this ward can get lost.",
    left: {
      label: "Help {voter.him} set up payments.",
      meters: { chest: "-s", scandal: "-s" },
      result: "You lend {voter.first} the first payment yourself. {voter.he|cap} pays you back in quarters, in a coffee can, over a year."
    },
    right: {
      label: "Make the tickets disappear.",
      meters: { approval: "+s", scandal: "+s", party: "-s" },
      result: "The tickets disappear. So do two hundred more, over the next year, for people who heard about {voter.first}'s."
    }
  },
  {
    id: "street_the_count",
    title: "The Count",
    tags: ["precinct", "orders"],
    when: { rank: "captain" },
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} wants a number: how many votes your precinct will bring in on Tuesday. If you say too few, you look weak. If you say too many and miss, you look like a liar. He is holding [[a pencil|a cigar|his reading glasses]] and waiting.",
    left: {
      label: "Give him the honest one.",
      meters: { approval: "+s", party: "-s" },
      result: "He writes it down and does not circle it. On Tuesday you beat it by twelve, and he says nothing, which is his way of saying something."
    },
    right: {
      label: "Give him a high number.",
      meters: { party: "+m", chest: "-m" },
      schedule: [{ card: "csq_the_high_number", in: [2, 4], note: "You told Teddy a big number." }],
      result: "He writes it down and circles it twice. Now you have to make it true."
    }
  },
  {
    id: "street_the_snow",
    title: "Snow",
    tags: ["precinct", "favors"],
    when: { rank: { max: "captain" } },
    speaker: "narrator",
    slots: { street: { pool: "street" } },
    background: "bg.night",
    text: "[[Two feet|Eighteen inches|Thirty inches]] of snow, and the plows have done every street in the ward except {street}, which voted the wrong way [[in April|last spring|in the primary]]. The people on {street} have noticed the pattern.",
    left: {
      label: "Get a plow sent tonight.",
      meters: { approval: "+m", party: "-m" },
      result: "You call in a favor and a plow arrives at two in the morning. The driver wants you to know it was not his idea to skip them."
    },
    right: {
      label: "Let them dig out.",
      meters: { party: "+m", approval: "-m" },
      add: { style_hardball: 1 },
      result: "They dig out by hand for three days. In the next election, {street} votes the right way, and remembers why."
    }
  },
  {
    id: "street_the_neighbor_kid",
    title: "Summer Job",
    tags: ["favors", "home"],
    when: { rank: { max: "captain" } },
    speaker: "voter",
    slots: { voter: { person: "voter" }, job: { pool: "job" } },
    background: "bg.home",
    text: "{voter}'s son is seventeen, smart, and [[already in trouble twice|bored|hanging around the wrong corner]]. {voter.he|cap} wants him working this summer, as {job} or anything with a city check, before the corner finds him first.",
    left: {
      label: "Say the summer jobs are gone.",
      meters: { party: "+s", approval: "-m" },
      result: "They are not gone. They went to the sons of precinct captains, which is what they are for."
    },
    right: {
      label: "Get him a summer job.",
      meters: { approval: "+m", party: "-s", scandal: "-s" },
      result: "He works all summer and saves every dollar. In the fall he knocks on doors for you, without being asked."
    }
  }
]);
