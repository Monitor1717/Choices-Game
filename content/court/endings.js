// Endings (DESIGN.md 25.2 and 25.6). The eight meter endings, the natural end, then
// two per origin. Text is a list of variants: conditional entries first, then the default.
// Names are written out here. Ending text does not use template tokens.
Game.pack("court").endings([
  // ---- Meter endings ----
  {
    id: "banished",
    type: "betrayal",
    title: "Banished",
    art: "end.banished",
    text: [
      { when: { rank: "chancellor" },
        say: "The Queen thanks you for your years of service in a letter you are not allowed to answer. The seals go to Lord Vell's nephew. You are sent to your estates for your health, and your health, the letter says, will not improve." },
      { when: { rank: { max: "courtier" } },
        say: "Nobody tells you anything. Your room is given to a cousin of somebody's, your name is left off the list for the long table, and a groom loads your one trunk onto a cart going home. Nobody writes to recall you, because nobody remembers to." },
      "The Queen stops seeing you, and then the court stops seeing you, which takes about a week. A letter arrives with her seal: you are to rest at your estates for your health. You rest there for thirty years. The recall never comes."
    ],
    epitaph: "Sent away for the country air."
  },
  {
    id: "the_favorite",
    type: "death",
    title: "The Favorite",
    art: "end.the_favorite",
    text: [
      { when: { rank: "chancellor" },
        say: "The Queen will see no one but you, and sign nothing you haven't read. That makes you the last door to the throne, and somebody decides to remove the door. You fall down the great stair one winter night. Everyone agrees the steps were icy." },
      { when: { rank: { max: "courtier" } },
        say: "The Queen calls for you every evening to read to her, and the court notices before you do. One night a hand in the dark gallery pushes you down the water stairs. The river is cold, and nobody heard a thing." },
      "You are so close to the Queen that nobody can reach her except through you. One night, on the back stairs, somebody reaches through you. The coroner says you missed your footing. The Queen wears black for a week, then for a day."
    ],
    epitaph: "Stood too near the throne."
  },
  {
    id: "the_debtors_tower",
    type: "arrest",
    title: "The Debtors' Tower",
    art: "end.the_debtors_tower",
    text: [
      { when: { rank: "chancellor" },
        say: "The Lord Chancellor of Ardell owes more than the treasury, and the creditors meet in Master Fenn's parlor to agree on it. The bailiffs come for you during a council meeting. You walk out between them, still holding the seals." },
      { when: { rank: { max: "courtier" } },
        say: "The tailor, the glover, the wine merchant, and the man who rents you a horse all come on the same morning. They have agreed among themselves. The bailiffs take you to the tower by the river, where the rooms are cheap and the door locks from outside." },
      "Your creditors meet one evening at Master Fenn's, compare their papers, and find they own you between them. The bailiffs come at dawn. The Debtors' Tower has a view of the palace, so you can watch the lanterns go on without you."
    ],
    epitaph: "Owed everybody. Paid nobody."
  },
  {
    id: "attainted",
    type: "arrest",
    title: "Attainted",
    art: "end.attainted",
    text: [
      { when: { rank: "chancellor" },
        say: "The treasury is bare and the Lord Chancellor's coffers are full, and the Assembly does the arithmetic aloud. A bill of attainder passes in an afternoon. Your lands, your house, and your plate go to the Crown. You go to the cells under the Guard tower." },
      { when: { rank: { max: "courtier" } },
        say: "You are richer than anyone your age has a right to be, and the Crown needs money. A clerk finds a charge that fits, treasonable words at a dinner nobody remembers. Your purse goes to the treasury. You go to the cells to think about what you said." },
      "The Crown needs money, and you have a great deal of it. By spring the Assembly has found you guilty of something, in your absence, by a large majority. Your estates are seized for the treasury. The bailiffs leave you the clothes you stand in."
    ],
    epitaph: "Too rich to be innocent."
  },
  {
    id: "pistols_at_dawn",
    type: "death",
    title: "Pistols at Dawn",
    art: "end.pistols_at_dawn",
    text: [
      { when: { rank: "chancellor" },
        say: "A young lord you ruined calls you out in front of the whole council. The Lord Chancellor cannot refuse, and the Lord Chancellor cannot find a second. You stand alone in the yew walk at dawn. Your opponent has been practicing." },
      { when: { rank: { max: "courtier" } },
        say: "Someone insults you at the card table, loudly, so you will have to answer. You ask five friends to be your second. All five are busy. You go to the meadow by the river alone, and only one of you walks back." },
      "You are challenged over a word at supper, and you go around the court asking for a second. Nobody owes you enough. At dawn you stand in the wet grass with no friend beside you, and the surgeon who came for the other man has nothing to do for you."
    ],
    epitaph: "Nobody would hold the coat."
  },
  {
    id: "the_plot",
    type: "betrayal",
    title: "The Plot",
    art: "end.the_plot",
    text: [
      { when: { rank: "chancellor" },
        say: "Your faction is the largest at court, and it is tired of waiting for the Queen to die. They draw up a plan, and a list of the new council, and your name heads it. Captain Varga reads the list aloud in the council chamber, starting at the top." },
      { when: { rank: { max: "courtier" } },
        say: "Your friends have big plans and need a name that sounds honest, so they sign yours first on a letter to the Prince. A footman sells the letter to the Guard. You are arrested in your nightshirt, for a plot you heard about on the way to the cells." },
      "Your friends are many and impatient, and they meet at night to discuss the succession. They sign their letter with your name at the top, because it looks best there. The Guard comes for the first name on the list."
    ],
    epitaph: "Signed first. Asked last."
  },
  {
    id: "the_song",
    type: "betrayal",
    title: "The Song",
    art: "end.the_song",
    text: [
      { when: { rank: "chancellor" },
        say: "The ballad about the Lord Chancellor has eleven verses, and the worst one is true. It's sung under the palace windows every night. The Queen hears it from her bedroom, and asks for your seals back in the morning, so she can sleep." },
      { when: { rank: { max: "courtier" } },
        say: "Somebody writes a song about you, a short one with a rude rhyme on your name. By the end of the month the stable boys sing it. No door at court opens to you again, because whoever opened it would be in the second verse." },
      "There is a ballad about you, and it's very catchy. Every tavern in the city sings it, and then the pages sing it in the palace corridors. No one at court will be seen with you. You leave for the country with the chorus following the carriage."
    ],
    epitaph: "Rhymed with something rude."
  },
  {
    id: "the_peoples_darling",
    type: "death",
    title: "The People's Darling",
    art: "end.the_peoples_darling",
    text: [
      { when: { rank: "chancellor" },
        say: "The city cheers the Lord Chancellor louder than the Queen, and somebody counts the cheers. A dish at supper tastes of almonds. The physicians agree it was the fish, and the crowd that follows your coffin is the biggest anyone has seen." },
      { when: { rank: { max: "courtier" } },
        say: "The crowds in the market know your name, and throw flowers at your horse. A Crown that has to buy its cheers cannot allow free ones. You eat something at a banquet and are dead by morning. The fish, everyone says." },
      "The people love you, and sing about you in the good way, and line the road when you ride out. The Crown cannot have a second sun. You are taken ill after supper, and the physicians blame the fish, and the city wears ribbons for a month."
    ],
    epitaph: "Loved by the wrong crowd."
  },

  // ---- The natural end ----
  {
    id: "a_quiet_estate",
    natural: true,
    type: "death",
    title: "A Quiet Estate",
    art: "end.a_quiet_estate",
    text: [
      { when: { rank: "chancellor" },
        say: "You hand back the seals and go home to the country with a pension, a title, and a portrait the Queen had painted of you. Letters from court arrive every week. You leave them sealed on the hall table, where the dog sleeps beside them." },
      "A house in the country, a dog that follows you through the orchard, and letters from court you no longer open. You die at a great age, asleep in the orchard chair. At the Lantern Court, somebody lights a lamp for you, and nobody asks who it's for."
    ],
    epitaph: "Left the court. Kept the dog."
  },

  // ---- The Page ----
  {
    id: "sent_home",
    type: "betrayal",
    title: "Sent Home",
    art: "end.sent_home",
    text: [
      "Your coat is worn through and your family stopped sending money a year ago. Lady Sabine gives you a crown and a kind word, and a seat on the carrier's cart home. Your mother meets you at the gate. The court forgets you by the next lantern lighting."
    ],
    epitaph: "Too poor to stay."
  },
  {
    id: "the_back_stairs",
    type: "death",
    title: "The Back Stairs",
    art: "end.the_back_stairs",
    text: [
      "You heard too much through too many doors, and somebody finally noticed who was standing behind them. A page is found at the foot of the back stairs one morning, very still. The steward has the stairs scrubbed before breakfast."
    ],
    epitaph: "Heard everything. Said one thing."
  },

  // ---- The Second Son ----
  {
    id: "the_spare",
    type: "betrayal",
    title: "The Spare",
    art: "end.the_spare",
    text: [
      "Nobody at court needs a second son with no friends. Your father buys you a commission in a garrison on the Morrow border, where the officers play cards and the wind never stops. You write home every month. Your brother answers at midwinter."
    ],
    epitaph: "Not needed at home. Not needed here."
  },
  {
    id: "the_heir_after_all",
    type: "arrest",
    title: "The Heir After All",
    art: "end.the_heir_after_all",
    text: [
      "Your brother is dead, and the house, the land, and the title are yours, and the coroner wants to know what you sent him in that last basket from court. The Guard comes for you at your own front door. The title goes to a cousin."
    ],
    epitaph: "Inherited everything. Kept nothing."
  },

  // ---- The Physician ----
  {
    id: "the_quack",
    type: "betrayal",
    title: "The Quack",
    art: "end.the_quack",
    text: [
      "Nobody at court will be bled by you anymore. The Household gives your post to a younger doctor with a Morrow diploma. You end up selling tonics from a cart at country fairs, and they work about as well as anything at court did."
    ],
    epitaph: "Cured nobody. Blamed for everything."
  },
  {
    id: "the_wrong_dose",
    type: "arrest",
    title: "The Wrong Dose",
    art: "end.the_wrong_dose",
    text: [
      "A lord dies after taking your physic, and a lady swears you sold her the powder that did it. Your bottles are seized and tasted by a man who tastes for the Guard. You are tried for murder, and the court has long been curious what was in your bag."
    ],
    epitaph: "Knew what everyone was dying of."
  },

  // ---- The Merchant's Daughter ----
  {
    id: "the_counting_house",
    type: "betrayal",
    title: "The Counting House",
    art: "end.the_counting_house",
    text: [
      "The Queen has forgotten your name, and your father has stopped paying for the privilege. He brings you home to the counting house in a hired coach. You run his books better than anyone ever has. Nobody at court ever asks after you."
    ],
    epitaph: "Better at sums than at court."
  },
  {
    id: "the_ledger",
    type: "arrest",
    title: "The Ledger",
    art: "end.the_ledger",
    text: [
      "The customs men find your father's second ledger, the true one, with every bale of Morrow wool that came in under the court's seal, and your name on every page. They arrest you both on the same morning, at different addresses."
    ],
    epitaph: "Kept the books. Both sets."
  },
  {
    id: "the_recall",
    type: "betrayal",
    title: "The Recall",
    art: "end.the_recall",
    text: [
      "The Queen no longer has a use for a man from Morrow, or a woman, and Morrow still wants its deserter. You are handed over at the middle of the river bridge, in a trade for two fishing grounds. The court calls it a fair price."
    ],
    epitaph: "Stayed once. Sent back for fish."
  },
  {
    id: "two_masters",
    type: "arrest",
    title: "Two Masters",
    art: "end.two_masters",
    text: [
      "Captain Varga finds your old cipher in the wainscot, and the toll minute in it, in your hand. You are tried for treason by Ardell and condemned in absence by Morrow, the only verdict both kingdoms have ever agreed on."
    ],
    epitaph: "Served two crowns. Both sent the bill."
  },
  {
    id: "your_fathers_friends",
    type: "betrayal",
    title: "Your Father's Friends",
    art: "end.your_fathers_friends",
    text: [
      "Your name grows bright enough that your father's old friends can see it from the country. They declare for you, without asking, at a dinner with too many toasts. The Queen can't prove you knew, and doesn't need to. You leave for exile in the morning."
    ],
    epitaph: "Too famous for a traitor's child."
  },
  {
    id: "the_old_warrant",
    type: "arrest",
    title: "The Old Warrant",
    art: "end.the_old_warrant",
    text: [
      "Lord Vell fills in your father's old warrant with your name, in the same neat hand, and Captain Varga serves it at dawn. You are lodged in the same cell your father had. Someone has scratched his initials by the window."
    ],
    epitaph: "Carried one letter. Signed for by Vell."
  },
  {
    id: "the_kingmaker",
    type: "betrayal",
    title: "The Kingmaker",
    art: "end.the_kingmaker",
    text: [
      "You held the door, and Ansel is King. He makes you Lord Chancellor the same week, and sends you abroad as his envoy the next, because you know exactly how he got the crown. You never come home. The posting is very comfortable."
    ],
    epitaph: "Made a king. He remembered how."
  },
  {
    id: "the_failed_rising",
    type: "arrest",
    title: "The Failed Rising",
    art: "end.the_failed_rising",
    text: [
      "The rising is over by noon, and the Prince's friends are listed by evening. Your toast is on the list, and your letter to Morrow is read aloud at the trial. The Queen spares her son. She doesn't spare his friends."
    ],
    epitaph: "Drank to the wrong king."
  },
  {
    id: "the_queens_shield",
    type: "death",
    title: "The Queen's Shield",
    art: "end.the_queens_shield",
    text: [
      "The Prince is sent to the frontier, and the Queen keeps you closest of all. You taste her wine and sleep across her door. When the knife comes for her, on a spring night, it finds you first. She has you buried in the chapel, near her."
    ],
    epitaph: "Stood between a queen and her son."
  },
  {
    id: "in_the_way",
    type: "betrayal",
    title: "In the Way",
    art: "end.in_the_way",
    text: [
      "The Prince learns you had his letter, and the Queen learns you burned it. Neither can trust you now, and the court can smell it. You are offered a post in the far north, and you take it before someone offers something worse."
    ],
    epitaph: "Saved the Prince. Lost the room."
  },
  {
    id: "the_river_wedding",
    type: "betrayal",
    title: "The River Wedding",
    art: "end.the_river_wedding",
    text: [
      "The Queen marries Morrow's prince, and the two crowns become one, slowly, then quickly. You are made a count of Morrow for your trouble. In Ardell they call you the one who sold the river, and they say it to your face."
    ],
    epitaph: "Sold a river. Got a title."
  },
  {
    id: "the_broken_match",
    type: "death",
    title: "The Broken Match",
    art: "end.the_broken_match",
    text: [
      "The Queen walks out of her own wedding, and Morrow takes it as an insult to its prince. The ships come up the river by summer. You are given a regiment to defend the forts you kept, and you defend them, briefly."
    ],
    epitaph: "Said no at the altar."
  },
  {
    id: "the_other_bride",
    type: "betrayal",
    title: "The Other Bride",
    art: "end.the_other_bride",
    text: [
      "The match is over in an hour, and the Queen is spared a bigamist. She cannot forgive the one who showed her. You are sent to manage a royal forest a long way from court, with full pay, and orders not to come back."
    ],
    epitaph: "Saved her from a husband. Never forgiven."
  },
  {
    id: "the_dowry",
    type: "arrest",
    title: "The Dowry",
    art: "end.the_dowry",
    text: [
      "Morrow's clerks find the wine cask, and the wine cask finds you. The dowry was a gift between crowns, and stealing from it is treason in both. You are tried in Ardell and condemned in Morrow, which saves on paper."
    ],
    epitaph: "Skimmed a queen's wedding."
  },
  {
    id: "the_tasters_chair",
    type: "death",
    title: "The Taster's Chair",
    art: "end.the_tasters_chair",
    text: [
      "The poisoner hangs, and the grateful Queen makes you Taster-General, a great honor. You eat first at every meal for the rest of your life. Nobody at court asks your advice again, and you grow very old, very careful, and very fat."
    ],
    epitaph: "Ate first at every meal."
  },
  {
    id: "the_fish_course",
    type: "death",
    title: "The Fish Course",
    art: "end.the_fish_course",
    text: [
      "You kept the poisoner's secret, and for a season nobody at court could touch you. Then you dine at her cousin's house, and the fish is excellent. Lady Sabine attends the funeral, and eats nothing at the meal after."
    ],
    epitaph: "Knew who served it. Ate it anyway."
  },
  {
    id: "the_wrong_cook",
    type: "betrayal",
    title: "The Wrong Cook",
    art: "end.the_wrong_cook",
    text: [
      "The cook hangs, and two days later another lord dies after supper. Nobody at court will eat at your table after that, and nobody will sit at theirs with you. You leave for the country in a month, with your own cook."
    ],
    epitaph: "Hanged the wrong cook."
  },
  {
    id: "the_poisoners_friend",
    type: "arrest",
    title: "The Poisoner's Friend",
    art: "end.the_poisoners_friend",
    text: [
      "Captain Varga matches your hand to the note, and the note to a dead rival. You are tried with the poisoner, side by side, and the court comes to watch in its best clothes. She, at least, has the grace to look sorry."
    ],
    epitaph: "Wrote one name."
  }
]);
