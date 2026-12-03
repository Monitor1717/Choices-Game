/*
 * The Ledger (DESIGN.md 14.8): what the player knows is owed, what has been
 * settled, and who remembers what. Drawn into the #ledger dialog by main.js,
 * plus the Loose ends on the ending screen.
 *
 * view.ledger = { owed: [{ text, turn, card, settled, settledTurn }],
 *                 people: [{ id, name, bond, phrase, kind, portrait }] }
 * portrait is the character's art (DESIGN.md 14.10), shown when present.
 * view.ending.looseEnds = [{ text, due }]
 *
 * The headings and the kind words come from the pack, Game.packInfo(id).ledger,
 * with plain English when the pack has none. This file adds no theme text.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  // Every word the shell shows comes from the language table (DESIGN.md 14.24).
  function t(key, slots) { return UI.lang.t(key, slots); }

  const LEDGER_KEYS = ["owed", "settled", "people", "grudge", "favor", "looseEnds", "running"];

  // The engine's season names, in the language in play (its calendar uses them).
  function seasons() {
    return ["spring", "summer", "autumn", "winter"].map(function (s) { return t("engine.season." + s); });
  }
  const BOND_MIN = -3;
  const BOND_MAX = 3;

  /** The pack's ledger words, each falling back to the shell's. */
  function wordsOf(info) {
    const from = UI.lang.speaks(info) ? (info && info.ledger) || (info && info.words && info.words.ledger) || {} : {};
    const out = {};
    LEDGER_KEYS.forEach(function (key) {
      out[key] = typeof from[key] === "string" && from[key].trim() ? from[key] : t("ui.ledger." + key);
    });
    return out;
  }

  /** The pack's turn word and its plural, when it speaks the language in play. */
  function turnWords(info) {
    const w = UI.lang.speaks(info) ? (info && info.words) || {} : {};
    const one = typeof w.turn === "string" && w.turn ? w.turn : t("ui.word.turn");
    const many = typeof w.turn === "string" && w.turn
      ? (typeof w.turns === "string" && w.turns ? w.turns : one + "s")
      : t("ui.word.turns");
    return { one: one, many: many };
  }

  /**
   * Turn number to "Summer, year 2", counted back (or forward) from the
   * current view's calendar. Falls back to "season 7" when the calendar uses
   * names this file does not know.
   */
  function when(turn, view, turnWord) {
    const cal = (view && view.calendar) || {};
    const names = seasons();
    const idx = names.indexOf(cal.season);
    turn = Number(turn);
    if (!isFinite(turn) || turn < 1) return "";
    const plain = t("ui.ledger.turnN", { turn: turnWord || t("ui.word.turn"), n: turn });
    if (idx < 0 || !isFinite(Number(view.turn)) || !isFinite(Number(cal.year))) return plain;
    const i = idx - (Number(view.turn) - turn);
    const season = names[((i % 4) + 4) % 4];
    const year = Number(cal.year) + Math.floor(i / 4);
    return year >= 1 ? t("ui.date.seasonYear", { season: season, year: year }) : plain;
  }

  function capital(s) {
    s = String(s || "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /** How many entries are still owed. */
  function openCount(ledger) {
    const owed = ledger && Array.isArray(ledger.owed) ? ledger.owed : [];
    return owed.filter(function (e) { return e && !e.settled; }).length;
  }

  function entry(e, meta, settled) {
    return dom.el("li", { class: "ledger-entry" + (settled ? " is-settled" : "") }, [
      dom.el("p", { class: "ledger-text", text: e.text || "" }),
      meta ? dom.el("p", { class: "ledger-meta", text: meta }) : null
    ]);
  }

  /** A bond from -3 to +3 as seven cells, filled out from the middle, and a number. */
  function bondMark(bond) {
    const b = Math.max(BOND_MIN, Math.min(BOND_MAX, Math.round(Number(bond) || 0)));
    const cells = [];
    for (let v = BOND_MIN; v <= BOND_MAX; v++) {
      const on = (b > 0 && v > 0 && v <= b) || (b < 0 && v < 0 && v >= b);
      cells.push(dom.el("span", { class: "bond-cell" + (v === 0 ? " is-mid" : "") + (on ? (b > 0 ? " is-up" : " is-down") : "") }));
    }
    return dom.el("span", { class: "bond" }, [
      dom.el("span", { class: "bond-cells", "aria-hidden": "true" }, cells),
      dom.el("span", { class: "bond-num", text: (b > 0 ? "+" : "") + b })
    ]);
  }

  /**
   * Fill the ledger dialog's body. `root` holds .ledger-owed, .ledger-settled,
   * .ledger-people (each a section with an h3 and a ul) and .ledger-empty.
   */
  function draw(root, view, info) {
    const words = wordsOf(info);
    const tw = turnWords(info);
    const turnWord = tw.one;
    const turnsWord = tw.many;
    const ledger = (view && view.ledger) || {};
    const owed = Array.isArray(ledger.owed) ? ledger.owed.filter(Boolean) : [];
    const people = Array.isArray(ledger.people) ? ledger.people.filter(Boolean) : [];

    // Owed: still open, newest first. Settled: newest settled first.
    const open = owed.filter(function (e) { return !e.settled; })
      .sort(function (a, b) { return (Number(b.turn) || 0) - (Number(a.turn) || 0); });
    const done = owed.filter(function (e) { return e.settled; })
      .sort(function (a, b) { return (Number(b.settledTurn) || 0) - (Number(a.settledTurn) || 0); });

    const section = function (cls, title, items, empty) {
      const box = root.querySelector("." + cls);
      dom.setText(box.querySelector("h3"), title + (items.length ? "  ·  " + items.length : ""));
      dom.swap(box.querySelector("ul"), items);
      const note = box.querySelector(".ledger-none");
      dom.setText(note, empty || "");
      dom.show(note, !items.length && !!empty);
      dom.show(box, items.length > 0 || !!empty);
    };

    // DESIGN.md 14.16: effects that move a meter every season.
    const running = Array.isArray(view && view.ongoing) ? view.ongoing.filter(function (e) { return e && (e.label || e.id); }) : [];
    const names = {};
    ((view && view.meters) || []).forEach(function (m) { if (m) names[m.id] = m.name; });
    const runBox = root.querySelector(".ledger-running");
    if (runBox) {
      section("ledger-running", words.running, running.map(function (e) {
        const per = e.per && typeof e.per === "object" ? e.per : {};
        const moves = Object.keys(per).filter(function (id) { return Number(per[id]); }).map(function (id) {
          const n = Number(per[id]);
          return (names[id] || capital(id)) + " " + (n > 0 ? "+" : "") + n;
        });
        const left = Number(e.left);
        const meta = [
          moves.length ? t("ui.ledger.perTurn", { moves: moves.join(t("ui.listComma")), turn: turnWord }) : "",
          left > 0 ? t("ui.ledger.left", { length: t("ui.count", { n: left, one: turnWord, many: turnsWord }) }) : t("ui.ledger.untilStopped")
        ].filter(Boolean).join("  ·  ");
        return entry({ text: capital(String(e.label || e.id)) }, meta, false);
      }), "");
    }

    section("ledger-owed", words.owed, open.map(function (e) {
      return entry(e, [e.card, when(e.turn, view, turnWord)].filter(Boolean).join("  ·  "), false);
    }), t("ui.ledger.nothingYet"));

    section("ledger-settled", words.settled, done.map(function (e) {
      return entry(e, [e.settled, when(e.settledTurn, view, turnWord)].filter(Boolean).join("  ·  "), true);
    }), "");

    section("ledger-people", words.people, people.map(function (p) {
      const kind = p.kind === "grudge" ? words.grudge : p.kind === "favor" ? words.favor : "";
      let face = null;
      if (p.portrait && typeof p.portrait === "object" && UI.art) {
        face = dom.el("span", { class: "ledger-face", "aria-hidden": "true" });
        UI.art.portrait(face, p.portrait);
      }
      return dom.el("li", { class: "ledger-person" + (p.kind ? " is-" + p.kind : "") + (face ? " has-face" : "") }, [
        face,
        dom.el("p", { class: "ledger-name", text: p.name || capital(p.id) }),
        bondMark(p.bond),
        p.phrase ? dom.el("p", { class: "ledger-phrase" }, [
          kind ? dom.el("span", { class: "ledger-kind", text: t("ui.ledger.kind", { kind: kind }) + " " }) : null,
          String(p.phrase)
        ]) : null
      ]);
    }), t("ui.ledger.nobodyYet"));

    return { open: open.length, settled: done.length, people: people.length, running: running.length };
  }

  /**
   * The Loose ends on the ending screen: up to three lines. Hides `root`
   * when there are none. `view` is in phase "ended".
   */
  function looseEnds(root, view, info) {
    const words = wordsOf(info);
    const turnWord = turnWords(info).one;
    const list = view && view.ending && Array.isArray(view.ending.looseEnds)
      ? view.ending.looseEnds.filter(function (e) { return e && e.text; }).slice(0, 3) : [];
    dom.show(root, list.length > 0);
    if (!list.length) return false;
    dom.setText(root.querySelector("h2"), words.looseEnds);
    dom.swap(root.querySelector("ul"), list.map(function (e) {
      const due = when(e.due, view, turnWord);
      return entry(e, due ? t("ui.ledger.due", { when: due }) : "", false);
    }));
    return true;
  }

  UI.ledger = { draw: draw, looseEnds: looseEnds, openCount: openCount, wordsOf: wordsOf, when: when };
})();
