/* ============================================================
   Solvec build record · builds the page from timeline-data.js
   Nothing in here needs editing to add a step.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.SOLVEC_TIMELINE || [];

  var TRACKS = {
    platform: "Platform",
    research: "Research",
    data: "Data",
    product: "Product",
    ops: "Ops",
    company: "Company"
  };
  var MONTHS_LONG = ["January","February","March","April","May","June",
                     "July","August","September","October","November","December"];

  var list = document.getElementById("timeline-list");
  var filtersEl = document.getElementById("filters");
  var searchEl = document.getElementById("q");
  var emptyEl = document.getElementById("tl-empty");
  var controlsEl = document.getElementById("controls");
  var blankEl = document.getElementById("tl-blank");
  if (!list) { return; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function periodLabel(p) {
    var q = p.split("-");
    return MONTHS_LONG[parseInt(q[1], 10) - 1] + " " + q[0];
  }

  /* oldest first: the record reads forwards, from founding to what is still ahead */
  var items = DATA.slice().sort(function (a, b) {
    return a.date > b.date ? 1 : a.date < b.date ? -1 : 0;
  });

  /* ---------- nothing recorded yet ---------- */
  if (!items.length) {
    if (controlsEl) { controlsEl.hidden = true; }
    if (blankEl) { blankEl.hidden = false; }
    return;
  }
  if (blankEl) { blankEl.hidden = true; }

  /* ---------- build ---------- */
  var rendered = [];
  var periodNodes = {};
  var lastPeriod = null;

  function labelled(cls, label, text) {
    var w = el("div", "tl-note " + cls);
    w.appendChild(el("span", "tl-note-label", label));
    w.appendChild(el("p", null, text));
    return w;
  }

  items.forEach(function (item) {
    var period = item.date.slice(0, 7);

    if (period !== lastPeriod) {
      var head = el("li", "tl-year");
      head.appendChild(el("h3", null, periodLabel(period)));
      head.appendChild(el("span", "rule"));
      var cnt = el("span", "tl-year-n", "");
      head.appendChild(cnt);
      list.appendChild(head);
      periodNodes[period] = { node: head, countNode: cnt };
      lastPeriod = period;
    }

    var cls = "tl-item reveal";
    if (item.status === "planned") { cls += " is-planned"; }
    if (item.kind === "error") { cls += " is-error"; }
    var li = el("li", cls);

    /* no per-entry date: the month heading above carries the timing */
    var rail = el("div", "tl-rail");
    rail.appendChild(el("span", "tl-dot"));
    li.appendChild(rail);

    var body = el("div", "tl-body");

    var head2 = el("div", "tl-head");
    head2.appendChild(el("h4", null, item.title));
    if (item.status === "planned") { head2.appendChild(el("span", "tl-flag", "Planned")); }
    if (item.kind === "error") { head2.appendChild(el("span", "tl-flag is-error-flag", "Went wrong")); }
    if (item.track && TRACKS[item.track]) { head2.appendChild(el("span", "tl-track", TRACKS[item.track])); }
    if (item.where) { head2.appendChild(el("span", "tl-where", item.where)); }
    body.appendChild(head2);

    if (item.summary) { body.appendChild(el("p", "tl-summary", item.summary)); }

    if (item.detail && item.detail.length) {
      var ul = el("ul", "bullets");
      item.detail.forEach(function (d) { ul.appendChild(el("li", null, d)); });
      body.appendChild(ul);
    }

    /* images: one renders full width, several render as a grid */
    if (item.images && item.images.length) {
      var shots = el("div", "tl-shots" + (item.images.length > 1 ? " is-grid" : ""));
      item.images.forEach(function (im) {
        var fig = el("figure", "tl-shot");
        var img = document.createElement("img");
        img.src = im.src;
        img.alt = im.alt || im.caption || item.title;
        img.loading = "lazy";
        fig.appendChild(img);
        if (im.caption) { fig.appendChild(el("figcaption", null, im.caption)); }
        shots.appendChild(fig);
      });
      body.appendChild(shots);
    }

    if (item.problem) { body.appendChild(labelled("is-problem", "Problem", item.problem)); }
    if (item.fix)     { body.appendChild(labelled("is-fix", "Fix", item.fix)); }
    if (item.lesson)  { body.appendChild(labelled("is-lesson", "Note", item.lesson)); }

    if (item.page) {
      var more = el("a", "read-more", item.pageLabel || "Read the full story");
      more.href = item.page;
      more.appendChild(el("span", null, "\u2192"));
      body.appendChild(more);
    }

    if (item.links && item.links.length) {
      var foot = el("div", "tl-foot");
      (item.links || []).forEach(function (l) {
        var a = el("a", "tl-link", l.label);
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        foot.appendChild(a);
      });
      body.appendChild(foot);
    }

    li.appendChild(body);
    list.appendChild(li);

    rendered.push({
      node: li,
      period: period,
      track: item.track || "",
      haystack: [
        item.title, item.summary, item.where,
        (item.detail || []).join(" "),
        item.problem, item.fix, item.lesson,
        (item.images || []).map(function (im) { return im.caption || ""; }).join(" "),
        TRACKS[item.track] || "",
        item.kind === "error" ? "error went wrong" : ""
      ].join(" ").toLowerCase()
    });
  });

  /* ---------- filter chips ---------- */
  var counts = {};
  rendered.forEach(function (r) { counts[r.track] = (counts[r.track] || 0) + 1; });
  var errCount = items.filter(function (i) { return i.kind === "error"; }).length;
  var activeTrack = "all";

  function chip(key, label, n) {
    var li = el("li");
    var b = el("button", "chip");
    b.type = "button";
    b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
    b.dataset.track = key;
    b.appendChild(document.createTextNode(label));
    b.appendChild(el("span", "n", String(n)));
    b.addEventListener("click", function () {
      activeTrack = key;
      Array.prototype.forEach.call(filtersEl.querySelectorAll(".chip"), function (c) {
        c.setAttribute("aria-pressed", c.dataset.track === key ? "true" : "false");
      });
      apply();
    });
    li.appendChild(b);
    return li;
  }

  if (filtersEl) {
    filtersEl.innerHTML = "";
    filtersEl.appendChild(chip("all", "Everything", rendered.length));
    Object.keys(TRACKS).forEach(function (k) {
      if (counts[k]) { filtersEl.appendChild(chip(k, TRACKS[k], counts[k])); }
    });
    if (errCount) { filtersEl.appendChild(chip("__error", "Went wrong", errCount)); }
  }

  /* ---------- rail end-caps, per visible month ---------- */
  function markRailEnds() {
    var first = {}, last = {};
    rendered.forEach(function (r) {
      r.node.classList.remove("is-first", "is-last");
      if (r.node.hidden) { return; }
      if (!first[r.period]) { first[r.period] = r.node; }
      last[r.period] = r.node;
    });
    Object.keys(first).forEach(function (p) { first[p].classList.add("is-first"); });
    Object.keys(last).forEach(function (p) { last[p].classList.add("is-last"); });
  }

  /* ---------- filter + search ---------- */
  function apply() {
    var q = (searchEl && searchEl.value || "").trim().toLowerCase();
    var per = {};
    var shown = 0;

    rendered.forEach(function (r) {
      var trackOk = activeTrack === "all" ||
                    (activeTrack === "__error" ? r.node.classList.contains("is-error")
                                               : r.track === activeTrack);
      var ok = trackOk && (!q || r.haystack.indexOf(q) !== -1);
      r.node.hidden = !ok;
      if (ok) {
        shown++;
        per[r.period] = (per[r.period] || 0) + 1;
        r.node.classList.add("is-visible");
      }
    });

    Object.keys(periodNodes).forEach(function (p) {
      var n = per[p] || 0;
      periodNodes[p].node.hidden = n === 0;
      periodNodes[p].countNode.textContent = n + (n === 1 ? " step" : " steps");
    });

    markRailEnds();
    if (emptyEl) { emptyEl.hidden = shown !== 0; }
  }

  if (searchEl) { searchEl.addEventListener("input", apply); }

  Object.keys(periodNodes).forEach(function (p) {
    var n = rendered.filter(function (r) { return r.period === p; }).length;
    periodNodes[p].countNode.textContent = n + (n === 1 ? " step" : " steps");
  });
  markRailEnds();
})();
