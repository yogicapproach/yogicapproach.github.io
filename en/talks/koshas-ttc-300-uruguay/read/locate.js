/* locate.js — open the reader at one moment: ?t=SECONDS&q=first words of the passage (talks#30).
   The transcript search links here. `t` picks the paragraph, `q` the words inside it: the search
   text and the article differ in case, punctuation and spelling, so words are matched loosely. */
(function (root) {
  "use strict";

  // Lower-case words without accents, with their offsets in the text.
  function words(text) {
    var out = [], re = /[\p{L}\p{N}\p{M}]+/gu, m;
    while ((m = re.exec(text || ""))) {
      out.push({ w: m[0].normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), start: m.index, end: m.index + m[0].length });
    }
    return out;
  }

  // Index of the last marker at or before t (2 s slack: cue starts are rounded), else the first.
  function pickMarker(times, t) {
    var hit = 0;
    for (var i = 0; i < times.length; i++) if (times[i] <= t + 2) hit = i;
    return hit;
  }

  // The stretch of `text` that shares most words with `q`; null when fewer than 60 % match.
  function findPassage(text, q) {
    var W = words(text), Q = words(q), n = Q.length, best = 0, at = -1;
    if (!n) return null;
    for (var i = 0; i + n <= Math.max(W.length, n); i++) {
      var left = Q.map(function (x) { return x.w; }), same = 0;
      for (var j = i; j < i + n && j < W.length; j++) {
        var k = left.indexOf(W[j].w);
        if (k > -1) { left.splice(k, 1); same++; }
      }
      if (same > best) { best = same; at = i; }
    }
    if (best / n < 0.6) return null;
    return { start: W[at].start, end: W[Math.min(at + n, W.length) - 1].end };
  }

  // Mark the passage in the rendered article and scroll to it. When the article does not have these
  // words there (e.g. an aside it leaves out), mark the paragraph for that time and show `note` above it.
  function openAt(el, t, q, note) {
    var marks = Array.prototype.slice.call(el.querySelectorAll(".ts[data-t]"));
    if (!marks.length) return;
    var k = pickMarker(marks.map(function (m) { return +m.dataset.t; }), t);
    var from = marks[k], to = marks[k + 1];

    // text nodes between this time marker and the next one
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], text = "", node;
    while ((node = walker.nextNode())) {
      if (from.contains(node) || !(from.compareDocumentPosition(node) & 4)) continue;   // 4 = node follows
      if (to && !(node.compareDocumentPosition(to) & 4)) break;
      nodes.push({ node: node, start: text.length });
      text += node.data;
    }
    var hit = findPassage(text, q), target = from;
    if (hit) {
      var first = null;
      nodes.forEach(function (x) {
        var a = Math.max(hit.start - x.start, 0), b = Math.min(hit.end - x.start, x.node.data.length);
        if (a >= b) return;
        var range = document.createRange(), mark = document.createElement("mark");
        range.setStart(x.node, a); range.setEnd(x.node, b);
        range.surroundContents(mark);
        first = first || mark;
      });
      target = first;
    } else {
      from.parentNode.classList.add("moment");
      if (q) {
        var p = document.createElement("p");
        p.className = "moment-note"; p.textContent = note || "";
        from.parentNode.parentNode.insertBefore(p, from.parentNode);
      }
    }
    target.scrollIntoView({ block: "center" });
  }

  var Locate = { words: words, pickMarker: pickMarker, findPassage: findPassage, openAt: openAt };
  if (typeof module !== "undefined" && module.exports) module.exports = Locate;
  root.Locate = Locate;
})(typeof window !== "undefined" ? window : this);
