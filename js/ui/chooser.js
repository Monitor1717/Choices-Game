/*
 * chooser.js
 *
 * Choosing your origin (DESIGN.md 14.14). From the second career on, the
 * origin screen offers "Choose another life", which opens a list of every
 * origin: open ones to pick, with portrait, title, the blurb's first
 * sentence, careers, and best Legacy; closed ones as silhouettes with their
 * hints, not selectable. main.js opens the dialog and starts the chosen run.
 *
 * Everything is read from Game.records(id): origins[id] { title, careers,
 * bestLegacy, open, art, blurb } and closed [{ id, hint }]. Fields an engine
 * leaves out just leave their line out.
 */
(function () {
  "use strict";

  const dom = UI.dom;

  // Every word the shell shows comes from the language table (DESIGN.md 14.24).
  function t(key, slots) { return UI.lang.t(key, slots); }

  const DEFAULT_WORDS = {
    get choose() { return t("ui.word.chooseOrigin"); },
    get title() { return t("ui.word.chooseTitle"); },
    get drawn() { return t("ui.word.drawn"); },
    get chosen() { return t("ui.word.chosen"); }
  };

  /** Pack words for the chooser (manifest words), with the shell's defaults. */
  function wordsOf(info) {
    const w = UI.lang.speaks(info) ? (info && info.words) || {} : {};
    const pick = function (key, fallback) { return typeof w[key] === "string" && w[key].trim() ? w[key].trim() : fallback; };
    return {
      choose: pick("chooseOrigin", DEFAULT_WORDS.choose),
      title: pick("chooseTitle", DEFAULT_WORDS.title),
      drawn: pick("drawn", DEFAULT_WORDS.drawn),
      chosen: pick("chosen", DEFAULT_WORDS.chosen)
    };
  }

  /** "Nobody vouched for you." from a longer blurb. */
  function firstSentence(text) {
    if (typeof text !== "string") return "";
    const t = text.trim();
    const m = t.match(/^[\s\S]*?[.!?](?:["”’)]*)(?=\s|$)/);
    return m ? m[0] : t;
  }

  /** The origins as the list shows them: open ones in pack order, then closed ones. */
  function entries(records) {
    const r = records || {};
    const origins = r.origins && typeof r.origins === "object" ? r.origins : {};
    const closed = UI.screens.closedOrigins(r, origins);
    const ids = Object.keys(origins);
    const open = ids.filter(function (id) { return !closed[id]; }).map(function (id) {
      const o = origins[id] || {};
      return { id: id, open: true, title: o.title || id, art: o.art || null, blurb: firstSentence(o.blurb),
        careers: Number(o.careers) || 0, bestLegacy: Number(o.bestLegacy) || 0 };
    });
    const shut = ids.filter(function (id) { return !!closed[id]; }).map(function (id) {
      return { id: id, open: false, hint: closed[id].hint, art: closed[id].art };
    });
    return open.concat(shut);
  }

  /** How many origins could be picked: the button hides below two. */
  function openCount(records) {
    return entries(records).filter(function (e) { return e.open; }).length;
  }

  /**
   * Fill `list` (a <ul>) with the origins. `state` is { drawn, current }:
   * origin ids, the one first drawn and the one on screen now. Returns the
   * option buttons in order.
   */
  function draw(list, records, state, words, runWord) {
    const w = words || DEFAULT_WORDS;
    const run = runWord || "career";
    const buttons = [];
    dom.swap(list, entries(records).map(function (e) {
      const face = dom.el("div", { class: "choose-face", "aria-hidden": "true" });
      if (!e.open) {
        UI.art.silhouette(face, e.art);
        return dom.el("li", { class: "choose-item is-closed" }, [
          dom.el("div", { class: "choose-life" }, [
            face,
            dom.el("span", { class: "choose-text" }, [
              dom.el("span", { class: "choose-title", text: t("ui.records.notOpen") }),
              e.hint ? dom.el("span", { class: "choose-hint", text: e.hint }) : null
            ])
          ])
        ]);
      }
      UI.art.portrait(face, e.art);
      const mark = e.id === state.current
        ? (e.id === state.drawn ? w.drawn : w.chosen)
        : (e.id === state.drawn ? w.drawn : "");
      const stats = e.careers > 0
        ? UI.screens.plural(e.careers, run) + "  ·  " + t("ui.records.bestLegacyOf", { n: e.bestLegacy })
        : t("ui.records.notLived");
      const button = dom.el("button", {
        class: "choose-life" + (e.id === state.current ? " is-current" : ""),
        type: "button",
        "data-origin": e.id,
        "aria-current": e.id === state.current ? "true" : null
      }, [
        face,
        dom.el("span", { class: "choose-text" }, [
          dom.el("span", { class: "choose-head" }, [
            dom.el("span", { class: "choose-title", text: e.title }),
            mark ? dom.el("span", { class: "choose-mark", text: mark }) : null
          ]),
          e.blurb ? dom.el("span", { class: "choose-blurb", text: e.blurb }) : null,
          dom.el("span", { class: "choose-stats", text: stats })
        ])
      ]);
      buttons.push(button);
      return dom.el("li", { class: "choose-item" }, [button]);
    }));
    return buttons;
  }

  UI.chooser = {
    draw: draw,
    entries: entries,
    openCount: openCount,
    wordsOf: wordsOf,
    firstSentence: firstSentence
  };
})();
