/*
 * commend.js
 *
 * Commendations (DESIGN.md 14.26): goals that say how a career went. They
 * open nothing and change no rule; the screens only show them.
 *
 *   view.ending.commendations   [{ id, title, text, first }] met by this career
 *   Game.commendations(pack)    [{ id, title, text, hint, earned: { date,
 *                               name } | null }], every one in pack order
 *
 * Titles, text, and hints are the pack's words, in the pack's language. The
 * shell's words around them come from the language table.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  function t(key, slots) { return UI.lang.t(key, slots); }
  function game() { return window.Game || {}; }

  function list(pack) {
    const G = game();
    if (typeof G.commendations !== "function") return null;
    try {
      const out = G.commendations(pack);
      return Array.isArray(out) ? out.filter(function (c) { return c && typeof c.id === "string"; }) : null;
    } catch (e) {
      return null;
    }
  }

  // Pack text is marked with the pack's language, so a screen reader and the
  // Spanish check both know it is not the shell's.
  function packLang(info) {
    return info && Array.isArray(info.languages) && info.languages[0] || "en";
  }

  /** The ending: each commendation this career met, under the ending. */
  function drawEnding(view, info) {
    const box = dom.byId("ending-commendations");
    const met = view && view.ending && Array.isArray(view.ending.commendations)
      ? view.ending.commendations.filter(function (c) { return c && (c.title || c.id); }) : [];
    dom.show(box, met.length > 0);
    if (!met.length) return;
    dom.setText(dom.byId("ending-commendations-head"), t("ui.commend.earnedHead", { n: met.length }));
    const lang = packLang(info);
    dom.swap(dom.byId("ending-commendation-list"), met.map(function (c) {
      return dom.el("li", { class: "commendation" + (c.first === false ? "" : " is-new") }, [
        dom.el("span", { class: "commendation-top" }, [
          dom.el("span", { class: "commendation-title", lang: lang, text: c.title || c.id }),
          c.first === false ? dom.el("span", { class: "commendation-again", text: t("ui.commend.again") })
            : dom.el("span", { class: "tag", text: t("ui.commend.new") })
        ]),
        c.text ? dom.el("span", { class: "commendation-text", lang: lang, text: c.text }) : null
      ].filter(Boolean));
    }));
  }

  /** Records: every commendation in the pack, earned or with its hint. */
  function drawRecords(pack, info) {
    const all = list(pack);
    const head = dom.byId("records-commend-head");
    const box = dom.byId("records-commend");
    const show = !!all && all.length > 0;
    dom.show(head, show);
    dom.show(box, show);
    if (!show) return;
    const earned = all.filter(function (c) { return c.earned; }).length;
    dom.setText(head, t("ui.commend.recordsHead", { n: earned, total: all.length }));
    const lang = packLang(info);
    dom.swap(box, all.map(function (c) {
      const got = c.earned && typeof c.earned === "object" ? c.earned : null;
      if (!got) {
        return dom.el("li", { class: "commendation is-locked" }, [
          dom.el("span", { class: "commendation-title", text: t("ui.commend.notYet") }),
          dom.el("span", { class: "commendation-text", lang: lang, text: c.hint || "" })
        ]);
      }
      const when = [got.date ? UI.daily.longDate(got.date) : "", got.name || ""].filter(Boolean).join("  ·  ");
      return dom.el("li", { class: "commendation" }, [
        dom.el("span", { class: "commendation-title", lang: lang, text: c.title || c.id }),
        c.text ? dom.el("span", { class: "commendation-text", lang: lang, text: c.text }) : null,
        when ? dom.el("span", { class: "commendation-when", text: t("ui.commend.earnedOn", { when: when }) }) : null
      ].filter(Boolean));
    }));
  }

  UI.commend = { list: list, drawEnding: drawEnding, drawRecords: drawRecords };
})();
