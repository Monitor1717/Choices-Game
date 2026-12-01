// Scheduled consequence cards. Each one is queued by a choice on an earlier card
// (its `schedule`), lands a few seasons later, and shows where it came from.
// Carried slots bring back the same person and place. See DESIGN.md section 12.
Game.pack("cartel").cards([

  // ---- From Weather (core_the_storm) ----
  {
    id: "csq_the_storm_boat",
    kind: "scheduled",
    title: "What the Sea Kept",
    tags: ["loads", "town"],
    speaker: "narrator",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.beach",
    warning: "{tavo} says nobody has heard from the {boat} since the storm.",
    text: "The {boat} comes back [[four days late|on a tow rope|half a boat]], without the load and without one of the crew. {captain.first}'s wife is waiting on the beach. She doesn't shout. She asks you which of the boys it was, because the navy won't tell her.",
    left: {
      label: "Pay for the funeral.",
      meters: { product: "-m", fear: "-s" },
      add: { style_generous: 1 },
      result: "You pay for the funeral and the boy's mother's rent for a year. The whole beach comes to the funeral. Nobody sits near you."
    },
    right: {
      label: "Tell her it was the weather.",
      meters: { loyalty: "+s", fear: "+s", heat: "+s" },
      result: "“It was the weather,” you say. She nods. {rosa} reads the boy's name on the radio that Friday, and says it wasn't."
    }
  },

  // ---- From Short (core_the_short_count) ----
  {
    id: "csq_the_month",
    kind: "scheduled",
    title: "Paid Back",
    tags: ["money", "favors"],
    speaker: "owner",
    slots: { owner: { person: "townie" }, shop: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "{owner} from {shop} pays back the month you gave {owner.him}, in an envelope with a holy card in it. {owner.he|cap} also tells you that two of the Tailor's men came by [[last week|on Saturday|yesterday]], asking who collects.",
    left: {
      label: "Thank {owner.him}. Keep it quiet.",
      meters: { loyalty: "-s", product: "+s" },
      result: "You keep the holy card in your wallet. The men from across the river don't come back to {shop}, and you never find out why."
    },
    right: {
      label: "Pass it up to Tavo.",
      meters: { loyalty: "+m", fear: "-s" },
      result: "{tavo} sends two men to sit in {shop} every afternoon for a month. {owner.first} has never felt so watched."
    }
  }
]);
