// Endings. Eight meter endings, then two per origin. See DESIGN.md sections 7 and 19.5.
// Text is a list of variants: conditional entries first, then the default.
// Names are written out here. Ending text does not use template tokens.
Game.pack("mafia").endings([
  // ---- Meter endings ----
  {
    id: "indicted",
    type: "arrest",
    title: "Indicted",
    art: "end.indicted",
    text: [
      { when: { rank: "boss" },
        say: "Six in the morning, forty agents, and a door you'd have opened if they had knocked. The government calls the case United States v. You. It's the first time anyone has put your name first." },
      { when: { rank: { max: "soldier" } },
        say: "Six in the morning, forty agents, and a door you'd have opened if they had knocked. You're the smallest name on the indictment and you get the longest sentence. Somebody had to." },
      "Six in the morning, forty agents, and a door you would have opened if they had knocked. Your lawyer says the case is thin. He says it from the far end of a very long table."
    ],
    epitaph: "The jury was out for forty minutes, including lunch."
  },
  {
    id: "too_clean",
    type: "betrayal",
    title: "Too Clean",
    art: "end.too_clean",
    text: [
      { when: { rank: "boss" },
        say: "A boss with no heat is a boss with an arrangement. Your captains hold a meeting about your arrangement. You're the only item on the agenda." },
      { when: { rank: { max: "soldier" } },
        say: "Every other kid on the crew has been picked up at least once. You've never even been questioned. The crew decides that isn't luck, and nobody wants to be the one who was wrong about it." },
      "Not a ticket. Not a subpoena. Not one parked van. The family does the math, gets the wrong answer, and acts on it."
    ],
    epitaph: "Suspected of nothing by the law, and of everything by everyone else."
  },
  {
    id: "the_lifestyle",
    type: "arrest",
    title: "The Lifestyle",
    art: "end.the_lifestyle",
    text: [
      { when: { rank: { max: "soldier" } },
        say: "Not the trucks. Not the book. The coat, the car paid for in twenties, and a tax return that says self-employed, no income. An accountant with a sensible haircut does what the detectives never could." },
      { when: { rank: "boss" },
        say: "Not the murders. Not the unions. The house in Boca, in your mother's name, with a pool shaped like Sicily. The IRS has the pool on the cover of the indictment." },
      "Not the trucks. Not the book. The boat. An accountant with a sensible haircut puts you away for a boat you used twice."
    ],
    epitaph: "Declared income: none. Declared in court: everything."
  },
  {
    id: "tapped_out",
    type: "death",
    title: "Tapped Out",
    art: "end.tapped_out",
    text: [
      { when: { rank: "boss" },
        say: "A boss who can't pay the Table is a boss who's renting the chair. The Table holds a short meeting about the rent. The new boss sends very nice flowers." },
      { when: { rank: { min: "capo" } },
        say: "A captain who can't make the tribute is a captain who's skimming, as far as anyone upstairs can tell. They're almost sorry when they find out you were just broke." },
      "You borrow from your own loan shark at your own rates and fall behind. An earner who cannot earn is just somebody who knows too much. They are almost apologetic about it."
    ],
    epitaph: "Owed everybody. Paid in full, eventually."
  },
  {
    id: "too_big",
    type: "betrayal",
    title: "Too Big",
    art: "end.too_big",
    text: [
      { when: { rank: "boss" },
        say: "Your name is said with more warmth than the Table likes to hear about anyone. The Table meets without you. That's the whole message." },
      { when: { rank: { max: "soldier" } },
        say: "Your name gets said in rooms you aren't in, with more warmth than your captain's, and now and then more than the boss's. They notice. You're invited to a meeting, and told to come hungry." },
      "Your name gets said in rooms you are not in, with more warmth than the boss's. He notices. You are invited to a meeting."
    ],
    epitaph: "Loved by everyone who didn't matter."
  },
  {
    id: "a_joke",
    type: "death",
    title: "A Joke",
    art: "end.a_joke",
    text: [
      { when: { rank: "boss" },
        say: "The Table stops returning your calls. Then your own captains stop. A young man nobody has heard of decides to become somebody, and starts with the cheapest boss in Port Calder." },
      { when: { rank: { min: "capo" } },
        say: "Your crew starts taking orders from whoever is in the room. Then a soldier with ambitions decides your chair is just a chair, and proves it at noon, in the street." },
      "They stop lowering their voices when you walk in. Then somebody decides to make a name, and yours is the cheapest one available. He does it in the street, at noon, and nobody on the block saw a thing."
    ],
    epitaph: "The punchline, in the end, was short."
  },
  {
    id: "stand_up_guy",
    type: "arrest",
    title: "Stand-Up Guy",
    art: "end.stand_up_guy",
    text: [
      { when: { rank: "boss" },
        say: "A boss who's loved hears only yes. Nobody wants to be the one to mention the van. By the time anyone does, it has eleven hundred hours of you on tape, being agreed with." },
      { when: { rank: { max: "soldier" } },
        say: "Somebody has to take the weight for the hijacking, and you're new, and loyal, and expendable. You say yes before they finish asking. It's eight years. They promise to look after your mother." },
      "Somebody has to take the weight for the warehouse. Everyone agrees it should be someone reliable. You are so proud you almost miss that it is fourteen years."
    ],
    epitaph: "Never said a word. Nobody asked twice."
  },
  {
    id: "alone",
    type: "betrayal",
    title: "Alone",
    art: "end.alone",
    text: [
      { when: { rank: "boss" },
        say: "The Table invites you to dinner, in a town with no restaurants. Your own underboss drives. Everyone is very polite. Nobody orders food." },
      { when: { rank: { max: "soldier" }, cast: { crumbs: { status: "active" } } },
        say: "{crumbs} invites you to the bakery after hours. He has coffee waiting for you, and two men you've never met, who are very polite. Nobody drinks the coffee." },
      "You are invited to dinner. Everyone is very polite. Nobody orders food."
    ],
    epitaph: "Survived by a family that sends its regrets."
  },

  // ---- The Street Kid ----
  {
    id: "corner_boy",
    type: "death",
    title: "Corner Boy",
    art: "end.corner_boy",
    text: [
      { when: { rank: "boss" },
        say: "The chair, the house, the Cadillac: all of it was borrowed against, and the family takes it back a piece at a time. By February you're on the corner you started on. A boss with no money is a man with no name." },
      { when: { rank: { min: "capo" } },
        say: "A captain without money is a title and a crew that stops calling. They take the club, then the car. By February you're back on the corner you started on, owing the people who own it, in worse shoes." },
      "You go back to the corner you started on, except now you owe the people who own it. You stand where you stood at fifteen, in the same weather, with worse shoes. They collect in February."
    ],
    epitaph: "Started with nothing. Finished slightly behind."
  },
  {
    id: "somebodys_example",
    type: "death",
    title: "Somebody's Example",
    art: "end.somebodys_example",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You made captain, and Cufflinks never forgot the kid who stood up to him. He does it in front of the bakery, taking his time over his sleeves. Your crew is across the street. Nobody crosses it." },
      "A made guy needs to show the block what happens. Cufflinks does it himself, in front of the bakery, and takes his time over his sleeves first. You have nobody to call, which is why it is you."
    ],
    epitaph: "The block learned something. It wasn't your name."
  },

  // ---- The Nephew ----
  {
    id: "family_dinner",
    type: "death",
    title: "Family Dinner",
    art: "end.family_dinner",
    text: [
      { when: { rank: "boss" },
        say: "The captains can't follow a punchline. They meet at a dinner you weren't invited to and pick a cousin. You get a car wash in Arizona and a warning about coming back. You come back. Your mother sets a place for you anyway." },
      { when: { rank: { min: "capo" } },
        say: "Your uncle can't have a captain who's a punchline. He takes your crew, sends you to a cousin's car wash in Arizona, and tells you, gently, what happens if you come back. You come back. Your mother sets a place anyway." },
      "Your uncle cannot have a punchline at his table. He sends you to run a cousin's car wash in Arizona and tells you, gently, what happens if you come back. You come back. Your mother sets a place for you anyway, for years."
    ],
    epitaph: "He was family. That was the trouble."
  },
  {
    id: "the_prince",
    type: "betrayal",
    title: "The Prince",
    art: "end.the_prince",
    text: [
      { when: { rank: { min: "capo" } },
        say: "A captain says he'll back you for the chair, now, his crew and yours. You say yes. He was asking on your uncle's behalf. Handshakes drives you to the linen company himself, and for once he doesn't offer his hand." },
      "A captain says he will back you for the chair, now. You say yes. He was asking on your uncle's behalf. Handshakes drives you to the linen company himself, and for once he does not offer his hand."
    ],
    epitaph: "Heir to everything, for most of an afternoon."
  },

  // ---- Fresh Out ----
  {
    id: "violated",
    type: "arrest",
    title: "Violated",
    art: "end.violated",
    text: [
      { when: { rank: "boss" },
        say: "Not a new case. A parole violation: associating with known felons, which by now is the whole Table. The boss of Port Calder goes back inside on a form Marsh signs without looking up. Six more years, no trial." },
      { when: { rank: { min: "capo" } },
        say: "Not a new case. A parole violation: associating with known felons, which by now is your entire crew, by name, on a chart. Marsh doesn't look up from the form. Six more years, no trial." },
      "Not a new case. A parole violation: associating with known felons, which is everyone you know. Marsh does not look up from the form. Six more years, no trial."
    ],
    epitaph: "Returned to sender."
  },
  {
    id: "what_youre_owed",
    type: "death",
    title: "What You're Owed",
    art: "end.what_youre_owed",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You ask for what ten years is worth, and a captain's ten years are worth a lot. The family agrees it's fair. Then they work out what you know, and that number is bigger. The money is on the table when you walk in. All of it." },
      "You ask for what ten years is worth. The family agrees it is a fair number. Then they work out what you know, and that number is bigger. The money is on the table when you walk in. All of it. They wanted you to see that it was real."
    ],
    epitaph: "Ten years without saying a name. They made sure of eleven."
  },

  // ---- The Accountant ----
  {
    id: "two_sets_of_books",
    type: "arrest",
    title: "Two Sets of Books",
    art: "end.two_sets_of_books",
    text: [
      { when: { rank: "boss" },
        say: "The government doesn't want the boss of Port Calder for the murders. It wants the arithmetic, and every column is in your handwriting. The prosecutor reads your books to the jury slowly, like a poem." },
      { when: { rank: { min: "capo" } },
        say: "They don't want you for the money. They want you for the arithmetic. By now you keep the crew's books and half the family's, in the neater handwriting. The prosecutor reads your columns to the jury like a poem." },
      "They do not want you for the money. They want you for the arithmetic. The government has both sets of books, and yours is the neater handwriting. The prosecutor reads your columns to the jury slowly, like a poem."
    ],
    epitaph: "Every figure accounted for, including the sentence."
  },
  {
    id: "balanced",
    type: "death",
    title: "Balanced",
    art: "end.balanced",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Archie understands at last that you know every number he has, and that a captain can do arithmetic too. He asks you to the lake to close out the year, with the ledger, two coffees, and a stranger. You're the last entry." },
      "Archie finally understands that you know every number he has. He asks you up to the lake to close out the year. He has brought the ledger, two coffees, and a man you have never met. You are the last entry."
    ],
    epitaph: "The books came out even. Archie made sure of it."
  },

  // ---- The Hitter ----
  {
    id: "loose_end",
    type: "death",
    title: "Loose End",
    art: "end.loose_end",
    text: [
      { when: { rank: "boss" },
        say: "You know where everything is buried, because you gave every order. The captains stop trusting the boss, and they don't send a letter. They send somebody you trained, and he does it exactly the way you taught him." },
      { when: { rank: { min: "capo" } },
        say: "You know where everything is buried, because your crew dug on your orders. A family that stops trusting a captain doesn't send a letter. It sends somebody you trained, and he does it exactly the way you taught him." },
      "You know where everything is buried, because you did the digging. A family that stops trusting you does not send a letter. It sends somebody you trained, and he does it exactly the way you taught him."
    ],
    epitaph: "Thorough to the end, and so was the kid."
  },
  {
    id: "the_name_you_knew",
    type: "death",
    title: "The Name You Knew",
    art: "end.the_name_you_knew",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Even a captain gets handed a name, when the boss wants it done right. You know the face. You say no. The work goes to somebody younger, with a second name. He's very polite at your door. You taught him that too." },
      "They hand you a name and you know the face. You say no. The work goes to somebody younger, along with a second name. He is very polite at your door. You taught him that too."
    ],
    epitaph: "Said no once. It was the wrong one to start with."
  },

  // ---- The Driver ----
  {
    id: "what_the_driver_heard",
    type: "death",
    title: "What the Driver Heard",
    art: "end.what_the_driver_heard",
    text: [
      { when: { rank: "boss" },
        say: "You heard every conversation in the family for twenty years, from the front seat and then from the chair. The captains decide that's too much for one head to hold. One last drive. Somebody else is at the wheel." },
      { when: { rank: { min: "capo" } },
        say: "You stopped driving years ago, but you never stopped hearing things, and somebody finally counts how many. They take you for one last drive. For once somebody else is at the wheel, and you know the road." },
      "You heard one conversation too many, and somebody noticed you had stopped humming along with the radio. They take you for one last drive. For once, somebody else is at the wheel."
    ],
    epitaph: "Heard everything. Repeated nothing. It didn't matter."
  },
  {
    id: "wrong_car",
    type: "death",
    title: "Wrong Car",
    art: "end.wrong_car",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The Deacon says to take his car today. A captain should ride in style, he says. The engine turns over twice before it catches, and then everything does. A decoy has to be somebody he'd miss, a little." },
      "The Deacon says to take his car today. A kindness, he says. The engine turns over twice before it catches, and then everything does. A decoy has to be somebody he would miss, a little."
    ],
    epitaph: "Drove the boss for years. Went the last mile without him."
  },

  // ---- The cooperation route ----
  {
    id: "cooperating_witness",
    type: "betrayal",
    title: "Cooperating Witness",
    art: "end.cooperating_witness",
    text: [
      { when: { rank: { min: "capo" } },
        say: "A captain is worth a great deal to the government: a new name, a ranch house in a state with no ocean, a tile showroom. Every car that slows down outside is them. None of them are them. That's the sentence." },
      "A new name, a split-level in a state with no ocean, a job managing a tile showroom. Every car that slows down outside is them. None of them are them. That is the sentence."
    ],
    epitaph: "Testified for four days. Has been looking over a shoulder ever since."
  },
  {
    id: "burned",
    type: "death",
    title: "Burned",
    art: "end.burned",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Somebody hugs you at your own crew's christening and feels the tape. Your soldiers let you finish your cake. Then three of them walk you to the parking lot, the same three you made, one holding the door." },
      "Somebody pats you on the back at a christening and feels the tape. They let you finish your cake. Then three of them walk you out to the parking lot, very friendly, one on each arm and one holding the door."
    ],
    epitaph: "Wore the wire to one party too many."
  },
  {
    id: "dropped",
    type: "arrest",
    title: "Dropped",
    art: "end.dropped",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Okoro closes your file. The government charges you with everything you admitted while you were helping. Your own voice is exhibit one, and it names your whole crew, which your crew has noticed." },
      "Okoro closes your file. The government charges you with everything you admitted while you were helping. Your own voice is exhibit one, and it is very forthcoming."
    ],
    epitaph: "Signed with the government. The government kept the signature."
  },
  {
    id: "old_friends",
    type: "betrayal",
    title: "Old Friends",
    art: "end.old_friends",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The veal is very good. Renzo talks about the summer you were nineteen, before anybody called you captain. When you get up for the men's room he doesn't look up. They were always going to send him. He asked to be the one." },
      "The veal is very good. Renzo talks about the summer you were nineteen and laughs at all the right places. When you get up for the men's room he does not look up. He is crying a little, and he does not look up."
    ],
    epitaph: "Renzo picked the restaurant. Renzo never picks the restaurant."
  },
  {
    id: "trail_of_crumbs",
    type: "betrayal",
    title: "Trail of Crumbs",
    art: "end.trail_of_crumbs",
    text: [
      { when: { rank: { min: "capo" } },
        say: "He was always cheap. He trades a captain for eighteen months off, the best deal Kiln County has seen in years. The agents come to the bakery at six in the morning, because he told them that's when you'd be there." },
      "He was always cheap. He trades you for eighteen months off. The agents come to the bakery at six in the morning, because he told them that is when you would be there, holding the door like you used to."
    ],
    epitaph: "Crossed Crumbs, then trusted him. In that order."
  },
  {
    id: "forgiven",
    type: "death",
    title: "Forgiven",
    art: "end.forgiven",
    text: [
      "The Deacon forgives you. He says so at the service, in the front pew, with his hand on the casket. It is a beautiful eulogy. Four captains cry, and one of them means it."
    ],
    epitaph: "Moved on the Deacon. Was forgiven, in full."
  },
  {
    id: "your_own_medicine",
    type: "betrayal",
    title: "Your Own Medicine",
    art: "end.your_own_medicine",
    text: [
      "Your underboss learned the job by watching you. All of it. The captains, one at a time, in cars. The restaurant that closes for the night. Somebody holds your coat for you, and you understand, finally, what it was for."
    ],
    epitaph: "Took the chair by force. Taught the next man how."
  },
  {
    id: "spousal_privilege",
    type: "betrayal",
    title: "Spousal Privilege",
    art: "end.spousal_privilege",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Bernie testifies for four days about the captain's house on Linden Street: the money in the ceiling, the men at the kitchen table, the coffee can. The privilege was never yours. It was Bernie's to waive." },
      "It turns out the privilege was never yours. It was Bernie's to waive. Bernie wears the blue dress to court, the one from the house on Linden Street, and does not look at you once in four days."
    ],
    epitaph: "Never read the fine print on the privilege."
  },
  {
    id: "in_your_own_bed",
    natural: true,
    type: "death",
    title: "In Your Own Bed",
    art: "end.in_your_own_bed",
    text: [
      { when: { rank: "boss" },
        say: "You die in your own bed, of something with a long Latin name, the only boss in Port Calder to manage it. The Table sends a wreath the size of a car. The FBI sends two agents to the funeral, to make sure." },
      { when: { rank: { min: "capo" } },
        say: "You die in your own bed, of something with a long Latin name, surrounded by people who are mostly sad. Your crew carries you out of Saint Brendan's. In this business that's the championship." },
      "You die in your own bed, of something with a long Latin name. Nobody important, who outlived everybody important. Half the men at the wake owe you money, and none of them try very hard to look sorry about that."
    ],
    epitaph: "Died in bed. In this business, that's the championship."
  },
  {
    id: "a_friend_on_the_force",
    type: "arrest",
    title: "A Friend on the Force",
    art: "end.a_friend_on_the_force",
    text: [
      { when: { rank: { min: "capo" } },
        say: "By now Prokop is on a captain's payroll, and the envelopes are thick. The last one is the first he accepts on camera. He counts it out loud for the microphone, slowly, like a man with all the time in the world." },
      "The last envelope you hand Prokop is the first one he accepts on camera. He counts it, too, for the microphone, slowly and out loud, like a man who finally has all the time in the world."
    ],
    epitaph: "Paid a cop every month for years. Paid once too often."
  },
  {
    id: "the_ledger",
    type: "arrest",
    title: "The Ledger",
    art: "end.the_ledger",
    text: [
      { when: { rank: "boss" },
        say: "By the end Decimal kept the whole family's books, in his head. On the stand he recites eleven years of a boss's money without notes, to the penny, including the four points you wouldn't give him." },
      "Decimal kept perfect records. Of everything. In his head, and then in theirs. On the stand he does not look at his notes once, and he gets every point right, including the four you would not give him."
    ],
    epitaph: "Shorted the one man in Port Calder who could count."
  },
  {
    id: "low_tide",
    type: "death",
    title: "Low Tide",
    art: "end.low_tide",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The harbor gives everything back eventually. A captain turns up in April at pier six, where her husband worked thirty years. Your whole crew comes to the wake. The union sends a wreath, in green." },
      "The harbor gives everything back eventually. You turn up in April, at pier six, where her husband worked for thirty years. The union sends a very nice wreath, in green."
    ],
    epitaph: "Went to war with the waterfront. The water won."
  },

  // ---- The Widow ----
  {
    id: "black_dress",
    type: "betrayal",
    title: "Black Dress",
    art: "end.black_dress",
    text: [
      { when: { rank: "boss" },
        say: "The captains vote to relieve the boss of the burden. Nico reads the decision out loud, at the head of Vic's old table. You get a pension, a handshake from each of them, and a car that follows you to Mass every Sunday." },
      "The captains vote to relieve you of the burden. Nico reads the decision out loud, standing in Vic's spot. You get a pension, a handshake from each of them, and a car that follows you to Mass every Sunday for the rest of your life."
    ],
    epitaph: "Held the seat until they found a man. They found Nico."
  },
  {
    id: "the_second_funeral",
    type: "death",
    title: "The Second Funeral",
    art: "end.the_second_funeral",
    text: [
      { when: { rank: "boss" },
        say: "You found out who ordered Vic, and as boss you could do something about it, so you did. The family buries you beside him at Holy Cross, under the same stone, and pays for the flowers twice. Nico sends the biggest wreath." },
      "You found out who ordered Vic, and you did something about it. The family buries you beside him at Holy Cross, under the same stone, and pays for the flowers twice. Nico sends the biggest wreath."
    ],
    epitaph: "Balanced Vic's books. Every last entry."
  },

  // ---- The Ex-Cop ----
  {
    id: "blue_wall",
    type: "betrayal",
    title: "Blue Wall",
    art: "end.blue_wall",
    text: [
      { when: { rank: "boss" },
        say: "A boss with no heat at all is a boss somebody is protecting. The Table decides the badge was never turned in. They're almost right: it's in a coffee can in your closet. They find it there, afterward, and feel very clever." },
      { when: { rank: { min: "capo" } },
        say: "Nobody that clean was ever really an ex-cop, not even a captain. The family decides the badge was never turned in. They're almost right: it's in a coffee can in your closet. They find it afterward, and feel clever." },
      "Nobody that clean was ever really an ex-cop. The family decides the badge was never turned in. They are almost right: it is in a coffee can in your closet. They find it there, afterward, and feel very clever."
    ],
    epitaph: "Too clean for a crook. Too dirty for a cop."
  },
  {
    id: "old_partner",
    type: "arrest",
    title: "Old Partner",
    art: "end.old_partner",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Prokop asked to meet under the bridge, and you went alone, a captain with a crew who could have come, because he was your partner. The tape is very clear. Your old lieutenant listens to it twice, and says it's a shame." },
      "Prokop asked to meet under the bridge, and you went, because he was your partner. The tape is very clear. Your old lieutenant listens to it twice, and says it is a shame, and means it."
    ],
    epitaph: "Taught his partner where to tape the wire."
  },
  {
    id: "scab",
    type: "death",
    title: "Scab",
    art: "end.scab",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You crossed the line for the family, a captain of theirs now, in front of the whole Local that raised you. The Local doesn't vote on what happens next. Nobody has to. On a clear, calm Tuesday, a container shifts on pier six." },
      "You crossed the line for the family, in front of the whole Local. The Local does not vote on what happens next. Nobody has to. On a clear, calm Tuesday, a container shifts on pier six."
    ],
    epitaph: "Third generation on the piers. The last."
  },
  {
    id: "company_man",
    type: "arrest",
    title: "Company Man",
    art: "end.company_man",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Every container the family ever moved went through a company with your name on the door. The FBI never needs a single wiretap. They just read the door. Twenty years, federal." },
      "The family needed one name on the port's paperwork, and you were so happy to be asked. Your name is on every manifest, every bill of lading, every container. Twenty years, federal. The family sends a fruit basket."
    ],
    epitaph: "Signed everything. Read nothing."
  },

  // ---- The Front ----
  {
    id: "kitchen_fire",
    type: "death",
    title: "Kitchen Fire",
    art: "end.kitchen_fire",
    text: [
      { when: { rank: "boss" },
        say: "Even the chair can run out of money, and the family's insurance man knows it. The restaurant burns on a Tuesday, as scheduled. You were told to be in Florida. You went back for your father's photographs instead." },
      { when: { rank: { min: "capo" } },
        say: "A captain's restaurant is worth more as a claim than as an office. They tell you the night, so you can be somewhere else. Then you remember your father's photographs over the bar, and you go back for them." },
      "The restaurant is worth more to them as an insurance claim. They tell you which night, so you can be somewhere else. Then you remember the photographs of your father over the bar, and you go back for them."
    ],
    epitaph: "Went back for the photographs."
  },
  {
    id: "silent_partner",
    type: "betrayal",
    title: "Silent Partner",
    art: "end.silent_partner",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You sign over the last of it: the deed, the license, your father's name on the awning. A captain in an apron, the family thinks, is very funny. They let you keep the apron. You seat their guests every night." },
      "You sign over the last of it: the deed, the liquor license, your father's name on the awning. They let you keep the apron. Every night you seat their guests at their tables, and you smile."
    ],
    epitaph: "Owned the place. Then worked there."
  },
  {
    id: "full_house",
    type: "arrest",
    title: "Full House",
    art: "end.full_house",
    text: [
      { when: { rank: "boss" },
        say: "They raid on a Saturday at eight, every table full. The whole family's money went through your register, and the boss's name is on the liquor license. Forty agents, and not one of them tips." },
      { when: { rank: { min: "capo" } },
        say: "They raid on a Saturday at eight, every table full. A captain's money and half the family's went through your register for years. Forty agents carry out the books, and not one of them tips." },
      "They raid on a Saturday at eight, every table full. The family's money went through your register for years, in your handwriting. Forty agents carry out the books, and not one of them tips."
    ],
    epitaph: "Forty agents. Not one tipped."
  },

  // ---- The CI ----
  {
    id: "made_man_confidential",
    type: "betrayal",
    title: "Made Man, Confidential",
    art: "end.made_man_confidential",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The ceremony you wired was your own captain's crew, sworn in on tape. Okoro has what she needs. The Bureau's first made informant spends the rest of a long life in a room with no windows, being thanked." },
      "The night they make you, the ceremony is on tape: the oath, the blood, the burning saint. Okoro has what she needs. The Bureau's first made informant spends the rest of a long life in a room with no windows, being thanked."
    ],
    epitaph: "Took the oath twice. Kept one."
  },
  {
    id: "handler_promotion",
    type: "death",
    title: "Handler's Promotion",
    art: "end.handler_promotion",
    text: [
      { when: { rank: "boss" },
        say: "Okoro goes to Washington. Her replacement reads the file of a boss who never once gave the government anything that mattered, and closes it with a phone call that isn't to you." },
      { when: { rank: { min: "capo" } },
        say: "Okoro goes to Washington. Her replacement reads the file of a captain the Bureau protected for years and got nothing for. He closes it with a phone call that isn't to you." },
      "Okoro gets promoted to Washington. Her replacement reads your file, decides you have given nothing, and closes it with a phone call that is not to you."
    ],
    epitaph: "Too quiet for the family. Too quiet for the Bureau."
  },
  {
    id: "unauthorized",
    type: "arrest",
    title: "Unauthorized",
    art: "end.unauthorized",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Okoro authorized a captain's conversations, not a captain's beatings. The county prosecutor has never heard of your arrangement, and she doesn't call him to explain it. Assault in the first degree." },
      "Okoro authorized the conversation, not the beating. The county prosecutor has never heard of your arrangement, and she does not call him to explain it. Assault in the first degree, and no one from the Bureau at the sentencing."
    ],
    epitaph: "Had a federal friend. Got a county judge."
  },

  // ---- The Orphan ----
  {
    id: "old_colors",
    type: "death",
    title: "Old Colors",
    art: "end.old_colors",
    text: [
      { when: { rank: { min: "capo" } },
        say: "A Vescari captain and seven Corvaias who remember the old colors, against the Deacon. It lasts nine days. On the tenth they find you in the trunk of an old Corvaia Buick, which somebody thought was funny." },
      "Seven men who remember the old colors, one Sunday, and the Deacon's car. It lasts nine days. On the tenth they find you in the trunk of an old Corvaia Buick, which somebody thought was funny."
    ],
    epitaph: "Remembered which side was first."
  },
  {
    id: "last_of_them",
    type: "death",
    title: "Last of Them",
    art: "end.last_of_them",
    text: [
      { when: { rank: "boss" },
        say: "The captains kept a Corvaia in the chair as proof the family could forgive anything. They have finished forgiving. It happens at the same restaurant, at the same table, as the first time." },
      { when: { rank: { min: "capo" } },
        say: "The Deacon gave a Corvaia a crew, as proof that he could be merciful. He has proved it, for years. Now he proves the other thing, at the same restaurant as the first time." },
      "The Deacon kept you as proof that he could be merciful. He has proved it. Now he proves the other thing, at the same restaurant, at the same table, as the first time."
    ],
    epitaph: "The last Corvaia. The Deacon made sure."
  },
  {
    id: "twice",
    type: "betrayal",
    title: "Twice",
    art: "end.twice",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You and your crew do it well, the way it was done to yours. The Deacon thanks you, then does the arithmetic on a captain who has now changed sides twice. It comes out the way arithmetic does." },
      "You do it well, the way it was done to yours. The Deacon thanks you, then does the arithmetic on someone who has now changed sides twice. It comes out the way arithmetic does."
    ],
    epitaph: "Changed sides twice. Once too often."
  },

  // ---- Third endings for the first nine origins (7.7) ----
  {
    id: "the_next_one",
    type: "betrayal",
    title: "The Next One",
    art: "end.the_next_one",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You took a kid off the corner and made him one of your crew, the way nobody did for you. You taught him everything, including who to give up first. He gives them a captain, which gets him the best deal of the year." },
      "You took a kid off the corner the way nobody ever took you. You taught him everything: how to count, how to stand, how to keep quiet. Including, it turns out, who to give up first."
    ],
    epitaph: "Taught the kid everything. He learned."
  },
  {
    id: "the_inheritance",
    type: "arrest",
    title: "The Inheritance",
    art: "end.the_inheritance",
    text: [
      "Your uncle names you his heir in front of the whole family. Okoro was waiting for exactly that. The indictment has his name crossed out and yours written in, in the same pen."
    ],
    epitaph: "Inherited everything, including the case."
  },
  {
    id: "the_spot",
    type: "death",
    title: "The Spot",
    art: "end.the_spot",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Renzo hands a captain back the corner he held for ten years, smiling through the broken tooth. He also hands your new address to the people he was paying. They come on a Tuesday." },
      "Renzo hands you back the corner he held for ten years. He also hands your new address to the people he was paying. They come on a Tuesday, and they are very sorry about the tooth."
    ],
    epitaph: "Got the corner back. Kept it a week."
  },
  {
    id: "the_audit",
    type: "arrest",
    title: "The Audit",
    art: "end.the_audit",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The first return the IRS picks for audit is a captain's own. The auditor follows one honest return back to eleven years of dishonest ones. Your best work is in evidence, bound and tabbed." },
      "The first return the IRS picks for audit is your own. One honest return leads them back to eleven years of the other kind. Your best work is in evidence, bound and tabbed."
    ],
    epitaph: "Went straight once. They checked."
  },
  {
    id: "ballistics",
    type: "arrest",
    title: "Ballistics",
    art: "end.ballistics",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You were told to lose the gun years before anyone called you captain. You kept it, like a ticket stub. A warrant for something else finds it in a shoebox, and it matches six things." },
      "You were told to lose the gun. You kept it, the way some people keep a ticket stub. A warrant for something else finds it in a shoebox, and it matches six things."
    ],
    epitaph: "Kept one souvenir. It talked."
  },
  {
    id: "small_talk",
    type: "arrest",
    title: "Small Talk",
    art: "end.small_talk",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The FBI had a microphone in the Deacon's car for three years. The old man said almost nothing. You said a great deal, first as his driver and then as a captain who still liked to ride up front." },
      "The FBI had a microphone in the Deacon's car for three years. The old man said almost nothing. You said a great deal, mostly over the radio during the ballgame."
    ],
    epitaph: "Drove for years. Talked for three."
  },
  {
    id: "joint_return",
    type: "arrest",
    title: "Joint Return",
    art: "end.joint_return",
    text: [
      { when: { rank: "boss" },
        say: "You filed jointly with Vic for twenty years. The government reads the returns, then the books, then the boss's handwriting in them, and charges the surviving spouse with everything you both did." },
      "You filed jointly with Vic for twenty years. The government reads the returns, then the books, and charges the surviving spouse with everything the two of you ever did."
    ],
    epitaph: "Signed with Vic. Answered for both."
  },
  {
    id: "line_of_duty",
    type: "death",
    title: "Line of Duty",
    art: "end.line_of_duty",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You put him away for nine years. He remembers your face better than you remember his, even with a captain's coat on it. Your old precinct sends flowers out of habit." },
      "You put him away for nine years. He remembers your face better than you remember his. Your old precinct sends flowers out of habit, and a sergeant you trained reads the report twice."
    ],
    epitaph: "Off the force. Still on his list."
  },
  {
    id: "union_card",
    type: "betrayal",
    title: "Union Card",
    art: "end.union_card",
    text: [
      { when: { rank: { min: "capo" } },
        say: "You choose the family, and the Local takes back your card. Then a captain learns the family was paying your union dues all along, as a favor to the Local. The favor ends. So do you." },
      "You choose the family, and the Local takes back your card. It turns out the family was paying for the card. Without it you are one more pair of hands, and the family has plenty."
    ],
    epitaph: "Third generation on the piers. Picked the other side."
  },

  // ---- Arc endings (7.7) ----
  {
    id: "codefendants",
    type: "arrest",
    title: "Codefendants",
    art: "end.codefendants",
    text: [
      { when: { rank: "boss" },
        say: "You came up together, so you go down together: the boss of Port Calder and the oldest friend he has. The judge seats you side by side. Renzo still talks too much, and now there's a stenographer." },
      "You came up together, so you go down together. The judge seats you side by side. Renzo still talks too much, and now there is a stenographer taking down every word."
    ],
    epitaph: "Came up together. Went down together."
  },
  {
    id: "till_death",
    type: "death",
    title: "Till Death",
    art: "end.till_death",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Bernie stopped asking questions years ago and started learning where a captain keeps things: the money, the gun, the schedule. The police find no forced entry and a very calm spouse." },
      "Bernie stopped asking questions years ago and started learning where you keep things. The police find no forced entry, a coffee can with no money in it, and a very calm spouse."
    ],
    epitaph: "Lied at home one time too many."
  },
  {
    id: "her_own",
    type: "betrayal",
    title: "Her Own",
    art: "end.her_own",
    text: [
      { when: { rank: { min: "capo" } },
        say: "The Commission offers the Local a clean bill in exchange for one name from outside it, and a captain's name is worth more than most. Mrs. Dunleavy has always taken care of her own. You were never her own." },
      "The Commission offers the Local a clean bill in exchange for one name from outside it. Mrs. Dunleavy has always taken care of her own. You were never her own."
    ],
    epitaph: "Allied with the waterfront. The water chose."
  },
  {
    id: "off_duty",
    type: "death",
    title: "Off Duty",
    art: "end.off_duty",
    text: [
      { when: { rank: { min: "capo" } },
        say: "Prokop stops taking a captain's envelopes and starts taking what he's owed. He's off duty when he does it, in your own parking garage, and the report mentions that twice." },
      "Prokop stops taking envelopes and starts taking what he is owed. He is off duty when he does it, and the report mentions that twice."
    ],
    epitaph: "Stopped paying a cop. Once."
  },
  {
    id: "the_last_case",
    type: "arrest",
    title: "The Last Case",
    art: "end.the_last_case",
    text: [
      "Okoro has taken everyone above you, one at a time, with your help. The only case she has left is yours, and you built most of it for her. She reads the indictment aloud, a little sadly."
    ],
    epitaph: "Gave her everyone. Then there was one."
  }
]);
