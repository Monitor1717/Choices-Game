// Scheduled consequence cards. Each one is queued by a choice on an earlier card
// (its `schedule`), lands a few seasons later, and shows where it came from.
// Carried slots bring back the same person and thing. See DESIGN.md section 12.
Game.pack("velden").cards([

  // ---- From The Swimming Bath (street_the_bath) ----
  {
    id: "csq_the_second_film",
    kind: "scheduled",
    title: "The Second Film",
    tags: ["sources", "east"],
    speaker: "narrator",
    slots: { src: { person: "source" } },
    background: "bg.night",
    warning: "{frieda} says somebody's been asking after a camera like yours.",
    text: "The film you gave {src} comes back through the drop with a second roll nobody asked for. The second roll is of you. Destroying it costs you the first roll too. Keeping both means asking who took the pictures.",
    left: {
      label: "Burn both rolls.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "Both rolls go in the stove. {src.first} never mentions the second one, which is how you know {src.he} saw it."
    },
    right: {
      label: "Keep both. Ask questions.",
      meters: { reputation: "+s", suspicion: "+m" },
      result: "The pictures were taken from a window over the café. You find the window. Somebody has already moved out."
    }
  },

  // ---- From The Expense Claim (all_the_expenses) ----
  {
    id: "csq_the_audit",
    kind: "scheduled",
    title: "The Audit",
    tags: ["service", "money"],
    speaker: "narrator",
    slots: { auditor: { person: "officer" } },
    background: "bg.office",
    warning: "{frieda} says the accountants from the capital have booked rooms for a week.",
    text: "{auditor} from the capital is auditing the station's petty cash, and your claims are on top of the pile. Paying the gaps back costs you a season's money. Explaining them costs you a source's name, in writing.",
    left: {
      label: "Pay it back quietly.",
      meters: { assets: "-m", trust: "+s" },
      result: "You pay it back in an envelope. {auditor.first} counts it, writes a receipt, and puts a small pencil mark next to your name."
    },
    right: {
      label: "Explain it, in writing.",
      meters: { trust: "-s", suspicion: "+m" },
      result: "Your explanation is accepted. It's also filed, with the source's name on page two, in a cabinet anyone with a pass can open."
    }
  }
]);
