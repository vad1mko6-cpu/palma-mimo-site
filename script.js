/* ============================================================
   ПАЛЬМА — интерактив одностраничника
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Шапка: фон при прокрутке ---------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-stuck", window.scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Мобильное меню ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  var closeNav = function () {
    if (!nav || !burger) return;
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Вкладки меню ---------- */
  var tabs = document.querySelectorAll(".tab");
  var panels = document.querySelectorAll(".panel");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.dataset.tab;

      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      panels.forEach(function (p) {
        p.classList.toggle("is-active", p.id === id);
      });

      if (history.replaceState) history.replaceState(null, "", "#" + id);
    });
  });

  /* ---------- Карта: статичная картинка -> интерактивная ---------- */
  var mapBox = document.getElementById("mapBox");
  var mapToggle = document.getElementById("mapToggle");
  if (mapBox && mapToggle) {
    mapToggle.addEventListener("click", function () {
      mapBox.classList.add("is-live");
    });
  }

  /* ---------- Статус «открыто / закрыто» ---------- */
  var status = document.getElementById("openStatus");
  if (status) {
    var now = new Date();
    var day = now.getDay(); // 0 = вс
    var hour = now.getHours() + now.getMinutes() / 60;
    var openAt = (day === 0 || day === 6) ? 9 : 8; // сб–вс с 9:00, пн–пт с 8:00
    var closeAt = 21;

    if (hour >= openAt && hour < closeAt) {
      status.textContent = "● Сейчас открыто — до " + closeAt + ":00";
      status.classList.add("is-open");
    } else {
      status.textContent = "● Сейчас закрыто — откроемся в " + openAt + ":00";
    }
  }
})();
