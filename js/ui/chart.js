/*
 * The career at a glance: one line per meter across the seasons, drawn on the
 * ending screen. It reads view.history (DESIGN.md 14.4):
 *   [{ turn, meters: { heat: 42, ... }, rank: "associate" }, ...]
 * a turn 0 entry for the start, then one entry per choice, taken after it.
 * A lifeline adds a second entry with the same turn, so positions go by
 * entry, not by turn. With fewer than two entries the section stays hidden.
 *
 * The lines are an SVG stretched to the box (the strokes do not stretch). The
 * words around it are HTML, so they stay sharp and readable at any width.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  const W = 1000;   // viewBox units across
  const PAD = 4;    // room above 100 and below 0, so the edge lines are whole

  // Line colors: each meter's own tint, lifted so it reads on the dark panel.
  const FALLBACK = ["#d9826f", "#d8bb5f", "#ad95d1", "#7cb9a8"];

  function lift(hex, i) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return FALLBACK[i % FALLBACK.length];
    const n = parseInt(m[1], 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(v + (236 - v) * 0.3); });
    return "#" + c.map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join("");
  }

  function clamp(v) {
    v = Number(v);
    return isFinite(v) ? Math.max(0, Math.min(100, v)) : 50;
  }

  /** Season i of n, as x. Season i is drawn across [x(i), x(i + 1)]. */
  function x(i, n) {
    return Math.round((i / n) * W * 10) / 10;
  }

  function y(v) {
    return 100 - clamp(v);
  }

  function stepPath(history, id) {
    const n = history.length;
    let d = "M0 " + y(history[0].meters[id]);
    for (let i = 1; i < n; i++) d += "H" + x(i, n) + "V" + y(history[i].meters[id]);
    return d + "H" + W;
  }

  function capital(s) {
    s = String(s || "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function t(key, slots) { return UI.lang.t(key, slots); }

  function when(h, words) {
    return h.turn === 0 ? t("ui.chart.atStart") : t("ui.chart.inTurn", { turn: words.turn, n: h.turn });
  }

  /** Spoken in place of the picture. */
  function describe(history, meters, words) {
    const n = history.length;
    return meters.map(function (m) {
      let hi = -1, hiAt = 0, lo = 101, loAt = 0;
      history.forEach(function (h, i) {
        const v = clamp(h.meters[m.id]);
        if (v > hi) { hi = v; hiAt = i; }
        if (v < lo) { lo = v; loAt = i; }
      });
      return t("ui.chart.went", {
        meter: m.name, from: clamp(history[0].meters[m.id]), to: clamp(history[n - 1].meters[m.id]),
        hi: hi, hiWhen: when(history[hiAt], words), lo: lo, loWhen: when(history[loAt], words)
      });
    }).join(" ");
  }

  /**
   * Draw into `root` (the section with .chart-plot, .chart-marks, .chart-axis,
   * .chart-legend, and .chart-text inside). `meters` is view.meters, for the
   * names, colors, and order. Returns true when something was drawn.
   */
  function career(root, history, meters, words) {
    const ok = Array.isArray(history) && history.length >= 2 && Array.isArray(meters) && meters.length > 0 &&
      history.every(function (h) { return h && h.meters && typeof h.meters === "object"; });
    dom.show(root, ok);
    if (!ok) return false;
    words = words || { turn: t("ui.word.turn") };
    const n = history.length;

    const lines = meters.map(function (m, i) {
      return { id: m.id, name: m.name || capital(m.id), color: lift(m.art && m.art.tint, i) };
    });

    // Promotions: where the rank changes from one season to the next.
    const promotions = [];
    for (let i = 1; i < n; i++) {
      if (history[i].rank && history[i - 1].rank && history[i].rank !== history[i - 1].rank) {
        promotions.push({ at: i, rank: history[i].rank });
      }
    }

    const parts = [
      dom.svg("rect", { class: "chart-end", x: 0, y: -PAD, width: W, height: PAD + 10 }),
      dom.svg("rect", { class: "chart-end", x: 0, y: 90, width: W, height: PAD + 10 }),
      dom.svg("path", { class: "chart-rule", d: "M0 0H" + W + "M0 100H" + W, "vector-effect": "non-scaling-stroke" }),
      dom.svg("path", { class: "chart-mid", d: "M0 50H" + W, "vector-effect": "non-scaling-stroke" })
    ];
    promotions.forEach(function (p) {
      parts.push(dom.svg("path", { class: "chart-promo", d: "M" + x(p.at, n) + " 0V100", "vector-effect": "non-scaling-stroke" }));
    });
    lines.forEach(function (line) {
      parts.push(dom.svg("path", {
        class: "chart-line", d: stepPath(history, line.id), stroke: line.color,
        "data-meter": line.id, "vector-effect": "non-scaling-stroke"
      }));
    });
    dom.swap(root.querySelector(".chart-plot"), [dom.svg("svg", {
      viewBox: "0 " + -PAD + " " + W + " " + (100 + PAD * 2), preserveAspectRatio: "none",
      "aria-hidden": "true", focusable: "false"
    }, parts)]);

    // The meter that finished the career gets a mark where its line hit the end.
    const last = history[n - 1].meters;
    const marks = [];
    lines.forEach(function (line) {
      const v = clamp(last[line.id]);
      if (v > 0 && v < 100) return;
      marks.push(dom.el("span", {
        class: "chart-hit", style: "top:" + ((y(v) + PAD) / (100 + PAD * 2) * 100) + "%;background:" + line.color
      }));
    });
    promotions.forEach(function (p) {
      marks.push(dom.el("span", {
        class: "chart-promo-label" + (p.at / n > 0.7 ? " is-right" : ""),
        style: "left:" + (p.at / n * 100) + "%", text: capital(p.rank)
      }));
    });
    dom.swap(root.querySelector(".chart-marks"), marks);

    const label = function (h) { return h.turn === 0 ? t("ui.chart.start") : t("ui.chart.turnN", { turn: capital(words.turn), n: h.turn }); };
    dom.swap(root.querySelector(".chart-axis"), [
      dom.el("span", { text: label(history[0]) }),
      dom.el("span", { text: label(history[n - 1]) })
    ]);

    dom.swap(root.querySelector(".chart-legend"), lines.map(function (line) {
      return dom.el("li", {}, [
        dom.el("span", { class: "chart-swatch", style: "background:" + line.color, "aria-hidden": "true" }),
        line.name
      ]);
    }));

    dom.setText(root.querySelector(".chart-text"), describe(history, lines, words));
    return true;
  }

  UI.chart = { career: career };
})();
