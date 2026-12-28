/* Two small enhancements, no libraries:
   1. data tables: <table data-src="file.json"> with <th data-key="field">
   2. filter and search on the News page */
(function () {
  "use strict";

  function el(tag, text, attrs) {
    var node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = text;
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    return node;
  }
  function words(s) { return s.toLowerCase().split(/\s+/).filter(Boolean); }
  function matches(text, terms) {
    return terms.every(function (t) { return text.indexOf(t) !== -1; });
  }
  function show(value) {
    return value === undefined || value === null ? "" : String(value).trim();
  }
  // Numbers sort as numbers (first component of a list), the rest as text.
  function compare(a, b) {
    var x = parseFloat(a), y = parseFloat(b);
    var nx = /^\s*[-+.\d]/.test(a) && !isNaN(x), ny = /^\s*[-+.\d]/.test(b) && !isNaN(y);
    if (nx && ny && x !== y) return x - y;
    return a.localeCompare(b, "en", { numeric: true });
  }

  function dataTable(table) {
    var heads = Array.prototype.slice.call(table.querySelectorAll("th"));
    var keys = heads.map(function (th) { return th.dataset.key; });
    var body = table.appendChild(el("tbody"));
    var paged = table.hasAttribute("data-paged");
    var size = paged ? 10 : Infinity, page = 0, rows = [], found = [], sort = null;

    var tools = el("div", null, { "class": "tools" });
    var label = el("label", "Search ", { "class": "search" });
    var input = label.appendChild(el("input", null, { type: "search" }));
    tools.appendChild(label);
    if (paged) {
      var sizeLabel = el("label", "Show ");
      var select = sizeLabel.appendChild(el("select"));
      [["10", 10], ["50", 50], ["All", Infinity]].forEach(function (o) {
        select.appendChild(el("option", o[0], { value: o[1] }));
      });
      select.addEventListener("change", function () { size = Number(select.value); page = 0; draw(); });
      tools.appendChild(sizeLabel);
    }
    var scroll = el("div", null, { "class": "table-scroll" });
    table.parentNode.insertBefore(tools, table);
    table.parentNode.insertBefore(scroll, table);
    scroll.appendChild(table);

    var foot = el("div", null, { "class": "tools" });
    var count = foot.appendChild(el("span", "Loading…", { "class": "count", role: "status" }));
    var pager = foot.appendChild(el("div", null, { "class": "filters" }));
    var prev = pager.appendChild(el("button", "Previous", { type: "button" }));
    var next = pager.appendChild(el("button", "Next", { type: "button" }));
    prev.addEventListener("click", function () { page--; draw(); });
    next.addEventListener("click", function () { page++; draw(); });
    pager.hidden = true;
    foot.style.marginTop = ".75rem";
    scroll.parentNode.insertBefore(foot, scroll.nextSibling);

    function cell(row, i) {
      var td = el("td"), text = row.cells[i];
      if (i === 0 && table.dataset.link) {
        var id = text.replace(":", "_");
        if (table.dataset.linkCase === "lower") id = id.toLowerCase();
        td.appendChild(el("a", text, { href: table.dataset.link.replace("{id}", id) }));
      } else if (heads[i].hasAttribute("data-code")) {
        td.appendChild(el("code", text));
      } else {
        td.textContent = text;
      }
      return td;
    }

    function update() {
      var terms = words(input.value);
      found = rows.filter(function (r) { return matches(r.text, terms); });
      if (sort) found.sort(function (a, b) { return sort.dir * compare(a.cells[sort.col], b.cells[sort.col]); });
      page = 0;
      draw();
    }

    function draw() {
      var start = size === Infinity ? 0 : page * size;
      var end = Math.min(start + size, found.length);
      body.textContent = "";
      found.slice(start, end).forEach(function (row) {
        var tr = body.appendChild(el("tr"));
        keys.forEach(function (_, i) { tr.appendChild(cell(row, i)); });
      });
      count.textContent = found.length
        ? (start + 1) + "–" + end + " of " + found.length
        : "No entries match this search.";
      pager.hidden = found.length <= size;
      prev.disabled = page === 0;
      next.disabled = end >= found.length;
    }

    heads.forEach(function (th, i) {
      var button = el("button", th.textContent, { type: "button" });
      th.textContent = "";
      th.appendChild(button);
      button.addEventListener("click", function () {
        var dir = sort && sort.col === i ? -sort.dir : 1;
        sort = { col: i, dir: dir };
        heads.forEach(function (h) { h.removeAttribute("aria-sort"); });
        th.setAttribute("aria-sort", dir === 1 ? "ascending" : "descending");
        update();
      });
    });
    input.addEventListener("input", update);

    fetch(table.dataset.src)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (json) {
        rows = json.data.map(function (d) {
          var cells = keys.map(function (k) { return show(d[k]); });
          return { cells: cells, text: cells.join(" ").toLowerCase() };
        });
        update();
      })
      .catch(function () {
        count.textContent = "The table could not be loaded. ";
        count.appendChild(el("a", "Open the data file", { href: table.dataset.src }));
      });
  }

  function news(tools) {
    var buttons = Array.prototype.slice.call(tools.querySelectorAll("[data-category]"));
    var input = tools.querySelector("[data-news-search]");
    var none = document.querySelector("[data-news-none]");
    var years = Array.prototype.slice.call(document.querySelectorAll(".year"));
    var category = "";

    function update() {
      var terms = words(input.value), total = 0;
      years.forEach(function (year) {
        var shown = 0;
        year.querySelectorAll("li").forEach(function (li) {
          var ok = (!category || li.dataset.categories.split(" ").indexOf(category) !== -1) &&
                   matches(li.textContent.toLowerCase(), terms);
          li.hidden = !ok;
          if (ok) shown++;
        });
        year.hidden = !shown;
        total += shown;
      });
      none.hidden = total > 0;
    }
    function choose(name) {
      category = name;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.category === name)); });
      update();
    }
    // Links such as /news/#news-Papers open the matching category.
    function fromHash() {
      var name = location.hash.replace("#news-", "");
      if (buttons.some(function (b) { return b.dataset.category === name; })) choose(name);
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var name = b.dataset.category;
        history.replaceState(null, "", name ? "#news-" + name : location.pathname);
        choose(name);
      });
    });
    input.addEventListener("input", update);
    window.addEventListener("hashchange", fromHash);
    tools.hidden = false;
    fromHash();
  }

  document.querySelectorAll("table[data-src]").forEach(dataTable);
  var tools = document.querySelector("[data-news-tools]");
  if (tools) news(tools);
})();
