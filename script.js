(function () {
  "use strict";
  var buttons = document.querySelectorAll(".filter button");
  var items = document.querySelectorAll(".cards > li");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var want = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      items.forEach(function (li) {
        li.hidden = !(want === "all" || li.getAttribute("data-group") === want);
      });
    });
  });
})();

(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!btn) return;
  function sync() {
    var light = root.getAttribute("data-theme") === "light";
    var label = light ? "Switch to dark mode" : "Switch to light mode";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    if (meta) meta.setAttribute("content", light ? "#F4F6FA" : "#0D1320");
  }
  btn.addEventListener("click", function () {
    var light = root.getAttribute("data-theme") !== "light";
    if (light) root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
    sync();
  });
  sync();
})();
