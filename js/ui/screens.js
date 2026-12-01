/*
 * The screens around the game: title, origin, ending, and the error screen
 * (docs/DESIGN.md 6.1, 6.3, and 15). The career screen is drawn by main.js
 * with meters.js and card.js.
 *
 * `words` carries the pack's own words for a turn and a run ("season" and
 * "career" in the first pack), from Game.packInfo.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const dom = UI.dom;

  const NAMES = ["loading", "error", "title", "origin", "career", "ending", "records"];
  let current = "loading";
  let originMeters = null;
  let endingMeters = null;

  /** Show one screen and hide the rest. */
  function show(name) {
    NAMES.forEach(function (n) { dom.show(dom.byId("screen-" + n), n === name); });
    dom.byId("app").setAttribute("data-screen", name);
    current = name;
  }

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  function fullName(player) {
    const name = (player && player.name) || "";
    const nick = player && player.nick ? "“" + player.nick + "”" : "";
    return [name, nick].filter(Boolean).join(" ");
  }

  function problemItems(problems) {
    return (problems || []).map(function (line) { return dom.el("li", { text: line }); });
  }

  // ---- title ---------------------------------------------------------------

  /**
   * The games installed, when there is more than one: each pack's title, its
   * pitch, and how far the player has got in it. The one in play is pressed.
   */
  function packPicker(packs, onPick) {
    const box = dom.byId("pack-picker");
    dom.show(box, packs.length > 1);
    dom.swap(dom.byId("pack-list"), packs.map(function (p) {
      const button = dom.el("button", {
        class: "pack-choice", type: "button", "data-pack": p.id,
        "aria-pressed": p.current ? "true" : "false"
      }, [
        dom.el("span", { class: "pack-name", text: p.title }),
        p.pitch ? dom.el("span", { class: "pack-pitch", text: p.pitch }) : null,
        dom.el("span", { class: "pack-summary", text: p.summary })
      ].filter(Boolean));
      button.addEventListener("click", function () { if (!p.current && typeof onPick === "function") onPick(p.id); });
      return button;
    }));
  }

  /** options: { gameTitle, packTitle, words, records, problems, saved, packs, onPick } */
  /** Ask before a new career replaces the saved one, or stop asking. */
  function confirmNew(on, words) {
    words = words || { run: "career" };
    dom.setText(dom.byId("btn-start"), on ? "Yes, start over" : "New " + words.run);
    dom.setText(dom.byId("title-confirm"), on ? "Your saved " + words.run + " ends if you start a new one." : "");
    dom.show(dom.byId("title-confirm"), on);
    dom.byId("btn-start").classList.toggle("is-confirming", on);
  }

  function title(options) {
    const words = options.words;
    const records = options.records;

    // The pack's game title, else its title, else the app's name; the pack's
    // title goes under a game title that differs from it (DESIGN.md 14.20).
    const appName = document.querySelector('meta[name="application-name"]');
    const head = options.gameTitle || options.packTitle || (appName && appName.getAttribute("content")) || "";
    const sub = options.gameTitle && options.packTitle && options.packTitle !== options.gameTitle ? options.packTitle : "";
    dom.setText(dom.byId("game-title"), head);
    dom.setText(dom.byId("game-pack"), sub);
    dom.show(dom.byId("game-pack"), !!sub);
    packPicker(options.packs || [], options.onPick);
    dom.setText(dom.byId("game-tagline"),
      "One card a " + words.turn + ". Two choices. Four meters. " +
      "Let any meter reach either end and the " + words.run + " is over.");
    // A saved career comes first. Starting a new one replaces it, so that
    // button asks once before it does (see main.js).
    const saved = options.saved || null;
    const resume = dom.byId("btn-resume");
    const start = dom.byId("btn-start");
    dom.show(resume, !!saved);
    start.classList.toggle("btn-primary", !saved);
    if (saved) {
      const cal = saved.calendar || {};
      dom.setText(dom.byId("btn-resume-label"), "Continue");
      dom.setText(dom.byId("btn-resume-detail"), [
        saved.origin && saved.origin.title,
        saved.rank && saved.rank.title,
        cal.season && cal.year ? cal.season + ", year " + cal.year : ""
      ].filter(Boolean).join("  ·  "));
      resume.setAttribute("aria-label", "Continue: " + dom.byId("btn-resume-detail").textContent);
    }
    confirmNew(false, words);
    dom.show(dom.byId("btn-records"), !!records && records.careers > 0);

    const line = dom.byId("title-records");
    if (records && records.careers > 0) {
      dom.setText(line, [
        plural(records.careers, words.run),
        "best Legacy " + records.bestLegacy,
        "endings " + records.endingsFound + " of " + records.endingsTotal
      ].join("  ·  "));
      dom.show(line, true);
    } else {
      dom.show(line, false);
    }

    // DESIGN.md 16: the game plays normally without storage and says so once.
    const storage = dom.byId("notice-storage");
    dom.setText(storage, "Progress will not be kept. This browser is not letting the page store anything.");
    dom.show(storage, !!records && records.persistent === false);

    UI.art.titleScene(dom.byId("title-scene"), options.titleArt || null);

    const problems = options.problems || [];
    dom.show(dom.byId("title-problems"), problems.length > 0);
    dom.setText(dom.byId("title-problems-summary"), plural(problems.length, "content problem"));
    dom.swap(dom.byId("title-problems-list"), problemItems(problems));

    show("title");
  }

  // ---- origin --------------------------------------------------------------

  /**
   * A life's name with its nickname in the middle, as the cast names read:
   * "Prospero \u201cDime\u201d Ferrante". From a records life or view.last.
   */
  function lifeName(life) {
    const name = String((life && life.name) || "");
    const nick = life && life.nick ? "\u201c" + life.nick + "\u201d" : "";
    const first = String((life && life.first) || "");
    if (!nick) return name;
    if (first && name.indexOf(first + " ") === 0) return first + " " + nick + name.slice(first.length);
    return [name, nick].filter(Boolean).join(" ");
  }

  /** A title from `{ id, title }`, or a bare id or title. */
  function titleOf(x) {
    return x && typeof x === "object" ? String(x.title || x.id || "") : String(x || "");
  }

  /**
   * "Before you: Ottavia Sabatino, Capo, Alone (Betrayal)." from view.last
   * (DESIGN.md 14.9), or "" when there was no life before.
   */
  function beforeLine(last) {
    if (!last || typeof last !== "object" || !last.name) return "";
    const type = last.type ? (TYPE_WORDS[last.type] || dom.capital(last.type)) : "";
    const ending = titleOf(last.ending).replace(/[.!?]+$/, "");
    const parts = [lifeName(last), titleOf(last.rank), ending ? ending + (type ? " (" + type + ")" : "") : ""];
    return "Before you: " + parts.filter(Boolean).join(", ") + ".";
  }

  /**
   * "Heir to Ottavia Sabatino, Capo." when this run is the heir of view.last
   * (view.heir, DESIGN.md 14.11), or "" when there is no last life.
   */
  function heirLine(last) {
    if (!last || typeof last !== "object" || !last.name) return "";
    return "Heir to " + [lifeName(last), titleOf(last.rank)].filter(Boolean).join(", ") + ".";
  }

  /** Who you are this time. `view` is in phase "origin". */
  function origin(view, words) {
    const o = view.origin || {};
    const before = view.heir === true ? heirLine(view.last) || beforeLine(view.last) : beforeLine(view.last);
    dom.setText(dom.byId("origin-before"), before);
    dom.show(dom.byId("origin-before"), !!before);
    UI.art.portrait(dom.byId("origin-art"), o.art || null);
    dom.setText(dom.byId("origin-title"), o.title || "");
    originName(view, "");
    if (!originMeters) originMeters = UI.meters.create(dom.byId("origin-meters"));
    originMeters.render(view.meters);
    originMeters.clearMarks();
    dom.setText(dom.byId("btn-begin"), "Begin");
    show("origin");
    dom.byId("screen-origin").querySelector(".origin-scroll").scrollTop = 0;
  }

  /**
   * The parts of the origin screen that follow the name: who you are, the
   * blurb (which can use the name), and the name field. `error` is a message
   * to show under the field, or "".
   */
  function originName(view, error) {
    const o = view.origin || {};
    dom.setText(dom.byId("origin-who"), [
      fullName(view.player),
      view.calendar ? "Age " + view.calendar.age : "",
      view.rank ? view.rank.title : ""
    ].filter(Boolean).join("  ·  "));
    dom.setText(dom.byId("origin-blurb"), o.blurb || "");
    const input = dom.byId("origin-name-input");
    if (!error) input.value = (view.player && view.player.name) || "";
    input.setAttribute("aria-invalid", error ? "true" : "false");
    dom.setText(dom.byId("origin-name-error"), error || "");
    dom.show(dom.byId("origin-name-error"), !!error);
  }

  // ---- ending --------------------------------------------------------------

  const TYPE_WORDS = { death: "Death", arrest: "Arrest", betrayal: "Betrayal" };
  const RECORD_WORDS = {
    bestLegacy: function (r) { return "Best Legacy: " + r.bestLegacy; },
    longestSeasons: function (r, words) { return "Longest " + words.run + ": " + plural(r.longestSeasons, words.turn); },
    highestRank: function (r) { return "Highest rank: " + (r.highestRank ? r.highestRank.title : ""); }
  };

  function row(label, value) {
    return [dom.el("dt", { text: label }), dom.el("dd", { text: value })];
  }

  /**
   * The ending, the career summary, and the records.
   * `view` is in phase "ended". `records` is Game.records() read after the end.
   */
  function ending(view, records, words) {
    const e = view.ending || {};
    const cal = view.calendar || {};

    UI.art.endingIcon(dom.byId("ending-icon"), e.art || null, e.type);
    dom.byId("screen-ending").setAttribute("data-type", e.type || "");
    dom.setText(dom.byId("ending-type"), TYPE_WORDS[e.type] || dom.capital(e.type || "The end"));
    dom.setText(dom.byId("ending-title"), e.title || "");

    const tags = [];
    if (e.isNew) tags.push("New ending");
    if (e.originOnly && view.origin) tags.push("Only " + view.origin.title + " ends this way");
    dom.swap(dom.byId("ending-tags"), tags.map(function (t) { return dom.el("li", { class: "tag", text: t }); }));
    dom.show(dom.byId("ending-tags"), tags.length > 0);

    dom.setText(dom.byId("ending-text"), e.text || "");
    dom.setText(dom.byId("ending-epitaph"), e.epitaph || "");
    dom.show(dom.byId("ending-epitaph"), !!e.epitaph);

    drawOpened(e.opened);

    let summary = [];
    summary = summary.concat(row("Name", fullName(view.player) || "Nobody"));
    if (view.origin) summary = summary.concat(row("Origin", view.origin.title));
    if (view.rank) summary = summary.concat(row("Rank", view.rank.title));
    summary = summary.concat(row("Lasted",
      plural(view.turn, words.turn) + (cal.season ? ", to " + cal.season + " of year " + cal.year : "") +
      (cal.age !== undefined ? ", age " + cal.age : "")));
    summary = summary.concat(row("Legacy", String(view.legacy)));
    const drift = e.cause && e.cause.ongoing && typeof e.cause.ongoing === "object" ? e.cause.ongoing : null;
    if (drift && (drift.label || drift.id)) {
      // DESIGN.md 14.16: a running effect took the meter to its end.
      summary = summary.concat(row("Because of", [
        drift.label || drift.id,
        e.cause.card ? "from " + e.cause.card + (e.cause.choice ? ": “" + e.cause.choice + "”" : "") : "",
        typeof e.cause.ago === "string" ? e.cause.ago : ""
      ].filter(Boolean).join(", ")));
    } else if (e.cause && e.cause.card) {
      summary = summary.concat(row("Ended by", e.cause.card + (e.cause.choice ? ": “" + e.cause.choice + "”" : "")));
    }
    dom.swap(dom.byId("ending-summary"), summary);

    if (!endingMeters) endingMeters = UI.meters.create(dom.byId("ending-meters"));
    endingMeters.render(view.meters);
    endingMeters.clearMarks();
    UI.chart.career(dom.byId("ending-chart"), view.history, view.meters, words);

    const lines = [];
    if (records) {
      // On a first career every record is new, which says nothing.
      if (records.careers > 1) {
        (e.newRecords || []).forEach(function (key) {
          if (RECORD_WORDS[key]) lines.push(dom.el("li", { class: "is-new", text: "New record. " + RECORD_WORDS[key](records, words) }));
        });
      }
      lines.push(dom.el("li", { text: "Endings found: " + records.endingsFound + " of " + records.endingsTotal }));
      lines.push(dom.el("li", { text: dom.capital(words.run) + "s: " + records.careers + ". Best Legacy: " + records.bestLegacy + "." }));
    }
    dom.swap(dom.byId("ending-records"), lines);
    dom.setText(dom.byId("ending-seed"), "Seed " + view.seed);
    dom.setText(dom.byId("btn-again"), "New " + words.run);

    show("ending");
    dom.byId("ending-scroll").scrollTop = 0;
  }

  /**
   * DESIGN.md 14.13: one line for each origin this life opened, "A new life
   * is open: The Widow.", with its portrait when the engine gives one.
   */
  function openedList(opened) {
    if (!Array.isArray(opened)) return [];
    const seen = {};
    return opened.filter(function (o) {
      if (!o || typeof o !== "object") return false;
      const key = String(o.id || o.title || "");
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  function drawOpened(opened) {
    const list = dom.byId("ending-opened");
    const shown = openedList(opened);
    dom.swap(list, shown.map(function (o) {
      const face = o.art ? dom.el("div", { class: "opened-face", "aria-hidden": "true" }) : null;
      if (face) UI.art.portrait(face, o.art);
      return dom.el("li", { class: "opened" + (face ? " has-face" : "") }, [
        face,
        dom.el("span", { class: "opened-text", text: "A new life is open: " + (o.title || o.id) + "." })
      ]);
    }));
    dom.show(list, shown.length > 0);
  }

  // ---- error ---------------------------------------------------------------

  /** Shown instead of a blank page (docs/DESIGN.md 14.3). */
  function error(message, problems, canRetry) {
    dom.setText(dom.byId("error-message"), message || "Something went wrong and the game did not say what.");
    const list = dom.byId("error-problems");
    dom.swap(list, problemItems(problems));
    dom.show(list, !!(problems && problems.length));
    dom.show(dom.byId("btn-retry"), canRetry !== false);
    show("error");
  }

  // ---- records ------------------------------------------------------------

  /** The records screen (DESIGN.md 6.4 and 15). `records` is Game.records(). */
  const TYPE_SINGLE = { death: "Death", arrest: "Arrest", betrayal: "Betrayal" };

  /**
   * The endings gallery (DESIGN.md 14.4, Game.endings). A found ending opens
   * to its text and epitaph. Endings not found yet are only counted, by type
   * and by the life that can reach them, never shown by title or text.
   */
  function drawGallery(endings, origins) {
    const head = dom.byId("records-endings-head");
    const list = dom.byId("records-endings");
    const ok = Array.isArray(endings) && endings.length > 0;
    dom.show(head, ok);
    if (!ok) {
      dom.show(list, false);
      dom.clear(list);
      drawToFind([], origins);
      return;
    }
    const found = endings.filter(function (e) { return e && e.found; });
    dom.setText(head, "Endings  ·  " + found.length + " of " + endings.length + " found");
    // Found endings as tiles that open to their text, in the pack's order.
    dom.show(list, found.length > 0);
    dom.swap(list, found.map(function (e) {
      const type = TYPE_SINGLE[e.type] || dom.capital(e.type || "Ending");
      const originTitle = e.origin ? ((origins[e.origin] && origins[e.origin].title) || e.origin) : "";
      const icon = dom.el("span", { class: "end-tile-icon", "aria-hidden": "true" });
      UI.art.endingIcon(icon, e.art || null, e.type);
      const body = [dom.el("p", { class: "end-tile-text", text: e.text || "" })];
      if (e.epitaph) body.push(dom.el("p", { class: "end-tile-epitaph", text: e.epitaph }));
      const tile = dom.el("details", { class: "end-tile" }, [
        dom.el("summary", {}, [
          icon,
          dom.el("span", { class: "end-tile-title", text: e.title || e.id }),
          dom.el("span", { class: "end-tile-type", text: [type, originTitle && "only " + originTitle].filter(Boolean).join("  ·  ") })
        ]),
        dom.el("div", { class: "end-tile-body" }, body)
      ]);
      const item = dom.el("li", {}, [tile]);
      // An open ending takes the full row (a class, not :has, for older browsers).
      tile.addEventListener("toggle", function () { item.classList.toggle("is-open", tile.open); });
      return item;
    }));
    drawToFind(endings.filter(function (e) { return e && !e.found; }), origins);
  }

  const TYPE_PLURAL = { death: "deaths", arrest: "arrests", betrayal: "betrayals" };

  /**
   * The endings not found yet, as one short line per life: how many of each
   * type are left. Any life first, then each origin in the pack's order.
   * Never a title or text, the same as a locked tile showed before.
   */
  function drawToFind(locked, origins) {
    const head = dom.byId("records-tofind-head");
    const list = dom.byId("records-tofind");
    const groups = [{ id: "", title: "Any life", left: {}, total: 0 }];
    const byId = { "": groups[0] };
    Object.keys(origins).forEach(function (id) {
      byId[id] = { id: id, title: (origins[id] && origins[id].title) || id, left: {}, total: 0 };
      groups.push(byId[id]);
    });
    locked.forEach(function (e) {
      const key = e.origin || "";
      if (!byId[key]) { byId[key] = { id: key, title: key, left: {}, total: 0 }; groups.push(byId[key]); }
      const g = byId[key];
      const type = e.type || "ending";
      g.left[type] = (g.left[type] || 0) + 1;
      g.total += 1;
    });
    const rows = groups.filter(function (g) { return g.total > 0; });
    dom.show(head, rows.length > 0);
    dom.show(list, rows.length > 0);
    dom.setText(head, "Still to find  ·  " + locked.length);
    dom.swap(list, rows.map(function (g) {
      const order = ["death", "arrest", "betrayal"];
      const types = Object.keys(g.left).sort(function (a, b) {
        const ia = order.indexOf(a), ib = order.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (a < b ? -1 : a > b ? 1 : 0);
      });
      const counts = types.map(function (type) {
        const n = g.left[type];
        const word = n === 1 ? (TYPE_SINGLE[type] || dom.capital(type)).toLowerCase() : (TYPE_PLURAL[type] || type + "s");
        return n + " " + word;
      }).join(", ");
      return dom.el("li", { class: "to-find-row" + (g.id ? "" : " is-any") }, [
        dom.el("span", { class: "to-find-who", text: g.title }),
        dom.el("span", { class: "to-find-what", text: counts })
      ]);
    }));
  }

  /**
   * The portrait wall (DESIGN.md 14.9): the last lives, newest first, each
   * with its portrait, name, origin, rank, ending, and Legacy. Hidden when the
   * records have none (a first career, or an engine from before 14.9).
   */
  function drawWall(lives, words) {
    const head = dom.byId("records-wall-head");
    const list = dom.byId("records-wall");
    const shown = Array.isArray(lives) ? lives.filter(function (l) { return l && typeof l === "object"; }).slice(0, 12) : [];
    dom.show(head, shown.length > 0);
    dom.show(list, shown.length > 0);
    dom.setText(head, "Last " + words.run + "s  \u00b7  " + shown.length + ", newest first");
    // A family (DESIGN.md 14.11): life i is the heir of life i + 1 when it
    // says so. Every life in a chain gets the family rail, and an heir names
    // the life before it, so the chain reads without color too.
    const family = shown.map(function () { return false; });
    shown.forEach(function (life, i) {
      if (life.heir === true && shown[i + 1]) { family[i] = true; family[i + 1] = true; }
    });
    dom.swap(list, shown.map(function (life, i) {
      const heirOf = life.heir === true && shown[i + 1] ? shown[i + 1] : null;
      const art = dom.el("span", { class: "wall-art", "aria-hidden": "true" });
      UI.art.portrait(art, (life.origin && typeof life.origin === "object" && life.origin.art) || null);
      const type = life.type ? (TYPE_SINGLE[life.type] || dom.capital(life.type)) : "";
      const ending = titleOf(life.ending);
      const legacy = Number(life.legacy);
      return dom.el("li", { class: "wall-life" + (life.type ? " is-" + life.type : "") + (family[i] ? " in-family" : "") + (heirOf ? " is-heir" : "") }, [
        dom.el("span", { class: "wall-top" }, [
          art,
          isFinite(legacy) ? dom.el("span", { class: "wall-legacy", text: "Legacy " + legacy }) : null
        ]),
        dom.el("span", { class: "wall-name", text: lifeName(life) || "Unknown" }),
        dom.el("span", { class: "wall-origin" }, [
          titleOf(life.origin),
          // DESIGN.md 14.14: a life the player picked rather than drew.
          life.chosen === true ? dom.el("span", { class: "wall-chosen", text: "Chosen" }) : null
        ]),
        dom.el("span", { class: "wall-rank", text: titleOf(life.rank) +
          // DESIGN.md 14.16: a life that stepped down shows how high it got.
          (life.peak && life.rank && life.peak.id && life.peak.id !== life.rank.id && titleOf(life.peak) ? "  \u00b7  once " + titleOf(life.peak) : "") }),
        dom.el("span", { class: "wall-end", text: [ending, type].filter(Boolean).join("  \u00b7  ") }),
        heirOf ? dom.el("span", { class: "wall-heir", text: "Heir to " + (lifeName(heirOf) || "the one before") }) : null
      ]);
    }));
  }

  /**
   * DESIGN.md 14.13: the origins not open yet, as id -> { hint, art }. Read
   * from records.closed [{ id, hint }], else origins[id].open === false, else
   * the ids missing from records.open. Empty for an engine from before.
   */
  function closedOrigins(r, origins) {
    const out = {};
    const text = function (x) { return typeof x === "string" ? x : ""; };
    const add = function (id, c) {
      if (!(id in origins) || out[id]) return;
      const o = origins[id] || {};
      out[id] = { hint: text(c && c.hint) || text(o.hint), art: (c && c.art) || o.art || null };
    };
    if (Array.isArray(r.closed)) {
      r.closed.forEach(function (c) {
        if (c && typeof c === "object" && typeof c.id === "string") add(c.id, c);
        else if (typeof c === "string") add(c, null);
      });
    } else if (Array.isArray(r.open)) {
      Object.keys(origins).forEach(function (id) { if (r.open.indexOf(id) < 0) add(id, null); });
    } else {
      Object.keys(origins).forEach(function (id) { if (origins[id] && origins[id].open === false) add(id, null); });
    }
    // A life already lived is never shown as closed.
    Object.keys(out).forEach(function (id) { if (origins[id] && Number(origins[id].careers) > 0) delete out[id]; });
    return out;
  }

  function recordsScreen(records, words, endings) {
    const r = records || {};
    let summary = [];
    summary = summary.concat(row(dom.capital(words.run) + "s", String(r.careers || 0)));
    summary = summary.concat(row("Best Legacy", String(r.bestLegacy || 0)));
    summary = summary.concat(row("Longest", plural(r.longestSeasons || 0, words.turn)));
    summary = summary.concat(row("Highest rank", r.highestRank && r.highestRank.title ? r.highestRank.title : "None yet"));
    summary = summary.concat(row("Endings found", (r.endingsFound || 0) + " of " + (r.endingsTotal || 0)));
    dom.swap(dom.byId("records-summary"), summary);

    const origins = r.origins && typeof r.origins === "object" ? r.origins : {};
    const closed = closedOrigins(r, origins);
    const ids = Object.keys(origins);
    const openIds = ids.filter(function (id) { return !closed[id]; });
    const closedIds = ids.filter(function (id) { return !!closed[id]; });
    const lived = ids.filter(function (id) { return origins[id] && origins[id].careers > 0; }).length;
    dom.setText(dom.byId("records-lives-head"), closedIds.length
      ? "Lives  ·  " + lived + " lived  ·  " + openIds.length + " of " + ids.length + " open"
      : "Lives  ·  " + lived + " of " + ids.length + " lived");
    dom.swap(dom.byId("records-lives"), openIds.map(function (id) {
      const o = origins[id] || {};
      const careers = Number(o.careers) || 0;
      const detail = careers > 0
        ? plural(careers, words.run) + (r.lastOrigin === id ? "  ·  last played" : "")
        : "Not lived yet";
      return dom.el("li", { class: "life" + (careers > 0 ? "" : " is-unlived") }, [
        dom.el("span", { class: "life-title", text: o.title || id }),
        dom.el("span", { class: "life-best", text: careers > 0 ? "Best Legacy " + (Number(o.bestLegacy) || 0) : "" }),
        dom.el("span", { class: "life-detail", text: detail })
      ]);
    }).concat(closedIds.map(function (id) {
      const c = closed[id];
      const face = dom.el("div", { class: "life-face", "aria-hidden": "true" });
      UI.art.silhouette(face, c.art);
      return dom.el("li", { class: "life is-closed" }, [
        face,
        dom.el("span", { class: "life-title", text: "Not open yet" }),
        c.hint ? dom.el("span", { class: "life-hint", text: c.hint }) : null
      ]);
    })));

    drawWall(r.lives, words);
    drawGallery(endings, origins);

    show("records");
    dom.byId("records-scroll").scrollTop = 0;
  }

  UI.screens = {
    show: show,
    current: function () { return current; },
    title: title,
    origin: origin,
    originName: originName,
    ending: ending,
    error: error,
    records: recordsScreen,
    confirmNew: confirmNew,
    fullName: fullName,
    plural: plural,
    closedOrigins: closedOrigins
  };
})();
