(function () {
  var form = document.querySelector(".site-search");
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  var status = document.getElementById("search-status");
  if (!form || !input || !results || typeof SearchIndex === "undefined") return;

  var articles = SearchIndex.articles || [];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    return safe.replace(new RegExp(escapeRegExp(query), "gi"), function (match) {
      return "<mark>" + match + "</mark>";
    });
  }

  function snippet(text, query) {
    var lower = text.toLowerCase();
    var needle = query.toLowerCase();
    var index = needle ? lower.indexOf(needle) : 0;
    if (index < 0) index = 0;
    var start = Math.max(0, index - 36);
    var excerpt = text.slice(start, start + 140);
    if (start > 0) excerpt = "…" + excerpt;
    if (start + 140 < text.length) excerpt += "…";
    return highlight(excerpt, query);
  }

  function render(query) {
    var q = query.trim();
    results.innerHTML = "";

    if (!q) {
      status.textContent = "输入关键词，检索地球栏目的文章标题和正文。";
      return;
    }

    var matches = articles.filter(function (article) {
      var haystack = (article.title + " " + article.text).toLowerCase();
      return haystack.indexOf(q.toLowerCase()) !== -1;
    });

    if (!matches.length) {
      status.textContent = "没有找到匹配「" + q + "」的地球文章。";
      return;
    }

    status.textContent = "找到 " + matches.length + " 篇地球文章。";
    matches.forEach(function (article) {
      var item = document.createElement("article");
      item.className = "search-hit";
      item.innerHTML =
        '<p class="search-hit__meta"><time>' +
        escapeHtml(article.time) +
        "</time></p>" +
        '<h2><a href="' +
        escapeHtml(article.path) +
        '">' +
        highlight(article.title, q) +
        "</a></h2>" +
        "<p>" +
        snippet(article.text, q) +
        "</p>";
      results.appendChild(item);
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    render(input.value);
  });

  input.addEventListener("input", function () {
    render(input.value);
  });

  var params = new URLSearchParams(window.location.search);
  var initial = params.get("q") || "";
  if (initial) {
    input.value = initial;
  }
  render(input.value);
})();
