// Endings (DESIGN.md 22.2 and 22.6). The eight meter endings, then two per origin.
// Text is a list of variants: conditional entries first, then the default.
// Names are written out here. Ending text does not use template tokens.
Game.pack("cartel").endings([
  // ---- Meter endings ----
  {
    id: "too_quiet",
    type: "betrayal",
    title: "Too Quiet",
    art: "end.too_quiet",
    text: [
      { when: { rank: "patron" },
        say: "Two years without a seizure, an arrest, or a single reporter. The Partners decide that peace that good has to be bought from somebody, and that you must be the one selling. They hold the meeting in your own dining room." },
      { when: { rank: { max: "runner" } },
        say: "Every other runner on the coast has lost a load to the navy at least once. You never have. Tavo asks who you're selling to, and he asks it gently, which is how you know he has already been told the answer." },
      "No seizures. No arrests. Not one checkpoint that keeps you longer than a minute. The Company does the arithmetic, decides you are selling to somebody else, and sends two men to ask you about it on a fishing trip."
    ],
    epitaph: "Never troubled the law. The law sent flowers."
  },
  {
    id: "extradited",
    type: "arrest",
    title: "Extradited",
    art: "end.extradited",
    text: [
      { when: { rank: "patron" },
        say: "A helicopter lands on the ranch at dawn. By lunch you're on a plane north with a blanket over your handcuffs, and by dinner a man on American television is saying your name wrong with great satisfaction." },
      { when: { rank: { max: "runner" } },
        say: "They come for you at dawn, which seems like a lot of effort for somebody so small. On the plane north you work out why: somebody bigger traded your name for a better cell." },
      "A helicopter at dawn, a plane north, and a courtroom where nobody speaks your language slowly. The interpreter is very good. She makes the sentence sound almost reasonable."
    ],
    epitaph: "Learned the language during the trial."
  },
  {
    id: "lost_load",
    type: "death",
    title: "Lost Load",
    art: "end.lost_load",
    text: [
      { when: { rank: "patron" },
        say: "Three boats go missing in one week, all of them on your word. The Partners don't believe in weather, or in coincidence, or in you. They're very courteous about the arrangements." },
      { when: { rank: { max: "runner" } },
        say: "The boat went out on your word and didn't come back. You tell Tavo it was the weather. He nods, and says he believes you, and lets you ride in the front seat on the way out to the salt flats." },
      "A boat went missing on your word. You explain about the storm, and the navy, and the captain who drank. The Company listens to all of it. The Company does not believe in bad weather."
    ],
    epitaph: "The storm was real. Nobody checked."
  },
  {
    id: "too_much_money",
    type: "arrest",
    title: "Too Much Money",
    art: "end.too_much_money",
    text: [
      { when: { rank: "patron" },
        say: "You own three hotels, a soccer team, and most of a bank. A bank in another country you've never visited reports a deposit you never made yourself. Forty thousand pages later, the deposit is what they convict you on." },
      { when: { rank: { max: "runner" } },
        say: "A runner with a new truck, a new roof on your mother's house, and a gold watch with the price still on it. The federal police don't need informants for that. They just need to drive past." },
      "The cash outgrows the town. A bank in another country reports you for a deposit you never made yourself, and an auditor with very clean shoes follows the money all the way down the coast to your door."
    ],
    epitaph: "Counted by machine. Sentenced by hand."
  },
  {
    id: "soft",
    type: "death",
    title: "Soft",
    art: "end.soft",
    text: [
      { when: { rank: "patron" },
        say: "One of your own plaza bosses keeps a payment and tells people at a wedding. You let it go, for the sake of the wedding. Nobody lets the next one go. They're your men, and they're just being practical." },
      { when: { rank: { max: "runner" } },
        say: "A kid off the corners takes your radio in front of the whole street, and you let him. The second one who tries it brings friends. Nobody on the street watches, which is how the street watches." },
      "Somebody tests you in public, and you let it pass. The second test is quieter and comes at night. The radio host reads your name on Friday, between a fisherman and a nurse."
    ],
    epitaph: "Let one thing slide. Only one."
  },
  {
    id: "a_legend",
    type: "betrayal",
    title: "A Legend",
    art: "end.a_legend",
    text: [
      { when: { rank: "patron" },
        say: "There are three songs about you now, and the newest one says you're the real power on the coast. The Partners have heard it. They agree, and they decide the coast can do with less power." },
      { when: { rank: { max: "runner" } },
        say: "A band at a quinceañera sings a song about a runner who can't be caught. Everyone knows who it means. Don Evaristo has never had a song, and he asks Tavo who wrote it, and then who it's about." },
      "They sing songs about you on the radio, with your name in the chorus. The Patrón does not like songs he is not in. He has the band in for lunch, and afterwards he has you in."
    ],
    epitaph: "Three verses and a chorus. No bridge."
  },
  {
    id: "cut_loose",
    type: "betrayal",
    title: "Cut Loose",
    art: "end.cut_loose",
    text: [
      { when: { rank: "patron" },
        say: "The Partners stop sending loads. Then the plaza bosses stop calling. Then your bodyguards ask for a week off, all of them, the same week. On Thursday somebody else's men come up the drive." },
      { when: { rank: { max: "runner" } },
        say: "Tavo stops paging you. Nobody hands you a radio. A truck you've never seen parks outside your mother's house every night for a week, and on the eighth night it doesn't just park." },
      "Your pager stops going off, then your bodyguards stop coming, then somebody else comes. He is polite. He waits until you have finished your coffee."
    ],
    epitaph: "Nobody called. That was the call."
  },
  {
    id: "took_the_fall",
    type: "arrest",
    title: "Took the Fall",
    art: "end.took_the_fall",
    text: [
      { when: { rank: "patron" },
        say: "The Americans want a Patrón for the cameras, and the Partners want peace. You're the price of both. They give you a good lawyer and a better speech, and you read it from the steps of the courthouse." },
      { when: { rank: { max: "runner" } },
        say: "The navy seizes two tons and needs a name for the newspaper. The Company is proud of how loyal you are, and gives yours. Tavo promises to look after your mother. He does, for about a year." },
      "A seizure needs a name, and yours is the one the Company is proud to give. They pay your lawyer, send your family an envelope every month, and stop sending it in the fourth year."
    ],
    epitaph: "Loyal to the end, which came early."
  },

  // ---- The Lookout ----
  {
    id: "just_a_kid",
    type: "death",
    title: "Just a Kid",
    art: "end.just_a_kid",
    text: "You're a kid with a radio, and nobody is afraid of a kid with a radio. The Tailor's men come up the stairs to your rooftop one afternoon and take the radio. Then they take the rooftop. Nobody tells your mother for two days.",
    epitaph: "Eighteen. Saw everything coming but that."
  },
  {
    id: "what_the_roof_saw",
    type: "death",
    title: "What the Roof Saw",
    art: "end.what_the_roof_saw",
    text: "You told the Company what you saw from the roof: Captain Ruelas, the Tailor's man, and an envelope, on a Tuesday. The Company thanks you. The Captain hears who saw it by Wednesday. You're good at noticing. You didn't notice that.",
    epitaph: "Good eyes. Bad timing."
  },

  // ---- The Fisherman ----
  {
    id: "behind_on_both",
    type: "death",
    title: "Behind on Both",
    art: "end.behind_on_both",
    text: "You owed the bank and you owed the Company. The bank took the boat, in writing, with a stamp. The Company took the rest, without writing anything down. Your wife sells the nets to a cousin in Barra Chica, and keeps the name of the boat.",
    epitaph: "Paid the bank first. Wrong order."
  },
  {
    id: "registered_owner",
    type: "arrest",
    title: "Registered Owner",
    art: "end.registered_owner",
    text: "The navy is waiting at the reef, exactly where the Company said they wouldn't be. Two tons in the hold, and one name on the registration: yours, in your own handwriting, from the year you were proud of the boat.",
    epitaph: "The boat is in a navy yard, with the old name still painted on."
  },

  // ---- The Chemist ----
  {
    id: "the_lab",
    type: "arrest",
    title: "The Lab",
    art: "end.the_lab",
    text: "The federal police find the back room by the smell, the way you always said someone would. You're wearing a lab coat when they come in. The photograph in the newspaper makes you look like a dentist who has made a very bad decision.",
    epitaph: "Precise to the last gram. Off by one landlord."
  },
  {
    id: "free_agent",
    type: "betrayal",
    title: "Free Agent",
    art: "end.free_agent",
    text: "The Tailor paid double, and gave you a house with a view of the water. You enjoyed the view for eleven days. The Company found you on the twelfth, and asked you, very politely, to test one last batch for them. It wasn't cut with anything.",
    epitaph: "Worth more to the other side. For eleven days."
  },

  // ---- The Cop ----
  {
    id: "badge_and_envelope",
    type: "betrayal",
    title: "Badge and Envelope",
    art: "end.badge_and_envelope",
    text: "The Company stops believing you're theirs and starts remembering you're a cop. They don't take your badge. They take you, on the way home, in your own patrol car, and leave the badge on the seat where it can be found.",
    epitaph: "Served nine years. Paid for all of them."
  },
  {
    id: "honest_arrest",
    type: "death",
    title: "Honest Arrest",
    art: "end.honest_arrest",
    text: "You make one honest arrest in your life, and you make it on the right man. The paperwork is perfect. He's out in four days, and you're buried in nine, with the whole station in uniform and nobody from the station looking anyone in the eye.",
    epitaph: "One arrest. It held."
  },

  // ---- Story endings: the agent ----
  {
    id: "burned_on_the_coast",
    type: "death",
    title: "Burned on the Coast",
    art: "end.burned_on_the_coast",
    text: "One more week was one week too many. They find the wire in a drawer you thought nobody opened. Whitcomb comes to the funeral in sunglasses, sits at the back, and leaves before the priest has finished, because she knows whose men are standing at the door.",
    epitaph: "Stayed one more week."
  },
  {
    id: "protected_witness",
    type: "betrayal",
    title: "Protected Witness",
    art: "end.protected_witness",
    text: "Nine days on the stand. Twenty-two convictions. A new name, a house in a town up north where it snows in April, and a job at a lumberyard. Every Friday you tune the radio to a station that can't reach that far, and listen to the static anyway.",
    epitaph: "Lives somewhere cold, under somebody else's name."
  },
  {
    id: "left_at_the_border",
    type: "arrest",
    title: "Left at the Border",
    art: "end.left_at_the_border",
    text: "The agency stops protecting what it can't use. Whitcomb signs the paper herself, and drives you north herself, and hands you over at the border herself. “I did like you,” she says. The marshals on the other side have never heard of you, and don't care.",
    epitaph: "Too useful to arrest. Then not."
  },

  // ---- Story endings: the journalist ----
  {
    id: "the_source",
    type: "death",
    title: "The Source",
    art: "end.the_source",
    text: "You help Tavo go through the list, one name at a time, and you're very convincing. He gets to yours last. He already knows. He was only waiting to see how you'd do it. Rosa Velarde reads your name the next Friday, and pauses after it for a long time.",
    epitaph: "Told the truth once, on the radio, without a name."
  },
  {
    id: "fridays_name",
    type: "death",
    title: "Friday's Name",
    art: "end.fridays_name",
    text: "The car waits until the show is over, and you're standing in the doorway, so they take you instead of her. It isn't what anyone planned. The next Friday, Rosa Velarde reads the list as always. She reads yours first.",
    epitaph: "Stood in a doorway. Once was enough."
  },
  {
    id: "dead_air",
    type: "arrest",
    title: "Dead Air",
    art: "end.dead_air",
    text: "You cut the power, and the whole block goes dark, and every house on the coast hears the radios die at once. The silence does what the station never could. A fisherman walks into the federal building in the capital with your name, and four more people follow him in.",
    epitaph: "Silenced one voice. Started the rest."
  },

  // ---- Story endings: the Tailor's war ----
  {
    id: "the_handshake",
    type: "death",
    title: "The Handshake",
    art: "end.the_handshake",
    text: "The coffee is very good, and the Tailor talks about his grandchildren, and the boat behind the point is only a fishing boat after all. It's the man who brought the oranges. Father Anselmo does both funerals, as he promised. Yours and the Tailor's, a month later.",
    epitaph: "Kept his word. The other man had a different one."
  },
  {
    id: "the_wedding",
    type: "arrest",
    title: "The Wedding",
    art: "end.the_wedding",
    text: "It works. Then a cousin's camcorder footage reaches the capital, and the capital decides that the coast needs a lesson. Soldiers, not police. They find you in a week. The Company doesn't hide you, because the Company has also seen the tape.",
    epitaph: "Won the war at a wedding. Lost everything else there."
  },
  {
    id: "the_coast_road",
    type: "betrayal",
    title: "The Coast Road",
    art: "end.the_coast_road",
    text: "The coast road is yours, every checkpoint and every driver, and the Partners have just watched you take it from a whole company. They do the arithmetic on what you could take from them. On Sunday at the ranch, the coffee is from the same thermos the Tailor used to carry.",
    epitaph: "Won the road. That was the problem."
  },

  // ---- The Pilot ----
  {
    id: "forced_down",
    type: "arrest",
    title: "Forced Down",
    art: "end.forced_down",
    text: "An American jet appears off your wingtip somewhere over the water and stays there, close enough to see the pilot chewing gum. He points down. You land where he points, on a military field, and a man in a windbreaker is already walking toward the plane with a clipboard.",
    epitaph: "Landed exactly where told. For once."
  },
  {
    id: "over_the_weight",
    type: "death",
    title: "Over the Weight",
    art: "end.over_the_weight",
    text: "The strip is short, the night is hot, and the load is a fifth over what the plane can lift. You knew all three. The plane clears the trees at the end of the field by about the height of a man. Not quite the height of a tall one.",
    epitaph: "Knew the numbers. Flew anyway."
  },

  // ---- The Daughter ----
  {
    id: "polite",
    type: "betrayal",
    title: "Polite",
    art: "end.polite",
    text: "Everyone was polite to the end. The Partners send your father's old driver for you, and he holds the door, and calls you señorita, and drives you to a ranch you've never seen, where the men waiting are also very polite.",
    epitaph: "Treated with courtesy to the last."
  },
  {
    id: "your_fathers_daughter",
    type: "death",
    title: "Your Father's Daughter",
    art: "end.your_fathers_daughter",
    text: "You did what he'd have done, exactly as he'd have done it, and his old enemies answered you exactly as they'd have answered him. At the funeral the Partners say you were very like him. They mean it as a compliment, mostly.",
    epitaph: "Her father's daughter, to the end."
  },

  // ---- Story endings: the coast ----
  {
    id: "in_the_hammock",
    natural: true,
    type: "death",
    title: "In the Hammock",
    art: "end.in_the_hammock",
    text: "You die in a hammock on your own porch, at seventy-something, in the afternoon, with the radio on and a cold drink going warm in your hand. Nobody on the coast can remember the last time that happened to anyone in this line of work.",
    epitaph: "Died in the shade. Nobody believed it."
  },
  {
    id: "the_partners_vote",
    type: "betrayal",
    title: "The Partners Vote",
    art: "end.the_partners_vote",
    text: "The Partners hold a vote without you, at a ranch you paid for. It's unanimous, which has never happened before. The vote is about whether the Company needs a Patrón at all. The answer isn't yet, and certainly not you.",
    epitaph: "Five votes to none. The first unanimous one."
  },
  {
    id: "north_by_freighter",
    type: "arrest",
    title: "North by Freighter",
    art: "end.north_by_freighter",
    text: "You go north yourself, on a freighter, to meet Mrs. Dunleavy in Port Calder and settle the price face to face. The meeting is in a warehouse on the docks. The federal government has been sitting in that warehouse for a year, with a coffee machine.",
    epitaph: "Went north once. That was the mistake."
  }
]);
