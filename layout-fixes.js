(function () {
  function wrapRawHoneyFaq() {
    var heading = Array.prototype.find.call(document.querySelectorAll("h2"), function (h) {
      return (h.textContent || "").trim() === "Raw Honey FAQ";
    });
    if (!heading) return;
    var root = heading.nextElementSibling;
    if (!root) return;
    Array.prototype.slice.call(root.children).forEach(function (item) {
      if (item.tagName === "DETAILS") return;
      var q = item.querySelector(":scope > h3");
      if (!q) return;
      var details = document.createElement("details");
      details.className = "faq-item border-b border-line py-2";
      var summary = document.createElement("summary");
      summary.className = "min-h-11";
      summary.appendChild(q);
      details.appendChild(summary);
      Array.prototype.slice.call(item.childNodes).forEach(function (node) {
        details.appendChild(node);
      });
      item.replaceWith(details);
    });
  }

  function wrapBlogFaq() {
    var heading = Array.prototype.find.call(document.querySelectorAll("h2"), function (h) {
      return (h.textContent || "").trim() === "Frequently asked questions";
    });
    if (!heading) return;
    var node = heading.nextElementSibling;
    while (node && node.tagName !== "H2") {
      if (node.tagName === "DETAILS") {
        node = node.nextElementSibling;
        continue;
      }
      if (node.tagName !== "H3") {
        node = node.nextElementSibling;
        continue;
      }
      var answers = [];
      var sib = node.nextElementSibling;
      while (sib && sib.tagName !== "H3" && sib.tagName !== "H2" && sib.tagName !== "DETAILS") {
        answers.push(sib);
        sib = sib.nextElementSibling;
      }
      var details = document.createElement("details");
      details.className = "faq-item";
      var summary = document.createElement("summary");
      summary.className = "min-h-11";
      node.parentNode.insertBefore(details, node);
      summary.appendChild(node);
      details.appendChild(summary);
      answers.forEach(function (answer) {
        details.appendChild(answer);
      });
      node = sib;
    }
  }

  function wrapSources() {
    var heading = Array.prototype.find.call(document.querySelectorAll("h2"), function (h) {
      return (h.textContent || "").trim() === "Sources";
    });
    if (!heading || heading.closest("details.sources-block")) return;
    var details = document.createElement("details");
    details.className = "sources-block";
    var summary = document.createElement("summary");
    summary.className = "min-h-11 mt-12 font-serif text-3xl text-ink sm:text-4xl";
    summary.textContent = "Sources";
    heading.parentNode.insertBefore(details, heading);
    details.appendChild(summary);
    var node = heading.nextElementSibling;
    heading.remove();
    var taken = 0;
    while (node && taken < 2) {
      var next = node.nextElementSibling;
      if (node.tagName === "P" || node.tagName === "UL") {
        details.appendChild(node);
        taken += 1;
      } else {
        break;
      }
      node = next;
    }
  }

  function enhanceCarousel() {
    document.querySelectorAll('[aria-label="Photos from our apiary"] button[aria-label^="Go to photo"]').forEach(function (btn) {
      var current = btn.getAttribute("aria-current") === "true";
      btn.className = "inline-flex h-11 w-11 items-center justify-center";
      var dot = btn.querySelector(".dot");
      if (!dot) {
        btn.textContent = "";
        dot = document.createElement("span");
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
      }
      dot.className = "dot h-2.5 w-2.5 rounded-full " + (current ? "bg-ink" : "bg-ink/25");
    });
    document.querySelectorAll('[aria-label="Photos from our apiary"] button[aria-label="Previous photo"], [aria-label="Photos from our apiary"] button[aria-label="Next photo"]').forEach(function (btn) {
      btn.classList.remove("h-10", "w-10");
      btn.classList.add("h-11", "w-11");
    });
  }

  function collapseFooter() {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    document.querySelectorAll('footer nav[aria-label^="Footer"]').forEach(function (nav) {
      if (nav.querySelector(":scope > details.footer-group")) return;
      var label = nav.querySelector(":scope > p");
      var list = nav.querySelector(":scope > ul");
      if (!label || !list) return;
      var details = document.createElement("details");
      details.className = "footer-group";
      var summary = document.createElement("summary");
      summary.className = "min-h-11 font-sans text-xs uppercase tracking-[0.16em] text-leaf";
      summary.textContent = label.textContent;
      details.appendChild(summary);
      details.appendChild(list);
      label.remove();
      nav.appendChild(details);
    });
  }

  function apply() {
    wrapRawHoneyFaq();
    wrapBlogFaq();
    wrapSources();
    enhanceCarousel();
    collapseFooter();
  }

  function isNextPage() {
    return !!document.querySelector('script[src*="/_next/"]');
  }

  function schedule() {
    apply();
    setTimeout(apply, 250);
    setTimeout(apply, 1000);
    setTimeout(apply, 2500);
  }

  if (isNextPage()) {
    // Wait until Next.js hydration finishes so React does not replace the new markup.
    window.addEventListener("load", function () {
      setTimeout(schedule, 400);
    });
  } else {
    apply();
    document.addEventListener("DOMContentLoaded", apply);
    window.addEventListener("load", schedule);
  }
})();
