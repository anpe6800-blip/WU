document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Stäng meny' : 'Öppna meny');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Öppna meny');
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});


document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.querySelector(".spotlight-carousel");
  if (!carousel) return;

  const viewport = carousel.querySelector(".testimonial-viewport");
  const track = carousel.querySelector(".testimonial-track");
  const cards = Array.from(track.querySelectorAll(".testimonial-card"));
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  const dotsContainer = carousel.querySelector(".testimonial-dots");

  if (!cards.length) return;



  // Bygg Spotlight-lager utan badge och utan litet citattecken
  cards.forEach((card) => {
    if (card.dataset.spotlightBuilt === "true") return;
    card.dataset.spotlightBuilt = "true";

    const bubble = card.querySelector(".speech-bubble");
    if (!bubble) return;

    const bgUrl = card.dataset.bg || "images/DSC09778_sv.jpg";
    const pull = card.dataset.pull || "»GRYMT DRAG PÅ GOLVET«";
    const author = card.dataset.author || "GÄST";
    const eventName = card.dataset.event || "LIVE-EVENT";

    const bg = document.createElement("div");
    bg.className = "spotlight-bg";
    bg.style.backgroundImage = `url("${bgUrl}")`;

    const pullEl = document.createElement("blockquote");
    pullEl.className = "spotlight-pull";
    pullEl.textContent = pull;

    const footer = document.createElement("div");
    footer.className = "spotlight-footer";
    footer.innerHTML = `
      <div class="spotlight-eq" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
    `;

    bubble.prepend(pullEl);
    bubble.appendChild(footer);
    card.prepend(bg);
  });

  function getPerPage() {
  if (window.innerWidth <= 800) return 2; // 1 kolumn x 2 rader
  return 4; // 2 kolumner x 2 rader
}

  let perPage = getPerPage();
  let page = 0;

  function getPageCount() {
    return Math.max(1, Math.ceil(cards.length / perPage));
  }

  function buildDots() {
    dotsContainer.innerHTML = "";
    const count = getPageCount();
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Visa citatgrupp ${i + 1}`);
      dot.addEventListener("click", () => {
        page = i;
        update();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function update() {
    const pageCount = getPageCount();
    page = Math.min(page, pageCount - 1);

    const start = page * perPage;
    const end = Math.min(cards.length, start + perPage);
    const firstCard = cards[start];

    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const rawOffset = firstCard ? firstCard.offsetLeft : 0;
    const offset = Math.min(maxOffset, Math.max(0, rawOffset));

    track.style.transform = `translate3d(${-offset}px, 0, 0)`;

    cards.forEach((card, i) => {
      const inPage = i >= start && i < end;
      card.classList.toggle("is-page-active", inPage);
      card.classList.toggle("is-active", inPage);
      card.classList.remove("is-neighbor");
    });

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === page);
    });

    if (prevBtn) prevBtn.disabled = page === 0;
    if (nextBtn) nextBtn.disabled = page >= pageCount - 1;
  }

  prevBtn?.addEventListener("click", () => {
    if (page > 0) {
      page--;
      update();
    }
  });

  nextBtn?.addEventListener("click", () => {
    if (page < getPageCount() - 1) {
      page++;
      update();
    }
  });

  window.addEventListener("resize", () => {
    const nextPerPage = getPerPage();
    if (nextPerPage !== perPage) {
      perPage = nextPerPage;
      buildDots();
    }
    update();
  });

  buildDots();
  update();
});



(function () {
  if (document.getElementById("facebook-jssdk")) {
    return;
  }

  var script = document.createElement("script");

  script.id = "facebook-jssdk";
  script.async = true;
  script.defer = true;
  script.crossOrigin = "anonymous";
  script.src =
    "https://connect.facebook.net/sv_SE/sdk.js#xfbml=1&version=v21.0";

  document.body.appendChild(script);
})();


/* ==========================================================================
   WATTS UP – SCROLL REVEALS & TYDLIGARE HERO-PARALLAX
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  // 1. Tydligare entré i hero vid sidladdning
  const heroItems = document.querySelectorAll(
    ".hero .eyebrow, .hero h1, .hero h2, .hero-lead, .hero-copy, .hero-actions"
  );

  heroItems.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = `opacity 0.58s cubic-bezier(0.16, 1, 0.3, 1) ${
      index * 95
    }ms, transform 0.58s cubic-bezier(0.16, 1, 0.3, 1) ${index * 95}ms`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  });

  // 2. Scroll-reveals på utvalda element
  const revealTargets = document.querySelectorAll(
    ".section-heading, .video-card, .feature, .event-card, .gigs-copy > *, .contact-inner > *"
  );

  revealTargets.forEach((el) => {
    el.classList.add("js-reveal");
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);

      visibleEntries.forEach((entry, i) => {
        const target = entry.target;
        target.style.transitionDelay = `${Math.min(i * 90, 360)}ms`;
        target.classList.add("is-visible");
        obs.unobserve(target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealTargets.forEach((el) => observer.observe(el));

  // 3. Tydligare men kontrollerad parallax i hero-bakgrunden
  const hero = document.querySelector(".hero");
  let ticking = false;

  const updateHeroParallax = () => {
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const offset = Math.min(Math.max(-rect.top * 0.24, -110), 110);
      hero.style.setProperty("--hero-parallax", `${offset.toFixed(1)}px`);
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeroParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
})();



function scrollToTarget(selector, instant = false) {
  const target = document.querySelector(selector);
  if (!target) return;

  const header = document.querySelector("header, .site-header, .navbar");
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const offset = headerHeight + 24;

  const y = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({
    top: Math.max(0, y),
    behavior: instant ? "auto" : "smooth",
  });
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href*="#"]');
  if (!link) return;

  const url = new URL(link.href, window.location.href);
  if (url.pathname !== window.location.pathname || !url.hash) return;

  const target = document.querySelector(url.hash);
  if (!target) return;

  e.preventDefault();
  history.pushState(null, "", url.hash);
  scrollToTarget(url.hash, false);
});

window.addEventListener("load", () => {
  if (window.location.hash) {
    setTimeout(() => scrollToTarget(window.location.hash, true), 120);
  }
});


/* ==========================================================================
   LOGOTYPE-SNURRA
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
  const marqueeTrack = document.querySelector('.client-marquee__track');
  const marqueeGroup = marqueeTrack?.querySelector('.client-marquee__group');
  if (!marqueeTrack || !marqueeGroup || marqueeTrack.dataset.cloned === 'true') return;

  const imgs = Array.from(marqueeGroup.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          })
    )
  );

  marqueeTrack.querySelectorAll('[data-marquee-clone="true"]').forEach((el) => el.remove());

  const clone = marqueeGroup.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.dataset.marqueeClone = 'true';
  marqueeTrack.appendChild(clone);
  marqueeTrack.dataset.cloned = 'true';
});