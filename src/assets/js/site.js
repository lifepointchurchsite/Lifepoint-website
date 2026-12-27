// Menu and help button toggles
(function () {
  function toggle(btn, panel, bodyClass) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
      if (bodyClass) document.body.classList.toggle(bodyClass, !open);
    });
  }
  var burger = document.querySelector(".hdr__burger");
  var menu = document.getElementById("menu");
  if (burger && menu) {
    var header = burger.closest(".hdr");
    var groups = Array.from(menu.querySelectorAll("details"));
    function syncMenuTop() { menu.style.setProperty("--menu-top", Math.ceil(header.getBoundingClientRect().height) + "px"); }
    if ("ResizeObserver" in window) new ResizeObserver(syncMenuTop).observe(header);
    else window.addEventListener("resize", syncMenuTop);
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") !== "true";
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      document.body.classList.toggle("menu-open", open);
      menu.hidden = !open;
      if (open) {
        syncMenuTop();
        menu.scrollTop = 0;
      } else {
        groups.forEach(function (group) { group.open = false; });
        burger.focus();
      }
    });
    // Keep the accordion compact on browsers without exclusive details support.
    groups.forEach(function (group) {
      group.addEventListener("toggle", function () {
        if (group.open) groups.forEach(function (other) { if (other !== group) other.open = false; });
      });
    });
  }
  var helpBtn = document.querySelector(".help__btn");
  var help = document.getElementById("help");
  if (helpBtn && help) toggle(helpBtn, help);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    [[burger, menu, "menu-open"], [helpBtn, help]].forEach(function (p) {
      if (p[0] && p[0].getAttribute("aria-expanded") === "true") p[0].click();
    });
  });
})();

// Show the help button after the first screen
(function () {
  var help = document.querySelector(".help");
  if (!help) return;
  function check() { help.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6); }
  window.addEventListener("scroll", check, { passive: true });
  check();
})();

// Gentle fade-up as sections scroll into view. Skipped for people who turn motion off.
(function () {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sel = ".centre-head, .split-head, .plan, .gcard, .step, .faq__head, .faq__list, .livegallery__grid img, .stats > div, .welcome, .closing, .lhe-inner, .htile, .campus, .card";
  var els = [].slice.call(document.querySelectorAll("main " + sel)).filter(function (el) {
    return el.getBoundingClientRect().top > window.innerHeight * 0.9 && !el.closest(".hero, .hhero");
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, sibs = el.parentNode ? [].slice.call(el.parentNode.children).filter(function (c) { return c.classList.contains("rv"); }) : [];
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 80 + "ms";
      el.classList.add("rv--in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach(function (el) { el.classList.add("rv"); io.observe(el); });
})();

// Load the decorative hero video only after the initial page has rendered.
(function () {
  var video = document.querySelector("video[data-video-desktop]");
  if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator.connection && navigator.connection.saveData)) return;
  function playHero() {
    if (!video.isConnected || document.hidden) return;
    video.src = matchMedia("(max-width: 640px)").matches ?
      video.dataset.videoMobile : video.dataset.videoDesktop;
    video.muted = true;
    video.play().catch(function () { /* Keep the poster if autoplay is blocked. */ });
  }
  function afterLoad() {
    setTimeout(function () {
      if ("requestIdleCallback" in window) requestIdleCallback(playHero, { timeout: 2000 });
      else playHero();
    }, 750);
  }
  if (document.readyState === "complete") afterLoad();
  else window.addEventListener("load", afterLoad, { once: true });
})();

// Avoid downloading YouTube players until a visitor chooses to watch a video.
document.querySelectorAll(".video-facade[data-video-id]").forEach(function (link) {
  link.addEventListener("click", function (e) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var id = link.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    e.preventDefault();
    var frame = document.createElement("iframe");
    frame.title = link.dataset.videoTitle;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&autoplay=1";
    link.replaceWith(frame);
    frame.focus();
  });
});
