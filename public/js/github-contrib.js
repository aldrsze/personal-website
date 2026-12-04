/* GitHub Contribution Graph: fetches activity and renders the built-in dynamic graph. */
(function () {
  var host = document.getElementById("gh-graph");
  if (!host) return;

  var user = (window.SITE && window.SITE.github && window.SITE.github.user) || "aldrsze";
  if (!user) return;

  var CACHE_KEY = "gh_contrib_" + user;
  var CACHE_TTL = 3600 * 1000; // 1 hour

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) {
      for (var k in props) {
        if (k === "style" && typeof props[k] === "object") {
          for (var s in props[k]) n.style[s] = props[k][s];
        } else if (k.startsWith("data-") || k === "aria-hidden") {
          n.setAttribute(k, props[k]);
        } else {
          n[k] = props[k];
        }
      }
    }
    (kids || []).forEach(function (c) {
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function renderGraph(data) {
    var contributions = data.contributions || [];
    if (!contributions.length) return false;

    var totalCount = 0;
    if (data.total && typeof data.total.lastYear === "number") {
      totalCount = data.total.lastYear;
    } else {
      for (var i = 0; i < contributions.length; i++) {
        totalCount += contributions[i].count || 0;
      }
    }

    var totalText = totalCount.toLocaleString("en-US") + " contributions in the last year";

    // Prepare grid cells with weekday padding
    var firstDate = new Date(contributions[0].date + "T00:00:00");
    var firstDay = firstDate.getDay(); // 0 = Sun ... 6 = Sat

    var cells = [];
    for (var p = 0; p < firstDay; p++) {
      cells.push(el("span", { className: "gh-pad", "aria-hidden": "true" }));
    }

    var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var monthSpans = [];
    var lastMonth = -1;

    for (var c = 0; c < contributions.length; c++) {
      var item = contributions[c];
      var d = new Date(item.date + "T00:00:00");
      var count = item.count || 0;
      var dateLabel = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      var title = (count === 0 ? "No" : count) + " contribution" + (count === 1 ? "" : "s") + " on " + dateLabel;

      cells.push(el("span", {
        className: "gh-cell",
        "data-l": item.level != null ? item.level : 0,
        "data-date": item.date,
        title: title
      }));

      // Month calculation per week column
      var colIndex = Math.floor(cells.length / 7);
      var currentMonth = d.getMonth();
      if (currentMonth !== lastMonth && d.getDate() <= 7) {
        monthSpans.push({ col: colIndex + 1, name: monthNames[currentMonth] });
        lastMonth = currentMonth;
      }
    }

    // Trailing padding to complete last column
    while (cells.length % 7 !== 0) {
      cells.push(el("span", { className: "gh-pad", "aria-hidden": "true" }));
    }

    var numCols = Math.ceil(cells.length / 7);

    // Build Month row
    var monthsRow = el("div", { className: "gh-months" });
    monthsRow.style.setProperty("--cols", numCols);
    monthSpans.forEach(function (m) {
      if (m.col <= numCols - 1 || numCols <= 2) {
        var s = el("span", null, [m.name]);
        s.style.gridColumnStart = m.col;
        monthsRow.appendChild(s);
      }
    });

    // Build Grid
    var grid = el("div", { className: "gh-grid" }, cells);

    var inner = el("div", { className: "gh-inner" }, [monthsRow, grid]);
    var scroll = el("div", { className: "gh-scroll" }, [inner]);

    // Legend
    var legend = el("div", { className: "gh-legend", "aria-hidden": "true" }, [
      el("span", null, ["Less"]),
      el("span", { className: "gh-cell", "data-l": "0" }),
      el("span", { className: "gh-cell", "data-l": "1" }),
      el("span", { className: "gh-cell", "data-l": "2" }),
      el("span", { className: "gh-cell", "data-l": "3" }),
      el("span", { className: "gh-cell", "data-l": "4" }),
      el("span", null, ["More"])
    ]);

    var frag = document.createDocumentFragment();
    frag.appendChild(el("p", { className: "gh-total" }, [totalText]));
    frag.appendChild(scroll);
    frag.appendChild(legend);

    host.replaceChildren(frag);
    return true;
  }

  // Check cache first for instant render
  var cached = null;
  try {
    var raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.data) {
        cached = parsed;
        renderGraph(parsed.data);
      }
    }
  } catch (e) {}

  // Fetch fresh data if needed
  var shouldFetch = !cached || (Date.now() - cached.time > CACHE_TTL);
  if (shouldFetch) {
    var api = "https://github-contributions-api.jogruber.de/v4/" + encodeURIComponent(user) + "?y=last";
    fetch(api)
      .then(function (res) {
        if (!res.ok) throw new Error("API error " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (renderGraph(data)) {
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: data }));
          } catch (e) {}
        }
      })
      .catch(function () {
        if (!cached) {
          // Keep fallback link visible
          host.innerHTML = '<p class="gh-msg"><a href="https://github.com/' + encodeURIComponent(user) + '" target="_blank" rel="noopener">View GitHub activity on github.com</a></p>';
        }
      });
  }
})();
