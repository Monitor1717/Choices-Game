/*
 * daily.js
 *
 * The daily career (DESIGN.md 14.25): one career per pack per day, the same
 * for everyone. This file holds what the screens share about it: dates as a
 * player reads them, the result and share lines, the Daily section in
 * Records, and copying the share line.
 *
 * The engine owns the day and the records:
 *   Game.today()                 "YYYY-MM-DD", the device's local date
 *   Game.daily(pack)             { today, streak, bestStreak, best, played,
 *                                  days: [{ date, origin, name, ending: { id,
 *                                  title, type }, seasons, rank, legacy }] }
 *                                  (days newest first, one per date)
 *   view.daily                   the date of a daily career, else null
 *   view.ending.daily            { date, practice }
 *
 * Every word comes from the language table; dates use ui.date.long and the
 * month names there, so Spanish reads "3 de diciembre de 2026".
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  function t(key, slots) { return UI.lang.t(key, slots); }
  function game() { return window.Game || {}; }

  /** Whether the engine has daily careers at all. */
  function available() {
    const G = game();
    return typeof G.today === "function" && typeof G.daily === "function";
  }

  function today() {
    try { return available() ? game().today() : null; } catch (e) { return null; }
  }

  function parse(date) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ""));
    return m ? { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) } : null;
  }

  /** "3 December 2026", "3 de diciembre de 2026". */
  function longDate(date) {
    const p = parse(date);
    return p ? t("ui.date.long", { day: p.d, month: t("ui.month." + p.m), year: p.y }) : String(date || "");
  }

  /** "3 Dec", "3 dic". */
  function shortDate(date) {
    const p = parse(date);
    return p ? t("ui.date.short", { day: p.d, month: t("ui.monthShort." + p.m) }) : String(date || "");
  }

  /** The `n` dates up to and including `date`, newest first, by the calendar. */
  function lastDates(date, n) {
    const p = parse(date);
    if (!p) return [];
    const out = [];
    for (let i = 0; i < n; i++) {
      const d = new Date(p.y, p.m - 1, p.d - i, 12);
      out.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
    }
    return out;
  }

  /** The engine's daily record for a pack, or null. */
  function record(pack) {
    if (!available()) return null;
    try {
      const d = game().daily(pack);
      return d && typeof d === "object" ? d : null;
    } catch (e) {
      return null;
    }
  }

  function days(d) {
    return d && Array.isArray(d.days) ? d.days.filter(function (x) { return x && typeof x.date === "string"; }) : [];
  }

  /** Today's counted daily career, if there is one. */
  function playedToday(d) {
    const list = days(d);
    return d && list[0] && list[0].date === d.today ? list[0] : null;
  }

  function endingTitle(day) {
    return day && day.ending && (day.ending.title || day.ending.id) || "";
  }

  /** "The Canal, 41 seasons, Legacy 160". */
  function resultLine(day, words) {
    return t("ui.daily.result", {
      ending: endingTitle(day),
      length: UI.screens.plural(Number(day.seasons) || 0, words.turn),
      legacy: Number(day.legacy) || 0
    });
  }

  /**
   * The share line: plain text, no link. "Velden daily, 3 December 2026: The
   * Canal after 41 seasons, Head of Section, Legacy 160."
   */
  function shareLine(o, words) {
    const slots = {
      pack: o.pack || "",
      date: longDate(o.date),
      ending: o.ending || "",
      length: UI.screens.plural(Number(o.seasons) || 0, words.turn),
      rank: o.rank || "",
      legacy: Number(o.legacy) || 0
    };
    return t(o.rank ? "ui.daily.share" : "ui.daily.shareNoRank", slots);
  }

  /** Copy plain text. Resolves true when it reached the clipboard. */
  function copy(text) {
    const fallback = function () {
      const area = dom.el("textarea", { class: "copy-buffer", readonly: "readonly", "aria-hidden": "true", tabindex: "-1" });
      area.value = text;
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      area.remove();
      return ok;
    };
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
      }
    } catch (e) { /* the old way below */ }
    return Promise.resolve(fallback());
  }

  function row(label, value) {
    return [dom.el("dt", { text: label }), dom.el("dd", { text: value })];
  }

  /** The Daily section in Records: the streak, the best daily Legacy, the last 7 days. */
  function drawRecords(pack, words) {
    const d = record(pack);
    const list = days(d);
    const show = !!d && (list.length > 0 || Number(d.streak) > 0);
    ["records-daily-head", "records-daily-summary", "records-daily-days"].forEach(function (id) { dom.show(dom.byId(id), show); });
    if (!show) return;
    const streak = Number(d.streak) || 0;
    let summary = row(t("ui.daily.streak"), t("ui.daily.days", { n: streak }));
    const bestStreak = Number(d.bestStreak) || 0;
    if (bestStreak > streak) summary = summary.concat(row(t("ui.daily.bestStreak"), t("ui.daily.days", { n: bestStreak })));
    const best = d.best && isFinite(Number(d.best.legacy)) ? d.best : null;
    summary = summary.concat(row(t("ui.daily.bestLegacy"), best
      ? t("ui.daily.bestOn", { legacy: Number(best.legacy), date: shortDate(best.date) })
      : t("ui.records.noneYet")));
    dom.swap(dom.byId("records-daily-summary"), summary);

    const byDate = {};
    list.forEach(function (x) { byDate[x.date] = x; });
    dom.swap(dom.byId("records-daily-days"), lastDates(d.today || today(), 7).map(function (date) {
      const day = byDate[date];
      return dom.el("li", { class: "daily-day" + (day ? "" : " is-missed") }, [
        dom.el("span", { class: "daily-date", text: date === d.today ? t("ui.daily.today") : shortDate(date) }),
        dom.el("span", { class: "daily-result", text: day ? resultLine(day, words) : t("ui.daily.notPlayed") })
      ]);
    }));
  }

  UI.daily = {
    available: available,
    today: today,
    longDate: longDate,
    shortDate: shortDate,
    lastDates: lastDates,
    record: record,
    playedToday: playedToday,
    resultLine: resultLine,
    shareLine: shareLine,
    copy: copy,
    drawRecords: drawRecords
  };
})();
