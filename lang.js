// Shows one language at a time: the link's choice first, then the browser's. Stores nothing. Without scripts every language stays on the page.
(function () {
  var articles = {};
  document.querySelectorAll("article[lang]").forEach(function (a) { articles[a.id] = a; });
  var links = document.querySelectorAll(".langs a");
  document.documentElement.classList.add("js");
  function show(lang) {
    for (var key in articles) articles[key].hidden = key !== lang;
    document.documentElement.lang = lang;
    document.title = articles[lang].dataset.title;
    links.forEach(function (a) { a.setAttribute("aria-current", a.dataset.lang === lang ? "true" : "false"); });
  }
  function pick() {
    var hash = location.hash.slice(1);
    if (articles[hash]) return hash;
    return (navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en";
  }
  window.addEventListener("hashchange", function () { show(pick()); window.scrollTo(0, 0); });
  show(pick());
})();
