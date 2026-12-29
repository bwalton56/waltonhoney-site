(function () {
  var ETSY_POSTERS =
    "https://waltonbeeprints.etsy.com/listing/4624174631/honey-bee-poster-set-of-6-bee-anatomy";
  var AMAZON = "https://www.amazon.com/author/brandonwalton";

  function sectionBy(main, test) {
    return Array.prototype.find.call(main.children, function (el) {
      return el.tagName === "SECTION" && test(el);
    });
  }

  function shrinkLogo() {
    var hero = document.querySelector("main > section:first-child");
    if (!hero) return;
    var framed = hero.querySelector('img[src="/logo.jpg"], img[src="/logo.webp"]');
    if (framed) {
      var node = framed;
      while (node.parentElement && node.parentElement !== hero) node = node.parentElement;
      if (node.parentElement === hero) node.remove();
    }
    Array.prototype.slice.call(hero.children).forEach(function (child) {
      if (child !== hero.firstElementChild && child.querySelector && !child.querySelector("h1") && !child.querySelector("img") && (child.textContent || "").trim() === "") {
        child.remove();
      }
    });
    if (!hero.querySelector("[data-hero-mark]")) {
      var mark = document.createElement("div");
      mark.className = "mx-auto flex max-w-6xl justify-center px-5 pt-4 sm:px-8";
      mark.setAttribute("data-hero-mark", "1");
      mark.innerHTML = '<img src="/mark.jpg" alt="" width="48" height="48" style="width:48px;height:48px" decoding="async"/>';
      hero.insertBefore(mark, hero.firstChild);
    }
    var photo = hero.querySelector('img[src*="apiary-sunset"]');
    if (photo) {
      photo.setAttribute("fetchpriority", "high");
      photo.removeAttribute("loading");
      photo.className = "mb-6 mt-4 h-44 w-full rounded-3xl border border-ink/15 object-cover sm:h-56 lg:absolute lg:inset-0 lg:mb-0 lg:mt-0 lg:h-full lg:rounded-none lg:border-0";
      var wrap = photo.closest("picture");
      if (!wrap) {
        wrap = document.createElement("picture");
        var mobile = document.createElement("source");
        mobile.media = "(max-width: 767px)";
        mobile.srcset = "/images/apiary-sunset-800.webp";
        mobile.type = "image/webp";
        var desk = document.createElement("source");
        desk.srcset = "/images/apiary-sunset-graded-16x9.webp";
        desk.type = "image/webp";
        photo.parentElement.insertBefore(wrap, photo);
        wrap.appendChild(mobile);
        wrap.appendChild(desk);
        wrap.appendChild(photo);
      }
      var relative = hero.querySelector(".relative");
      if (relative && wrap.parentElement === relative && relative.firstElementChild !== wrap) {
        relative.insertBefore(wrap, relative.firstChild);
      }
    }
    document.querySelectorAll("main img").forEach(function (img) {
      var src = img.getAttribute("src") || "";
      if (src.indexOf("apiary-sunset") !== -1) return;
      if (img.closest("header")) return;
      img.setAttribute("loading", "lazy");
    });
  }

  function updateHeroButtons() {
    var links = document.querySelectorAll("main a");
    links.forEach(function (a) {
      var text = (a.textContent || "").trim();
      if (text === "Get notified when honey is ready" || text === "Visit the shop →") {
        a.setAttribute("href", "/shop");
        a.textContent = "Visit the shop →";
      }
      if (text === "See the Honey Bee Poster Set" || text === "Pollinator Planting Guide →") {
        a.setAttribute("href", "/pollinator-planting-guide");
        a.textContent = "Pollinator Planting Guide →";
      }
    });
  }

  function simplifyPosters() {
    var edu = document.getElementById("education");
    if (!edu) return;
    var label = edu.querySelector("p.font-sans.text-xs");
    if (label && label.textContent.trim() === "03") label.remove();
    edu.querySelectorAll("p").forEach(function (p) {
      if ((p.textContent || "").indexOf("Scroll sideways to see all six — tap one") !== -1) p.remove();
    });
    edu.querySelectorAll("a").forEach(function (a) {
      if ((a.getAttribute("href") || "").indexOf("4624174631") !== -1) {
        var card = a.closest("li");
        if (card) a.remove();
      }
    });
    if (!edu.querySelector("[data-poster-etsy]") && !edu.querySelector('a[href*="4624174631"]')) {
      var list = edu.querySelector("ul");
      if (list) {
        var p = document.createElement("p");
        p.className = "mt-8";
        p.setAttribute("data-poster-etsy", "1");
        var a = document.createElement("a");
        a.href = ETSY_POSTERS;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className =
          "inline-flex min-h-11 items-center font-sans text-sm tracking-wide text-leaf underline decoration-leaf/40 underline-offset-4 hover:decoration-leaf";
        a.textContent = "Get the printable set on Etsy";
        p.appendChild(a);
        list.insertAdjacentElement("afterend", p);
      }
    }
  }

  function addAmazonLink() {
    var heading = document.getElementById("shop-strip-heading");
    if (!heading) return;
    var section = heading.closest("section");
    if (!section || section.querySelector("[data-amazon-books]") || section.querySelector('a[href="https://www.amazon.com/author/brandonwalton"]')) return;
    var p = document.createElement("p");
    p.className = "mt-4 text-base leading-relaxed text-ink-soft";
    p.setAttribute("data-amazon-books", "1");
    var a = document.createElement("a");
    a.href = AMAZON;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className =
      "font-semibold text-leaf underline decoration-leaf/40 underline-offset-4 hover:decoration-leaf";
    a.textContent = "Bee books on Amazon →";
    p.appendChild(a);
    var note = section.querySelector("p.mt-8");
    if (note) note.insertAdjacentElement("beforebegin", p);
    else section.querySelector("ul").insertAdjacentElement("afterend", p);
  }

  function mergeStory() {
    var beesHeading = document.getElementById("meet-the-bees-heading");
    var story = document.getElementById("story");
    if (!story) return;
    var num = story.querySelector("p.font-sans.text-xs.tracking-\\[0\\.2em\\]");
    story.querySelectorAll("p").forEach(function (p) {
      if (p.textContent.trim() === "05") p.remove();
    });
    if (story.getAttribute("data-story-merged") === "1") return;
    if (!document.getElementById("meet-the-bees-heading") && story.querySelector('a[href="/the-bees"]')) {
      story.setAttribute("data-story-merged", "1");
      return;
    }

    var beesSection = beesHeading ? beesHeading.closest("section") : null;
    var storyCopy = story.querySelector(".max-w-\\[62ch\\]") || story.querySelector("[class*='max-w-[62ch]']");
    if (!storyCopy) {
      story.querySelectorAll("div").forEach(function (d) {
        if (!storyCopy && d.className.indexOf("62ch") !== -1) storyCopy = d;
      });
    }
    if (storyCopy) {
      storyCopy.innerHTML =
        "<p>Everything we make begins out in the bee yards. The year turns on what the colonies are doing — building up in spring, working the summer flowers, and clustering against the winter cold.</p>" +
        "<p>Between batches, we share plain notes about the bees. The bees have a page of their own: how a colony is put together, who does which job, and what each season looks like from the hive stand.</p>";
    }
    if (beesSection) {
      var meet = beesSection.querySelector('a[href="/the-bees"]');
      var queen = beesSection.querySelector("figure");
      var host = story.querySelector(".mx-auto") || story;
      if (queen && !story.querySelector("[data-queen-photo]")) {
        queen.setAttribute("data-queen-photo", "1");
        host.appendChild(queen);
      }
      if (meet && storyCopy && !story.querySelector("[data-meet-bees]")) {
        var wrap = document.createElement("div");
        wrap.className = "mt-8";
        wrap.setAttribute("data-meet-bees", "1");
        wrap.appendChild(meet);
        storyCopy.insertAdjacentElement("afterend", wrap);
      }
      beesSection.remove();
    }
    story.setAttribute("data-story-merged", "1");
  }

  function combineEmail() {
    var newsletter = document.getElementById("newsletter");
    var waitlist = document.getElementById("waitlist");
    if (!newsletter) return;

    newsletter.querySelectorAll("p").forEach(function (p) {
      var text = p.textContent || "";
      if (text.indexOf("One short email a month") !== -1) p.remove();
    });

    var heading = document.getElementById("newsletter-heading");
    if (heading) {
      heading.classList.remove("sr-only");
      heading.className = "mt-2 font-serif text-4xl text-ink sm:text-5xl";
      heading.textContent = "Email from the bee yard";
    }

    if (newsletter.getAttribute("data-email-combined") === "1") return;
    if (document.getElementById("write-to-us") && newsletter.contains(document.getElementById("waitlist-form"))) {
      newsletter.setAttribute("data-email-combined", "1");
      return;
    }

    var embed = newsletter.querySelector(".ml-embedded");
    var waitForm = document.getElementById("waitlist-form");
    var messageForm = document.getElementById("message-form");
    var main = newsletter.parentElement;

    var grid = document.createElement("div");
    grid.className = "mt-8 grid gap-6 lg:grid-cols-2";
    grid.setAttribute("data-email-grid", "1");

    var buzz = document.createElement("div");
    buzz.className = "border border-ink/15 bg-card p-5 sm:p-6";
    buzz.innerHTML =
      '<h3 class="font-serif text-3xl text-ink">The Buzz</h3>' +
      '<p class="mt-2 text-base leading-relaxed text-ink-soft">One short email a month, plus a free honey bee coloring page. After you sign up, confirm from your inbox.</p>';
    if (embed) {
      var embedWrap = document.createElement("div");
      embedWrap.className = "mt-4";
      embedWrap.appendChild(embed);
      buzz.appendChild(embedWrap);
    }

    var waitCol = document.createElement("div");
    waitCol.id = "waitlist";
    waitCol.className = "scroll-mt-28";
    if (waitForm) waitCol.appendChild(waitForm);

    grid.appendChild(buzz);
    grid.appendChild(waitCol);

    var shell = newsletter.querySelector(".mx-auto") || newsletter;
    shell.querySelectorAll(":scope > div").forEach(function (d) {
      if (d.querySelector && d.querySelector(".ml-embedded") && d !== grid) d.remove();
    });
    shell.appendChild(grid);
    newsletter.setAttribute("data-email-combined", "1");

    if (messageForm && main && !document.getElementById("write-to-us")) {
      var write = document.createElement("section");
      write.id = "write-to-us";
      write.className = "border-t border-line";
      write.innerHTML =
        '<div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"><div class="max-w-2xl">' +
        '<h2 class="font-serif text-4xl text-ink sm:text-5xl">Write to us</h2>' +
        '<p class="mt-4 text-lg leading-relaxed text-ink-soft">A question about the bees, a classroom visit, or anything else.</p>' +
        "</div></div>";
      var box = document.createElement("div");
      box.className = "mt-8 max-w-2xl";
      box.appendChild(messageForm);
      write.firstChild.appendChild(box);
      main.appendChild(write);
    }

    if (waitlist && waitlist !== waitCol && waitlist.tagName === "SECTION") waitlist.remove();

    if (window.ml) {
      try {
        window.ml("account", "2885262");
      } catch (e) {}
    }
  }

  function reorder() {
    var main = document.getElementById("top");
    if (!main) return;
    var hero = main.querySelector("#hero-title") && main.querySelector("#hero-title").closest("section");
    var shop = document.getElementById("shop-strip-heading") && document.getElementById("shop-strip-heading").closest("section");
    var plant = document.getElementById("plant-band-heading") && document.getElementById("plant-band-heading").closest("section");
    var email = document.getElementById("newsletter");
    var posters = document.getElementById("education");
    var story = document.getElementById("story");
    var reviewHeading = Array.prototype.find.call(main.querySelectorAll("h2"), function (h) {
      return (h.textContent || "").indexOf("What a customer said") !== -1;
    });
    var review = reviewHeading ? reviewHeading.closest("section") : null;
    var write = document.getElementById("write-to-us");
    [hero, shop, plant, email, posters, story, review, write].forEach(function (el) {
      if (el) main.appendChild(el);
    });
  }

  function apply() {
    if (!document.getElementById("hero-title")) return;
    shrinkLogo();
    updateHeroButtons();
    simplifyPosters();
    addAmazonLink();
    mergeStory();
    combineEmail();
    reorder();
  }

  apply();
  document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", function () {
    apply();
    setTimeout(apply, 250);
    setTimeout(apply, 1000);
    setTimeout(apply, 2500);
    setTimeout(apply, 4000);
    setTimeout(apply, 6000);
  });
  var obs = new MutationObserver(function () {
    if (document.querySelector('main a[href="/?interest=Honey#waitlist-form"]')) apply();
    if (document.getElementById("meet-the-bees-heading") && document.getElementById("story") && document.getElementById("story").getAttribute("data-story-merged") !== "1") apply();
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () {
    obs.disconnect();
  }, 12000);
})();
