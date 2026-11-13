/* Language switcher: closes the <details> menu on outside click or Escape.
   The menu itself works without JavaScript (plain <details> + links). */
(function () {
  var menus = document.querySelectorAll(".lang-switch details");
  if (!menus.length) return;

  document.addEventListener("click", function (e) {
    menus.forEach(function (d) {
      if (d.open && !d.contains(e.target)) d.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    menus.forEach(function (d) {
      if (!d.open) return;
      d.removeAttribute("open");
      var s = d.querySelector("summary");
      if (s) s.focus();
    });
  });
})();
