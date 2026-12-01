/*
 * Small page helpers shared by the interface files.
 *
 * Every interface file is an ordinary script that adds to one global, UI.
 * No modules: a page opened from disk cannot use them (docs/DESIGN.md 16).
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  const SVG_NS = "http://www.w3.org/2000/svg";

  function fill(node, attrs, children) {
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === "text") node.textContent = String(value);
        else node.setAttribute(key, value === true ? "" : String(value));
      });
    }
    if (children) {
      children.forEach(function (child) {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  /** Build an HTML element. `attrs.text` sets the text. Text is never read as HTML. */
  function el(tag, attrs, children) {
    return fill(document.createElement(tag), attrs, children);
  }

  /** Build an SVG element. */
  function svg(tag, attrs, children) {
    return fill(document.createElementNS(SVG_NS, tag), attrs, children);
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  }

  /** Replace everything inside `node` with `children`. */
  function swap(node, children) {
    clear(node);
    return fill(node, null, children);
  }

  function setText(node, value) {
    node.textContent = value === null || value === undefined ? "" : String(value);
  }

  function show(node, on) {
    node.hidden = !on;
  }

  /** "career" becomes "Career". */
  function capital(word) {
    const text = String(word || "");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /** True when the system asks for less motion (docs/DESIGN.md 15, Access). */
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /** True on phones and tablets, where the main pointer is a finger. */
  function coarsePointer() {
    return !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  }

  UI.dom = {
    el: el,
    svg: svg,
    byId: byId,
    clear: clear,
    swap: swap,
    setText: setText,
    show: show,
    capital: capital,
    reducedMotion: reducedMotion,
    coarsePointer: coarsePointer
  };
})();
