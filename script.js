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
