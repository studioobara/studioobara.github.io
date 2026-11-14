/* Language switcher: saves locale to localStorage, closes menu on outside click / Escape. */
(function () {
  var KEY = "studioobara.lang";

  function saveLang(code) {
    if (!code) return;
    try {
      localStorage.setItem(KEY, code);
    } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".lang-switch a[lang]");
    if (a) saveLang(a.getAttribute("lang"));
  });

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
