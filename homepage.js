(function () {
  var menuBtn = document.querySelector('button[aria-controls="mobile-nav"]');
  var menu = document.getElementById("mobile-nav");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) menu.removeAttribute("hidden");
      else menu.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Close" : "Menu";
    });
  }

  var gallery = document.querySelector('[aria-label="Photos from our apiary"]');
  if (gallery) {
    var track = gallery.querySelector(".flex");
    var slides = track ? track.children : [];
    var prev = gallery.querySelector('button[aria-label="Previous photo"]');
    var next = gallery.querySelector('button[aria-label="Next photo"]');
    var dots = gallery.querySelectorAll('button[aria-label^="Go to photo"]');
    var index = 0;
    function show(i) {
      if (!slides.length) return;
      index = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[index].offsetLeft, behavior: "smooth" });
      if (prev) prev.disabled = index === 0;
      dots.forEach(function (dot, n) {
        dot.setAttribute("aria-current", n === index ? "true" : "false");
        dot.className = "inline-flex h-11 w-11 items-center justify-center";
        var mark = dot.querySelector(".dot");
        if (!mark) {
          dot.textContent = "";
          mark = document.createElement("span");
          mark.setAttribute("aria-hidden", "true");
          dot.appendChild(mark);
        }
        mark.className = "dot h-2.5 w-2.5 rounded-full transition " + (n === index ? "bg-ink" : "bg-ink/25");
      });
    }
    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });
    dots.forEach(function (dot, n) {
      dot.addEventListener("click", function () { show(n); });
    });
  }

  document.querySelectorAll('button[aria-label^="Enlarge poster"]').forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      if (!img) return;
      var overlay = document.createElement("div");
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.style.cssText = "position:fixed;inset:0;z-index:80;background:rgba(28,22,14,.82);display:flex;align-items:center;justify-content:center;padding:1.25rem;";
      var full = document.createElement("img");
      full.src = img.currentSrc || img.src;
      full.alt = img.alt;
      full.style.cssText = "max-width:min(92vw,720px);max-height:88vh;width:auto;height:auto;background:#FBF7EF;";
      overlay.appendChild(full);
      overlay.addEventListener("click", function () { overlay.remove(); });
      document.body.appendChild(overlay);
    });
  });

  var loaded = false;
  function loadMailerLite() {
    if (loaded) return;
    loaded = true;
    window.ml = window.ml || function () {
      (window.ml.q = window.ml.q || []).push(arguments);
    };
    var s = document.createElement("script");
    s.src = "https://assets.mailerlite.com/js/universal.js";
    s.async = true;
    document.body.appendChild(s);
    window.ml("account", "2885262");
  }

  var newsletter = document.getElementById("newsletter");
  if (newsletter) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          loadMailerLite();
          io.disconnect();
        }
      }, { rootMargin: "240px 0px" });
      io.observe(newsletter);
    }
    newsletter.addEventListener("focusin", loadMailerLite);
    newsletter.addEventListener("pointerdown", loadMailerLite);
  }

  function loadAnalytics() {
    if (document.querySelector('script[data-website-id]')) return;
    var s = document.createElement("script");
    s.src = "https://cloud.umami.is/script.js";
    s.defer = true;
    s.setAttribute("data-website-id", "af21705b-fa23-40e5-aafb-7c1085693d9a");
    document.body.appendChild(s);
  }
  window.addEventListener("load", function () { setTimeout(loadAnalytics, 3500); });
})();
