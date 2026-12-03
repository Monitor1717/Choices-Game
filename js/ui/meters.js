/*
 * The meter panel (docs/DESIGN.md 15).
 *
 * One row per meter: an icon, the name, a bar, and the word for the current
 * band. A row can also show a preview (which way a choice would move the
 * meter, and how much) or the change a choice just made.
 *
 * Nothing here knows a game rule. The engine says where each meter is, which
 * band it is in, and whether it is in danger. Preview arrows are one neutral
 * color on purpose: near the top of a meter a gain is the threat, so an arrow
 * says which way, never good or bad.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  // How many arrows each size shows.
  const STEPS = { s: 1, m: 2, l: 3, xl: 4 };
  function t(key, slots) { return UI.lang.t(key, slots); }
  function sizeWord(size) { return t("ui.meter.size." + (STEPS[size] ? size : "s")); }
  function signed(n) { return (n > 0 ? "+" : "") + n; }

  // The pack's word for a turn ("season"), for the drift lines; main.js sets it.
  let turn = null;
  function setTurnWord(word) { turn = typeof word === "string" && word ? word : null; }
  function turnWordNow() { return turn || t("ui.word.turn"); }

  function clamp(value) {
    const n = Number(value);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }

  function artSignature(art) {
    return art ? [art.key, art.shape, art.tint, art.src].join("|") : "none";
  }

  function arrows(dir, size) {
    const count = STEPS[size] || 1;
    const marks = [];
    for (let i = 0; i < count; i++) marks.push(dom.el("span", { class: "arrow" }));
    return dom.el("span", { class: "arrows arrows-" + (dir === "down" ? "down" : "up"), "data-size": size }, marks);
  }

  // DESIGN.md 14.15: with the danger assist on, a move the engine marks
  // danger: true carries a warning triangle with "!" beside its arrows. A
  // shape, so it never rests on color alone.
  function dangerMark(name) {
    const label = t("ui.meter.pushesDanger", { meter: name });
    return dom.el("span", { class: "danger-mark", role: "img", "aria-label": label, title: dom.capital(label) }, [
      dom.svg("svg", { viewBox: "0 0 10 10", "aria-hidden": "true", focusable: "false" }, [
        dom.svg("path", { d: "M5 0.5 L9.6 9.3 L0.4 9.3 Z", class: "danger-mark-shape" }),
        dom.svg("rect", { x: 4.3, y: 3.2, width: 1.4, height: 3.4, class: "danger-mark-bang" }),
        dom.svg("rect", { x: 4.3, y: 7.3, width: 1.4, height: 1.3, class: "danger-mark-bang" })
      ])
    ]);
  }

  function buildRow(meter) {
    const icon = dom.el("span", { class: "meter-icon", "aria-hidden": "true" });
    const name = dom.el("span", { class: "meter-name" });
    const fill = dom.el("span", { class: "meter-fill" });
    const ghost = dom.el("span", { class: "meter-ghost" });
    const notch = dom.el("span", { class: "meter-notch", hidden: true });
    const track = dom.el("span", { class: "meter-track" }, [fill, ghost, notch]);
    const bar = dom.el("span", { class: "meter-bar" }, [
      dom.el("span", { class: "meter-end meter-end-low" }),
      track,
      dom.el("span", { class: "meter-end meter-end-high" })
    ]);
    const band = dom.el("span", { class: "meter-band" });
    const marks = dom.el("span", { class: "meter-marks" });
    const drift = dom.el("span", { class: "meter-drift", hidden: true });
    const move = dom.el("span", { class: "meter-move" }, [marks, drift]);
    const row = dom.el("div", {
      class: "meter", role: "meter", "aria-valuemin": 0, "aria-valuemax": 100, "data-meter": meter.id
    }, [icon, name, bar, band, move]);
    return { id: meter.id, row: row, icon: icon, name: name, fill: fill, ghost: ghost, notch: notch, band: band, move: marks, drift: drift, art: null, value: 0, label: meter.name || meter.id, driftBy: 0, text: "", bandText: "", danger: false, notchAt: null, trend: null };
  }

  /** Build a meter panel inside `box`. */
  function create(box) {
    let rows = [];
    let byId = {};
    let signature = null;

    function rebuild(meters) {
      rows = meters.map(buildRow);
      byId = {};
      rows.forEach(function (row) { byId[row.id] = row; });
      dom.swap(box, rows.map(function (row) { return row.row; }));
    }

    /** Draw the meters as they are in a view. Bars slide to their new place. */
    function render(meters) {
      const list = Array.isArray(meters) ? meters : [];
      const ids = list.map(function (m) { return m.id; }).join("|");
      if (ids !== signature) { rebuild(list); signature = ids; }
      // The name column fits the pack's longest meter name (the names are
      // monospace capitals), at least the 7 letters every column was built for.
      const longest = list.reduce(function (n, m) { return Math.max(n, String(m.name || "").length); }, 7);
      box.style.setProperty("--meter-name-ch", String(Math.min(longest, 14)));

      list.forEach(function (meter, i) {
        const row = rows[i];
        const value = clamp(meter.value);
        row.value = value;
        row.fill.style.width = value + "%";
        dom.setText(row.name, meter.name);
        dom.setText(row.band, meter.band);
        row.row.classList.toggle("is-danger", !!meter.danger);
        // Which end the meter is nearer to. Only used to light the right end mark.
        row.row.classList.toggle("is-high", value >= 50);
        row.row.setAttribute("aria-label", meter.name);
        row.label = meter.name || meter.id;
        row.row.setAttribute("aria-valuenow", String(value));
        const notch = meter.notch === null || meter.notch === undefined ? null : clamp(meter.notch);
        row.bandText = meter.band || "";
        row.danger = !!meter.danger;
        row.notchAt = notch;
        speak(row);
        row.notch.hidden = notch === null;
        row.row.classList.toggle("notch-met", notch !== null && value >= notch);
        if (notch !== null) row.notch.style.left = notch + "%";

        const art = artSignature(meter.art) + "|" + meter.name;
        if (art !== row.art) {
          UI.art.meterIcon(row.icon, meter.art || null, meter.name);
          row.art = art;
        }
      });
    }

    /**
     * DESIGN.md 14.16: what running effects move each season, as a small
     * tick beside the meter ("-2"). `ongoing` is view.ongoing
     * [{ id, label, per: { meter: n }, left }]; null or [] clears the ticks.
     */
    function drift(ongoing) {
      const sums = {};
      (Array.isArray(ongoing) ? ongoing : []).forEach(function (e) {
        const per = e && e.per && typeof e.per === "object" ? e.per : {};
        Object.keys(per).forEach(function (id) {
          const n = Number(per[id]);
          if (isFinite(n) && n) sums[id] = (sums[id] || 0) + n;
        });
      });
      rows.forEach(function (row) {
        const n = sums[row.id] || 0;
        row.driftBy = n;
        dom.setText(row.drift, n ? (n > 0 ? "+" : "") + n : "");
        dom.show(row.drift, !!n);
        row.row.classList.toggle("has-drift", !!n);
        if (n) row.drift.title = t("ui.meter.perSeason", { meter: row.label, by: signed(n), turn: turnWordNow() });
        else row.drift.removeAttribute("title");
        speak(row);
      });
    }

    /** Remove preview arrows and change marks. */
    function clearMarks() {
      rows.forEach(function (row) {
        dom.clear(row.move);
        row.row.classList.remove("is-previewed", "is-changed", "is-risky");
        row.ghost.style.width = "0";
        row.ghost.removeAttribute("data-dir");
      });
      box.classList.remove("is-marking");
    }

    /**
     * Show what a choice would move: [{ meter, dir, size }], straight from
     * run.preview(side). Pass null to clear.
     */
    function preview(moves) {
      clearMarks();
      (moves || []).forEach(function (move) {
        const row = byId[move.meter];
        if (!row) return;
        dom.swap(row.move, [move.danger === true ? dangerMark(row.label) : null, arrows(move.dir, move.size)]);
        row.row.classList.add("is-previewed");
        row.row.classList.toggle("is-risky", move.danger === true);
        box.classList.add("is-marking");
      });
    }

    /**
     * Show what a choice just did: [{ meter, delta }] from view.result.changes.
     * Call it after render(), so the bars are already at their new values.
     */
    function changes(list) {
      clearMarks();
      // Which way each meter just went, for the words a screen reader hears.
      const went = {};
      (list || []).forEach(function (change) {
        const d = Number(change && change.delta);
        if (change && d) went[change.meter] = d > 0 ? "rising" : "falling";
      });
      rows.forEach(function (row) { row.trend = went[row.id] || null; speak(row); });
      (list || []).forEach(function (change) {
        const row = byId[change.meter];
        const delta = Number(change.delta);
        if (!row || !delta) return;
        const from = clamp(row.value - delta);
        const low = Math.min(from, row.value);
        row.ghost.style.left = low + "%";
        row.ghost.style.width = Math.abs(row.value - from) + "%";
        row.ghost.setAttribute("data-dir", delta > 0 ? "up" : "down");
        dom.swap(row.move, [dom.el("span", { class: "delta", text: (delta > 0 ? "+" : "") + delta })]);
        row.row.classList.add("is-changed");
        box.classList.add("is-marking");
      });
    }

    return { render: render, preview: preview, changes: changes, clearMarks: clearMarks, drift: drift };
  }

  /**
   * The meter in words (DESIGN.md 14.27): "Watched, danger, rising, 62 of
   * 100, promotion at 70, drifting -2 a season". The name is the label.
   */
  function speak(row) {
    row.text = [
      row.bandText,
      row.danger ? t("ui.meter.dangerWord") : "",
      row.trend ? t("ui.meter." + row.trend) : "",
      t("ui.meter.of", { value: row.value }),
      row.notchAt !== null && row.notchAt !== undefined ? t("ui.meter.promotionAt", { n: row.notchAt }) : ""
    ].filter(Boolean).join(", ");
    row.row.setAttribute("aria-valuetext", row.text + driftWords(row.driftBy));
  }

  function driftWords(n) {
    return n ? t("ui.meter.drifting", { by: signed(n), turn: turnWordNow() }) : "";
  }

  /** "Heat up, medium. Cash down, small." for screen readers. */
  function describeMoves(moves, names) {
    if (!moves || !moves.length) return t("ui.meter.noMoves");
    return moves.map(function (move) {
      const name = names[move.meter] || move.meter;
      const said = t("ui.meter.move", { meter: name, dir: t(move.dir === "down" ? "ui.meter.down" : "ui.meter.up"), size: sizeWord(move.size) });
      return move.danger === true ? t("ui.meter.moveDanger", { move: said, meter: name }) : said;
    }).join(" ");
  }

  /** "Heat +10. Cash -5." for screen readers. */
  function describeChanges(changes, names) {
    if (!changes || !changes.length) return "";
    return changes.map(function (change) {
      return t("ui.meter.change", { meter: names[change.meter] || change.meter, delta: signed(change.delta) });
    }).join(" ");
  }

  UI.meters = { create: create, setTurnWord: setTurnWord, describeMoves: describeMoves, describeChanges: describeChanges };
})();
