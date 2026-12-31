// 布谷音盒 BuguBox 宣传站脚本（无外部依赖）
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  // 顶部导航：滚动后加投影 / 分隔线
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 移动端菜单
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 导航「作者链接」下拉：悬停由 CSS 控制，点击切换并支持点击外部 / Esc 关闭
  var dropdowns = Array.prototype.slice.call(document.querySelectorAll(".nav-dropdown"));
  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector(".nav-dropdown-toggle");
    if (!btn) return;
    var setOpen = function (open) {
      dd.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!dd.classList.contains("is-open"));
    });
    dd.addEventListener("mouseenter", function () { btn.setAttribute("aria-expanded", "true"); });
    dd.addEventListener("mouseleave", function () {
      if (!dd.classList.contains("is-open")) btn.setAttribute("aria-expanded", "false");
    });
    dd.querySelectorAll(".nav-dropdown-menu a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
  });
  document.addEventListener("click", function (e) {
    dropdowns.forEach(function (dd) {
      if (!dd.contains(e.target)) {
        dd.classList.remove("is-open");
        var btn = dd.querySelector(".nav-dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    dropdowns.forEach(function (dd) {
      dd.classList.remove("is-open");
      var btn = dd.querySelector(".nav-dropdown-toggle");
      if (btn) { btn.setAttribute("aria-expanded", "false"); btn.blur(); }
    });
  });

  // 滚动渐显
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 0.06 + "s";
      io.observe(el);
    });
  }

  // 子页内锚点：同页时平滑滚动（CSS 已处理），跨页直接跳转即可
})();
