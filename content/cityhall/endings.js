// Endings (DESIGN.md 23.2 and 23.6). The eight meter endings, the natural end, then
// two per origin. Text is a list of variants: conditional entries first, then the default.
// Names are written out here. Ending text does not use template tokens.
Game.pack("cityhall").endings([
  // ---- Meter endings ----
  {
    id: "forgettable",
    type: "death",
    title: "Forgettable",
    art: "end.forgettable",
    text: [
      { when: { rank: "mayor" },
        say: "Four years and not one headline. The Club decides a mayor nobody can remember is a mayor nobody will vote for, and slates a man with a better haircut. You find out from the morning paper, on page nine." },
      { when: { rank: { max: "captain" } },
        say: "Your precinct comes in, your name never comes up, and on the next slate Teddy writes down somebody who once got quoted. He says it is nothing personal. It cannot be. Nobody knows who you are." },
      "No headline has ever carried your name. On election day the voters look at the ballot, look at your name, and look for one they have heard of. The Club sends a very nice card."
    ],
    epitaph: "Served quietly. Was replaced quietly."
  },
  {
    id: "perp_walk",
    type: "arrest",
    title: "Perp Walk",
    art: "end.perp_walk",
    text: [
      { when: { rank: "mayor" },
        say: "Federal agents walk you out of City Hall at noon, down the front steps, on the side where the cameras are. The Chairman watches it on the television above the bakery and orders a second coffee." },
      { when: { rank: { max: "captain" } },
        say: "They arrest a precinct captain at seven in the morning, in a bathrobe, with every camera in the city on the lawn. Three agents for one precinct captain. Then they open the folder, and it is not about you. It is about the man you carry envelopes for." },
      "Agents walk you out of City Hall at noon, on the side where the cameras are. Your lawyer says to keep your head up. Your mother says to keep your head down. The cameras get both."
    ],
    epitaph: "Walked out the front door. Slowly."
  },
  {
    id: "outspent",
    type: "death",
    title: "Outspent",
    art: "end.outspent",
    text: [
      { when: { rank: "mayor" },
        say: "The other side buys every billboard, every bus bench, and three straight weeks of television. You lose the city to a businessman who has never been to a ward meeting. He thanks the voters in a very good suit." },
      { when: { rank: { max: "captain" } },
        say: "You cannot pay the poll workers, so the other captain's people stand outside the school all day with coffee and doughnuts. Your precinct goes the wrong way by eleven votes, and so do you." },
      "The other side buys every billboard and every bus bench. You lose to a man you have never met, whose face is now on the side of your street. The Club does not lend money to a loser."
    ],
    epitaph: "Was outbid. Never outworked."
  },
  {
    id: "follow_the_money",
    type: "arrest",
    title: "Follow the Money",
    art: "end.follow_the_money",
    text: [
      { when: { rank: "mayor" },
        say: "A grand jury subpoenas the campaign's books, then the city's, then your brother-in-law's. The money led everywhere. It turns out it also led back, in a straight line, to the Mayor's desk." },
      { when: { rank: { max: "captain" } },
        say: "Nobody believes a precinct captain has that much in an account. A grand jury agrees, and asks you to explain each deposit. You explain the first four. There are two hundred." },
      "A grand jury wants to know where it all came from. So does the bank, and the papers, and your accountant, who has hired an accountant. Every dollar has a name on it, and one of the names is yours."
    ],
    epitaph: "Raised a great deal. Explained very little."
  },
  {
    id: "voted_out",
    type: "death",
    title: "Voted Out",
    art: "end.voted_out",
    text: [
      { when: { rank: "mayor" },
        say: "The returns come in by ten, and they are not close. You give a speech to half a ballroom. The other half has already gone across town to the winner's party, where the shrimp is better." },
      { when: { rank: { max: "captain" } },
        say: "The precinct votes you out of the only job you had: the voters' trust. Teddy gives your clipboard to a cousin of his who can count, and the block goes back to calling the alderman." },
      "The returns come in by ten, and the party ends early. You thank your volunteers. Mrs. Kowal tells you she voted for the other one, and tells you exactly why, and she is right."
    ],
    epitaph: "The voters remembered. That was the problem."
  },
  {
    id: "bigger_than_the_club",
    type: "betrayal",
    title: "Bigger Than the Club",
    art: "end.bigger_than_the_club",
    text: [
      { when: { rank: "mayor" },
        say: "You are the most popular mayor in forty years, and that is exactly the problem. The Club cannot slate a star it cannot control. They run the comptroller against you in the primary, and the ward bosses deliver for her." },
      { when: { rank: { max: "captain" } },
        say: "The block loves you so much they ask you to run for alderman yourself, without the Club. The Club hears about it before you do. On the next slate your precinct goes to Teddy's nephew." },
      "Everyone in the ward knows your name and nobody at the Club can tell you what to do. The Club does not slate a star it cannot control. They run someone against you in the primary, and they win."
    ],
    epitaph: "Too popular to keep."
  },
  {
    id: "off_the_slate",
    type: "betrayal",
    title: "Off the Slate",
    art: "end.off_the_slate",
    text: [
      { when: { rank: "mayor" },
        say: "The Club meets above the bakery without you and slates a new mayor. You hear the vote was unanimous. In Port Calder, a mayor without the Club is a man with a very nice office until January." },
      { when: { rank: { max: "captain" } },
        say: "Your name is not on the Club's list this spring. Teddy will not say why. The next week you see your clipboard in the hands of a kid from the Fourteenth Ward, who asks very politely whether you used to do this job." },
      "Your name is not on the Club's slate, and in this city that ends a career. Nobody tells you. You find out when the sample ballots come back from the printer, and you read the list twice."
    ],
    epitaph: "Was not on the list."
  },
  {
    id: "the_fall_guy",
    type: "arrest",
    title: "The Fall Guy",
    art: "end.the_fall_guy",
    text: [
      { when: { rank: "mayor" },
        say: "A scandal needs a name, and the Club gives yours. It is a big scandal, so it needs a big name. Kubiak sends a fruit basket to the courthouse, because you would never say his." },
      { when: { rank: { max: "captain" } },
        say: "The ghost payroll in the Ninth Ward needs a name, and Teddy gives yours. You are the only one who ever signed anything. You signed it because he asked you to, as a favor." },
      "A scandal needs a name, and the Club gives yours, because you would never say theirs. They are right. You sit at the defense table and say nothing, and the Club pays your lawyer very promptly."
    ],
    epitaph: "Never said a name. They counted on it."
  },

  // ---- The natural end (tuning.oldAge 76) ----
  {
    id: "emeritus",
    natural: true,
    type: "death",
    title: "Emeritus",
    art: "end.emeritus",
    text: [
      { when: { rank: "mayor" },
        say: "You retire at the top, which nobody in Port Calder has done in living memory. They name the new high school after you. The Club sends a band. Your old precinct turns out to cheer, and votes for the band." },
      "You retire, and they name a school after you, a small one on a street you once had repaved. At the ceremony a girl reads an essay about your life. Most of it is true, and the true parts are the nice ones."
    ],
    epitaph: "They named a school after you."
  },

  // ---- The Volunteer ----
  {
    id: "back_to_school",
    type: "death",
    title: "Back to School",
    art: "end.back_to_school",
    text: [
      "The Club stops calling, and one day you realize you have stopped waiting for it to. You apply to law school. You do very well. Years later you write a paper about machine politics, and it gets one thing completely right."
    ],
    epitaph: "Studied the Club. From a safe distance."
  },
  {
    id: "the_whistle",
    type: "betrayal",
    title: "The Whistle",
    art: "end.the_whistle",
    text: [
      "You hand Delia Lockridge the payroll list with the ghost names on it. It runs on a Sunday, above the fold, with your name in the fourth paragraph. Nobody at the Club speaks to you again. Several people at the Ledger do, very kindly."
    ],
    epitaph: "Blew the whistle. Kept the job of telling the story."
  },

  // ---- The Shop Steward ----
  {
    id: "the_hall_turns",
    type: "death",
    title: "The Hall Turns",
    art: "end.the_hall_turns",
    text: [
      "The local holds its election in the garage on a Sunday, between the buses. A mechanic you trained runs against you and wins by ninety votes. He shakes your hand in front of everyone. Then he takes your parking space."
    ],
    epitaph: "Spoke for the local. The local found a new voice."
  },
  {
    id: "the_pension_fund",
    type: "arrest",
    title: "The Pension Fund",
    art: "end.the_pension_fund",
    text: [
      "The money you moved out of the pension fund was always going back in, after the election, with interest. The auditors arrive before the election. The drivers who trusted you are in the courtroom every day, in their uniforms, not saying anything."
    ],
    epitaph: "Borrowed from the people who trusted him most."
  },

  // ---- The Lawyer ----
  {
    id: "disbarred",
    type: "arrest",
    title: "Disbarred",
    art: "end.disbarred",
    text: [
      "The bar association reads every brief you ever signed for the city and finds the ones that helped your own clients. You lose the license first and the seat second. The firm takes your name off the door before lunch, with a very small screwdriver."
    ],
    epitaph: "Knew every rule. Wrote some of them."
  },
  {
    id: "senior_partner",
    type: "betrayal",
    title: "Senior Partner",
    art: "end.senior_partner",
    text: [
      "Prescott and Vail offer you senior partner, a corner office, and four times your city salary to represent the people you used to regulate. You take it. The Club calls it betrayal. The firm calls it a lateral move."
    ],
    epitaph: "Left public service for the private sector, which paid."
  },

  // ---- The Reporter ----
  {
    id: "back_on_the_beat",
    type: "death",
    title: "Back on the Beat",
    art: "end.back_on_the_beat",
    text: [
      "Nobody writes about you, so nobody votes for you. The Ledger takes you back at a lower salary and gives you the City Hall beat. Your first story is about the alderman who replaced you. It is very fair. It is also very good."
    ],
    epitaph: "Went back to watching. Was better at it."
  },
  {
    id: "the_memoir",
    type: "betrayal",
    title: "The Memoir",
    art: "end.the_memoir",
    text: [
      "You write it all down: the Club, the bakery, the turkeys, the names on the payroll. The book is a bestseller in Port Calder for a year. Nobody at City Hall will be seen buying it. Everybody at City Hall has read it."
    ],
    epitaph: "Got the story. Lost the sources."
    },

  // ---- The Reformer ----
  {
    id: "one_of_them",
    type: "betrayal",
    title: "One of Them",
    art: "end.one_of_them",
    text: [
      "The Club gives you a key to the room above the bakery. You use it. One morning you see Gloria Ashby at the back of the council chamber, filing an ethics bill with your name in it. She does not look surprised."
    ],
    epitaph: "Ran against the Club. Ran it, in the end."
  },
  {
    id: "the_reform_slate",
    type: "death",
    title: "The Reform Slate",
    art: "end.the_reform_slate",
    text: [
      "You run a full slate against the Club, a reformer in every ward. On election night the Club wins forty-nine of fifty. The fiftieth is yours, by eleven votes, and the Club spends four years making sure you never win anything again."
    ],
    epitaph: "Tried to beat the Club everywhere at once."
  },

  // ---- The Pastor ----
  {
    id: "the_collection_plate",
    type: "arrest",
    title: "The Collection Plate",
    art: "end.the_collection_plate",
    text: [
      "The roof fund paid for a roof, and a car, and a house on the lake, and three aldermen's campaigns. The agents come on a Sunday, after the service. They wait politely in the back until the last hymn is over."
    ],
    epitaph: "Passed the plate. Kept the change."
  },
  {
    id: "the_sermon",
    type: "betrayal",
    title: "The Sermon",
    art: "end.the_sermon",
    text: [
      "On the Sunday before the election you preach about the Club by name: the bakery, the envelopes, the names on the payroll. The congregation votes for the other slate. You never hold office again. The church has never been so full."
    ],
    epitaph: "Preached one sermon too true to forgive."
    },

  // ---- The federal case (Halvorsen) ----
  {
    id: "found_out",
    type: "death",
    title: "Found Out",
    art: "end.found_out",
    text: [
      "One more month was one month too many. Somebody at the Club finds the tape recorder in your coat at the spring dinner. Nobody says a word. You are simply never invited anywhere again, by anyone, and your name comes off every slate in the city by Monday."
    ],
    epitaph: "Stayed one more month."
  },
  {
    id: "government_witness",
    type: "betrayal",
    title: "Government Witness",
    art: "end.government_witness",
    text: [
      "Nine days on the stand. Fourteen convictions, the Chairman's among them. A plea to one count, a suspended sentence, and an apartment in a city where nobody has heard of the Fifth Street Club. Every election night you read the Port Calder results online, ward by ward."
    ],
    epitaph: "Told them everything, in order."
  },
  {
    id: "indicted_anyway",
    type: "arrest",
    title: "Indicted Anyway",
    art: "end.indicted_anyway",
    text: [
      "Ruth Halvorsen builds the case without you, which takes her eleven months and costs you everything. The indictment is sixty pages. Your name is on the first one. The Club pays for your lawyer, which is how you know it has already decided what you will say."
    ],
    epitaph: "Gave the government nothing. It took the rest."
  },
  {
    id: "contempt_of_court",
    type: "arrest",
    title: "Contempt of Court",
    art: "end.contempt_of_court",
    text: [
      "The judge gives you until the grand jury's term ends, eighteen months, in the federal jail across from City Hall. From your window you can see your old office. Every week the Club sends a fruit basket, and every week you do not answer the question."
    ],
    epitaph: "Never said a word. Served eighteen months for it."
    },

  // ---- The waterfront deal (Benedetto) ----
  {
    id: "the_pier",
    type: "death",
    title: "The Pier",
    art: "end.the_pier",
    text: [
      "The story runs on a Sunday with a photograph of the leaning tower and a photograph of your signature. Nobody was hurt, which is luck, and everybody knows it was luck. You finish your term. Nobody asks you to run again, and you do not ask."
    ],
    epitaph: "Signed the one paper that mattered."
  },
  {
    id: "waterfront_property",
    type: "betrayal",
    title: "Waterfront Property",
    art: "end.waterfront_property",
    text: [
      "You run Sal Benedetto's company from the top floor of the tallest tower, with a view of City Hall. You know every alderman by first name, and what each one wants. The Club calls you a traitor at dinner, and calls you for jobs at breakfast."
    ],
    epitaph: "Built the skyline. Sold the city the view."
  },
  {
    id: "count_seven",
    type: "arrest",
    title: "Count Seven",
    art: "end.count_seven",
    text: [
      "The indictment has nine counts. Count seven is the boat. The jury takes four hours and asks to see the photograph of the boat twice. Your brother-in-law testifies for the government. He gets to keep the boat."
    ],
    epitaph: "Called it a gift. The jury called it count seven."
    },

  // ---- The reform war (Gloria Ashby) ----
  {
    id: "the_reform_ticket",
    type: "betrayal",
    title: "The Reform Ticket",
    art: "end.the_reform_ticket",
    text: [
      "You run on Gloria Ashby's ticket and lose, both of you, by six points. The Club takes your ward, your committee, and your parking space. Gloria opens a storefront office on Gantry Street the next morning, and hangs your name on the door next to hers."
    ],
    epitaph: "Left the Club in daylight, on the City Hall steps."
  },
  {
    id: "the_dirty_trick",
    type: "arrest",
    title: "The Dirty Trick",
    art: "end.the_dirty_trick",
    text: [
      "The elections board sends the nursing home ballots to the state's attorney. It is a small crime, as crimes go, and a very good photograph: a candidate in handcuffs outside a nursing home. Gloria Ashby wins your ward in a special election that spring."
    ],
    epitaph: "Won the nursing home. Lost everything else."
  },
  {
    id: "clean_hands",
    type: "death",
    title: "Clean Hands",
    art: "end.clean_hands",
    text: [
      "You lose the ward by two hundred votes to a man the Club found, who promises turkeys. Gloria Ashby comes to your concession. She says you were the most honest person ever to hold the office. You both know that is why you lost it."
    ],
    epitaph: "Kept every promise but the turkeys."
  },

  // ---- The chair ----
  {
    id: "the_statehouse",
    type: "betrayal",
    title: "The Statehouse",
    art: "end.the_statehouse",
    text: [
      "You run for governor without the Club and win, narrowly, everywhere but Port Calder. From the capital you send the city everything it asks for, through the front door. The Club sends nothing back, and keeps your portrait off the wall at City Hall."
    ],
    epitaph: "Outgrew the city. The city noticed."
  },
  {
    id: "the_chairman",
    type: "betrayal",
    title: "The Chairman",
    art: "end.the_chairman",
    text: [
      "You leave the Mayor's office for a room above a bakery with no sign on the door. Mayors come and go. Every one of them climbs the stairs in the first week, and sits in the chair across the table from you, and asks what the Club would like."
    ],
    epitaph: "Gave up the city to run the people who run it."
  }
]);
