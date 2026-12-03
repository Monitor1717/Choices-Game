/*
 * The card (docs/DESIGN.md 4 and 15).
 *
 * Draws one card: background, portrait, speaker, text, and after a choice the
 * chosen label, the result line, and any notes. It also turns a drag or a
 * swipe on the card into "lean" and "choose".
 *
 * Every string comes from the engine already filled in. Text is always set as
 * text, never as HTML.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});

  // Every word the shell shows comes from the language table (DESIGN.md 14.24).
  function t(key, slots) { return UI.lang.t(key, slots); }
  const dom = UI.dom;

  const LEAN_AT = 18;   // px of drag before the card counts as leaning
  const TAP_SLOP = 8;   // px a pointer may wander and still count as a tap
  const LEAVE_MS = 190; // how long the card takes to fly off, matched in css/game.css

  /**
   * handlers:
   *   canDrag()                    true while a card is waiting for a choice
   *   onLean(side, armed)          side is "left", "right", or null. armed: letting go now chooses
   *   onChoose(side)
   *   onTap()                      a press on the card with no drag
   */
  // DESIGN.md 14.16: what a result started or stopped, as lines for the card
  // and for screen readers. `names` maps meter ids to names; `words` may carry
  // the pack's ongoingStarted and ongoingStopped.
  function ongoingLines(result, names, words) {
    const w = words || {};
    const pick = function (key, fallback) { return typeof w[key] === "string" && w[key].trim() ? w[key].trim() : fallback; };
    const startWord = pick("ongoingStarted", t("ui.word.ongoingStarted"));
    const stopWord = pick("ongoingStopped", t("ui.word.ongoingStopped"));
    const turn = pick("turn", t("ui.word.turn"));
    const labelOf = function (e) { return typeof e === "string" ? e : (e && (e.label || e.id)) || ""; };
    const lines = [];
    (Array.isArray(result && result.started) ? result.started : []).forEach(function (e) {
      const label = labelOf(e);
      if (!label) return;
      const per = e && e.per && typeof e.per === "object" ? e.per : {};
      const moves = Object.keys(per).filter(function (id) { return Number(per[id]); }).map(function (id) {
        const n = Number(per[id]);
        return ((names && names[id]) || dom.capital(id)) + " " + (n > 0 ? "+" : "") + n;
      });
      const left = Number(e.left);
      const how = moves.length
        ? " " + t(left > 0 ? "ui.ongoing.movesFor" : "ui.ongoing.movesUntil", {
          moves: moves.join(t("ui.listComma")), turn: turn, length: left > 0 ? UI.screens.plural(left, turn) : ""
        })
        : "";
      lines.push({ kind: "started", text: t("ui.ongoing.line", { word: startWord, label: label }) + how });
      if (e && typeof e.note === "string" && e.note.trim()) lines.push({ kind: "note", text: e.note.trim() });
    });
    (Array.isArray(result && result.stopped) ? result.stopped : []).forEach(function (e) {
      const label = labelOf(e);
      if (label) lines.push({ kind: "stopped", text: t("ui.ongoing.line", { word: stopWord, label: label }) });
    });
    return lines;
  }

  function create(handlers) {
    const card = dom.byId("card");
    const refs = {
      bg: dom.byId("card-bg"),
      portrait: dom.byId("card-portrait"),
      nameplate: dom.byId("card-nameplate"),
      speaker: dom.byId("card-speaker"),
      role: dom.byId("card-role"),
      body: dom.byId("card-body"),
      because: dom.byId("card-because"),
      text: dom.byId("card-text"),
      mark: dom.byId("card-reworded"),
      outcome: dom.byId("card-outcome"),
      chosen: dom.byId("card-chosen"),
      result: dom.byId("card-result"),
      notes: dom.byId("card-notes"),
      lean: dom.byId("card-lean"),
      stops: dom.byId("card-stops"),
      moment: dom.byId("card-moment"),
      momentKicker: dom.byId("card-moment-kicker"),
      momentTitle: dom.byId("card-moment-title"),
      momentNick: dom.byId("card-moment-nick")
    };
    let labels = { left: "", right: "" };
    let drag = null;
    // Flavor text (DESIGN.md 14.17): the reworded text and the written one,
    // and which of them shows. Only the player swaps them, with the mark or O.
    let flavor = null;
    let plain = "";

    function drawText() {
      const showWritten = !!flavor && flavor.showWritten;
      dom.setText(refs.text, !flavor ? plain : showWritten ? flavor.written : flavor.text);
      dom.show(refs.mark, !!flavor);
      refs.mark.setAttribute("aria-pressed", showWritten ? "true" : "false");
      dom.setText(refs.mark, t(showWritten ? "ui.card.asWritten" : "ui.card.reworded"));
      refs.mark.title = t(showWritten ? "ui.card.showReworded" : "ui.card.showWritten");
      refs.text.classList.toggle("is-reworded", !!flavor && !showWritten);
    }

    /** Swap between the reworded and the written text. Returns the text now showing, or "" with nothing to swap. */
    function toggleWritten() {
      if (!flavor) return "";
      flavor.showWritten = !flavor.showWritten;
      drawText();
      markMore();
      return flavor.showWritten ? flavor.written : flavor.text;
    }

    refs.mark.addEventListener("click", function () {
      const now = toggleWritten();
      if (now && handlers.onSwap) handlers.onSwap(flavor.showWritten, now);
    });

    function chooseDistance() {
      return Math.max(56, Math.min(120, card.offsetWidth * 0.26));
    }

    function follow(dx) {
      const limit = card.offsetWidth * 0.9;
      const x = Math.max(-limit, Math.min(limit, dx));
      const turn = dom.reducedMotion() ? 0 : x * 0.035;
      card.style.transform = "translateX(" + x + "px) rotate(" + turn + "deg)";
    }

    /** Mark the body when more text sits below what shows, so it reads as scrollable. */
    function markMore() {
      const b = refs.body;
      b.classList.toggle("has-more", b.scrollHeight - b.scrollTop > b.clientHeight + 2);
    }

    /** Show a new card, as it is in view.card. */
    /**
     * Show a card. `reworded`, when flavor rewrote it, is { text, written }:
     * the reworded text shows, with the mark that brings back the written one.
     */
    function show(data, reworded) {
      flavor = reworded && reworded.text && reworded.text !== data.text
        ? { text: reworded.text, written: data.text, showWritten: false } : null;
      labels = { left: data.left.label, right: data.right.label };

      UI.art.background(refs.bg, data.background || null);
      UI.art.describe(refs.bg, data.background || null);
      // Lifelines and promotions get their own frame (game.css).
      card.setAttribute("data-kind", data.kind || "");
      const speaker = data.speaker || null;
      card.classList.toggle("has-speaker", !!speaker);
      dom.show(refs.portrait, !!speaker);
      dom.show(refs.nameplate, !!speaker);
      if (speaker) {
        UI.art.portrait(refs.portrait, speaker.portrait || null);
        UI.art.describe(refs.portrait, speaker.portrait || null);
        dom.setText(refs.speaker, speaker.name);
        dom.setText(refs.role, speaker.line || "");
        dom.show(refs.role, !!speaker.line);
      } else {
        dom.clear(refs.portrait);
      }

      const because = data.because || null;
      dom.show(refs.because, !!because);
      if (because) {
        dom.setText(refs.because, t(because.ago ? "ui.card.becauseAgo" : "ui.card.because", { title: because.title, ago: because.ago }));
      }
      plain = data.text;
      drawText();

      // A lifeline names the ending it is holding off.
      const stops = data.stops || null;
      dom.show(refs.stops, !!(stops && stops.title));
      dom.setText(refs.stops, stops && stops.title ? t("ui.card.stops", { title: stops.title }) : "");

      dom.show(refs.outcome, false);
      dom.setText(refs.chosen, "");
      dom.setText(refs.result, "");
      dom.clear(refs.notes);

      card.classList.remove("is-result", "is-tight", "is-snug", "chose-left", "chose-right");
      card.setAttribute("aria-label", (speaker ? speaker.name + ". " : "") + (flavor ? flavor.text : data.text));
      refs.body.scrollTop = 0;
      lean(null, false);
      markMore();
    }

    /** Mark the chosen side and show the result line. `result` is view.result. */
    function showResult(result, names, words) {
      const side = result.side === "right" ? "right" : "left";
      card.classList.add("is-result", "chose-" + side);
      card.classList.remove("is-tight", "is-snug");
      dom.setText(refs.chosen, labels[side]);
      dom.setText(refs.result, result.text || "");
      dom.show(refs.result, !!result.text);
      const running = ongoingLines(result, names, words);
      dom.swap(refs.notes, (result.notes || []).map(function (note) {
        return dom.el("li", { text: note });
      }).concat(running.map(function (line) {
        return dom.el("li", { class: "note-" + line.kind, text: line.text });
      })));
      dom.show(refs.notes, !!((result.notes && result.notes.length) || running.length));

      // The promotion and nickname moment (DESIGN.md 14.7), and its reverse,
      // stepping down (14.16): the old title struck through, the new one written in.
      const promoted = result.promoted && result.promoted.title ? result.promoted : null;
      const demoted = !promoted && result.demoted && result.demoted.title ? result.demoted : null;
      const nick = typeof result.nickname === "string" && result.nickname ? result.nickname : "";
      dom.show(refs.moment, !!(promoted || demoted || nick));
      refs.moment.classList.toggle("is-down", !!demoted);
      dom.setText(refs.momentKicker, t(promoted ? "ui.result.promoted" : demoted ? "ui.result.demoted" : "ui.result.nickname"));
      if (demoted) {
        const from = demoted.from && demoted.from.title ? demoted.from.title : "";
        dom.swap(refs.momentTitle, [
          from ? dom.el("s", { class: "moment-from", text: from }) : null,
          from ? dom.el("span", { class: "moment-arrow", "aria-hidden": "true", text: " " }) : null,
          dom.el("span", { class: "moment-to", text: demoted.title })
        ]);
        refs.momentTitle.setAttribute("aria-label", from ? t("ui.result.struckOut", { from: from, title: demoted.title }) : t("ui.result.now", { title: demoted.title }));
      } else {
        refs.momentTitle.removeAttribute("aria-label");
        dom.setText(refs.momentTitle, promoted ? promoted.title : "“" + nick + "”");
      }
      dom.setText(refs.momentNick, promoted && nick ? t("ui.result.callYou", { nick: nick }) : "");
      dom.show(refs.momentNick, !!(promoted && nick));
      dom.show(refs.outcome, true);
      lean(null, false);
      // On a small screen a long card and a long result may not both fit.
      // The card has been read, so the result wins the space.
      const over = function () { return refs.body.scrollHeight > refs.body.clientHeight + 1; };
      if (over()) card.classList.add("is-tight");
      // Still too long: a promotion moment gets compact, so the result line
      // that pays it off is not the part left below the fold.
      if (over() && !refs.moment.hidden) card.classList.add("is-snug");
      refs.body.scrollTop = 0;
      markMore();
    }

    /** Tilt toward a side and show its label on the card. Pass null to straighten. */
    function lean(side, armed) {
      card.classList.toggle("lean-left", side === "left");
      card.classList.toggle("lean-right", side === "right");
      card.classList.toggle("is-armed", !!side && !!armed);
      dom.setText(refs.lean, side ? labels[side] : "");
      refs.lean.classList.toggle("is-on", !!side);
    }

    /** Send the card off toward a side. Returns how long to wait, in ms. */
    function leave(side) {
      lean(null, false);
      card.style.transform = "";
      if (dom.reducedMotion()) return 0;
      card.classList.add("is-leaving", side === "right" ? "to-right" : "to-left");
      return LEAVE_MS;
    }

    /** Bring the card in. Call after show(). */
    function enter() {
      card.classList.remove("is-leaving", "to-left", "to-right", "is-entering");
      card.style.transform = "";
      if (dom.reducedMotion()) return;
      void card.offsetWidth; // restart the animation
      card.classList.add("is-entering");
    }

    // ---- drag and swipe ----------------------------------------------------

    function endDrag(event, cancelled) {
      if (!drag || event.pointerId !== drag.id) return;
      const done = drag;
      drag = null;
      card.classList.remove("is-dragging");
      try { card.releasePointerCapture(event.pointerId); } catch (e) { /* already released */ }
      if (done.live && done.moved) {
        card.style.transform = "";
        if (!cancelled && done.side && Math.abs(done.dx) >= chooseDistance()) handlers.onChoose(done.side);
        else handlers.onLean(null, false);
      } else if (!cancelled && !done.moved) {
        handlers.onTap();
      }
    }

    refs.body.addEventListener("scroll", markMore, { passive: true });
    // The body changes size when the hint or the controls change below it.
    if (typeof ResizeObserver === "function") new ResizeObserver(markMore).observe(refs.body);
    else window.addEventListener("resize", markMore);

    card.addEventListener("pointerdown", function (event) {
      if (drag) return;
      // The reworded mark is a button of its own, not a place to start a drag.
      if (event.target && event.target.closest && event.target.closest("button")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drag = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        dx: 0, moved: false, side: null, armed: false, live: !!handlers.canDrag()
      };
      if (drag.live) {
        try { card.setPointerCapture(event.pointerId); } catch (e) { /* not supported: the drag still works inside the card */ }
      }
    });

    card.addEventListener("pointermove", function (event) {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.sqrt(dx * dx + dy * dy) > TAP_SLOP) drag.moved = true;
      if (!drag.live || !drag.moved) return;
      drag.dx = dx;
      card.classList.add("is-dragging");
      follow(dx);
      const side = dx <= -LEAN_AT ? "left" : dx >= LEAN_AT ? "right" : null;
      const armed = Math.abs(dx) >= chooseDistance();
      if (side !== drag.side || armed !== drag.armed) {
        drag.side = side;
        drag.armed = armed;
        handlers.onLean(side, armed);
      }
    });

    card.addEventListener("pointerup", function (event) { endDrag(event, false); });
    card.addEventListener("pointercancel", function (event) { endDrag(event, true); });
    // Dragging a picture or selected text would start the browser's own drag.
    card.addEventListener("dragstart", function (event) { event.preventDefault(); });

    return {
      node: card,
      show: show,
      showResult: showResult,
      lean: lean,
      leave: leave,
      enter: enter,
      toggleWritten: toggleWritten,
      isReworded: function () { return !!flavor; },
      isDragging: function () { return !!drag && drag.moved; },
      refit: markMore
    };
  }

  UI.card = { create: create, ongoingLines: ongoingLines };
})();
