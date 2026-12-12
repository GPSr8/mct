/* ==========================================================================
   MCT Department Redesign — Main Controller (js/main.js)
   Injects shared navbar/footer, handles dark mode, language toggle, mobile
   menu, IntersectionObserver scroll-reveal, counters, filters & form validation.
   ========================================================================== */

(function () {
  const DATA = window.MCT_CONTENT;
  const { getLang, t, formatNum, applyLanguage } = window.MCT_I18N;

  const NAV_LINKS = [
    { href: "index.html", key: "nav.home" },
    { href: "about.html", key: "nav.about" },
    { href: "academics.html", key: "nav.academics" },
    { href: "faculty.html", key: "nav.faculty" },
    { href: "events.html", key: "nav.events" },
    { href: "news.html", key: "nav.news" },
    { href: "resources.html", key: "nav.resources" },
    { href: "contact.html", key: "nav.contact" }
  ];

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  function pick(obj, field, lang) {
    const l = lang || getLang();
    return obj[`${field}_${l}`] || obj[`${field}_en`] || "";
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Shared Header, Mobile Menu, Footer & Back-to-Top
     ------------------------------------------------------------------------ */
  function renderChrome() {
    const headerSlot = document.getElementById("header-slot");
    const footerSlot = document.getElementById("footer-slot");
    const theme = document.documentElement.getAttribute("data-theme") || "light";

    if (headerSlot) {
      headerSlot.innerHTML = `
        <a href="#main-content" class="skip-link" data-i18n="skip.content">Skip to main content</a>
        <header class="site-header" role="banner">
          <div class="header-inner">
            <a href="index.html" class="brand" aria-label="Department of MCT, DIU Home">
              <span class="brand__badge">MCT</span>
              <span class="brand__text">
                <span data-i18n="brand.short">MCT · DIU</span>
                <span class="brand__sub" data-i18n="brand.sub">Daffodil International University</span>
              </span>
            </a>

            <nav class="desktop-nav" aria-label="Primary Navigation">
              <ul class="nav-list">
                ${NAV_LINKS.map(
                  (l) => `
                  <li>
                    <a class="nav-link ${currentFile === l.href ? "is-active" : ""}" href="${l.href}" ${currentFile === l.href ? 'aria-current="page"' : ""} data-i18n="${l.key}"></a>
                  </li>
                `
                ).join("")}
              </ul>
            </nav>

            <div class="header-controls">
              <button type="button" class="ctrl-btn" id="lang-toggle" aria-label="Switch language">
                <span id="lang-toggle-label">বাংলা</span>
              </button>
              <button type="button" class="ctrl-btn" id="theme-toggle" aria-label="Toggle dark mode" aria-pressed="${theme === "dark"}">
                <i id="theme-icon" class="fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>
              </button>
              <button type="button" class="ctrl-btn hamburger-btn" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
                <i class="fa-solid fa-bars" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </header>

        <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile Navigation" hidden>
          ${NAV_LINKS.map(
            (l) => `
            <a class="nav-link ${currentFile === l.href ? "is-active" : ""}" href="${l.href}" ${currentFile === l.href ? 'aria-current="page"' : ""} data-i18n="${l.key}"></a>
          `
          ).join("")}
          <a href="https://admission.daffodilvarsity.edu.bd/" target="_blank" rel="noopener noreferrer" class="btn btn--primary" style="margin-top:0.75rem;" data-i18n="nav.apply">Apply Now</a>
        </nav>
      `;
    }

    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="site-footer" role="contentinfo">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="brand" style="color:#FFFFFF;margin-bottom:0.85rem;">
                  <span class="brand__badge">MCT</span>
                  <span data-i18n="brand.short">MCT · DIU</span>
                </div>
                <p style="font-size:0.92rem;color:#B4C6E4;" data-i18n="footer.desc"></p>
              </div>
              <div>
                <h3 data-i18n="footer.pages">Pages</h3>
                <ul class="footer-links">
                  ${NAV_LINKS.map((l) => `<li><a href="${l.href}" data-i18n="${l.key}"></a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h3 data-i18n="footer.portals">DIU Portals</h3>
                <ul class="footer-links">
                  <li><a href="https://admission.daffodilvarsity.edu.bd/" target="_blank" rel="noopener noreferrer" data-i18n="quick.admission">Admission</a></li>
                  <li><a href="https://studentportal.diu.edu.bd/" target="_blank" rel="noopener noreferrer" data-i18n="quick.portal">Student Portal</a></li>
                  <li><a href="https://elearn.daffodilvarsity.edu.bd/" target="_blank" rel="noopener noreferrer" data-i18n="quick.elearn">e-Learn</a></li>
                  <li><a href="https://library.daffodilvarsity.edu.bd/" target="_blank" rel="noopener noreferrer" data-i18n="quick.library">Library</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span data-i18n="footer.copy"></span>
              <span>Daffodil Smart City, Birulia, Savar, Dhaka</span>
            </div>
          </div>
        </footer>

        <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
          <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
        <div id="chatbot-root"></div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     2. Shared Controls (Theme, Language, Mobile Menu, Back-to-Top, Reveal)
     ------------------------------------------------------------------------ */
  function initControls() {
    const themeBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("mct-diu-theme", next);
        themeBtn.setAttribute("aria-pressed", String(next === "dark"));
        if (themeIcon) themeIcon.className = `fa-solid ${next === "dark" ? "fa-sun" : "fa-moon"}`;
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(getLang() === "bn" ? "en" : "bn");
      });
    }

    const menuBtn = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", () => {
        const opening = mobileMenu.hidden;
        mobileMenu.hidden = !opening;
        menuBtn.setAttribute("aria-expanded", String(opening));
        menuBtn.innerHTML = `<i class="fa-solid ${opening ? "fa-xmark" : "fa-bars"}" aria-hidden="true"></i>`;
        document.body.style.overflow = opening ? "hidden" : "";
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileMenu.hidden) {
          mobileMenu.hidden = true;
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.innerHTML = `<i class="fa-solid fa-bars" aria-hidden="true"></i>`;
          document.body.style.overflow = "";
          menuBtn.focus();
        }
      });
    }

    const btt = document.getElementById("back-to-top");
    if (btt) {
      window.addEventListener("scroll", () => btt.classList.toggle("is-visible", window.scrollY > 360), { passive: true });
      btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Scroll reveal using IntersectionObserver
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("is-visible"));
      } else {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        reveals.forEach((el) => io.observe(el));
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Page Renderers
     ------------------------------------------------------------------------ */
  function renderProgramsGrid(el, lang) {
    if (!el) return;
    el.innerHTML = DATA.programs
      .map(
        (p) => `
      <article class="glass-card">
        <div class="card-body">
          <div class="card-icon"><i class="${p.icon}" aria-hidden="true"></i></div>
          <h3>${esc(pick(p, "title", lang))}</h3>
          <p class="lead" style="font-size:0.95rem;">${esc(pick(p, "desc", lang))}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function initHome() {
    const statsEl = document.getElementById("home-stats");
    const progEl = document.getElementById("home-programs");
    const newsEl = document.getElementById("home-news");
    const eventsEl = document.getElementById("home-events");

    function render() {
      const lang = getLang();
      if (statsEl) {
        statsEl.innerHTML = DATA.stats
          .map(
            (s) => `
          <div class="stat-card">
            <div class="stat-card__num" data-target="${s.value}" data-suffix="${s.suffix}">${formatNum(s.value, lang)}${s.suffix}</div>
            <div class="stat-card__label">${esc(pick(s, "label", lang))}</div>
          </div>
        `
          )
          .join("");
        animateCounters();
      }
      renderProgramsGrid(progEl, lang);

      if (newsEl) {
        newsEl.innerHTML = DATA.news
          .slice(0, 3)
          .map(
            (n) => `
          <article class="glass-card">
            <div class="card-media"><img src="${n.image}" alt="${esc(pick(n, "title", lang))}" width="900" height="520" loading="lazy"></div>
            <div class="card-body">
              <div class="meta-row"><span class="badge">${esc(lang === "bn" ? n.category_bn : n.category)}</span><span>${esc(pick(n, "date", lang))}</span></div>
              <h3>${esc(pick(n, "title", lang))}</h3>
              <p class="lead" style="font-size:0.94rem;">${esc(pick(n, "summary", lang))}</p>
            </div>
          </article>
        `
          )
          .join("");
      }

      if (eventsEl) {
        eventsEl.innerHTML = DATA.events
          .slice(0, 3)
          .map(
            (e) => `
          <article class="glass-card">
            <div class="card-media"><img src="${e.image}" alt="${esc(pick(e, "title", lang))}" width="900" height="520" loading="lazy"></div>
            <div class="card-body">
              <div class="meta-row"><span class="badge">${esc(lang === "bn" ? e.category_bn : e.category)}</span><span>${esc(pick(e, "date", lang))}</span></div>
              <h3>${esc(pick(e, "title", lang))}</h3>
              <p class="lead" style="font-size:0.94rem;">${esc(pick(e, "summary", lang))}</p>
              <div class="meta-row" style="margin-top:auto;"><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>${esc(pick(e, "venue", lang))}</span></div>
            </div>
          </article>
        `
          )
          .join("");
      }
    }

    function animateCounters() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document.querySelectorAll("[data-target]").forEach((el) => {
        const target = Number(el.getAttribute("data-target"));
        const suffix = el.getAttribute("data-suffix") || "";
        const start = performance.now();
        function frame(now) {
          const p = Math.min(1, (now - start) / 700);
          const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
          el.textContent = `${formatNum(val, getLang())}${suffix}`;
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
    }

    render();
    window.addEventListener("mct:langchange", render);
  }

  function initAcademics() {
    const el = document.getElementById("academics-programs");
    if (!el) return;
    const render = () => renderProgramsGrid(el, getLang());
    render();
    window.addEventListener("mct:langchange", render);
  }

  function initFaculty() {
    const grid = document.getElementById("faculty-grid");
    const search = document.getElementById("faculty-search");
    const count = document.getElementById("faculty-count");
    if (!grid) return;

    function render() {
      const lang = getLang();
      const q = (search ? search.value : "").trim().toLowerCase();
      const list = DATA.faculty.filter((f) =>
        !q || `${f.name_en} ${f.name_bn} ${f.role_en} ${f.role_bn} ${f.expertise_en} ${f.expertise_bn}`.toLowerCase().includes(q)
      );
      if (count) count.textContent = `${t("common.showing", lang)} ${formatNum(list.length, lang)} ${t("common.items", lang)}`;
      if (!list.length) {
        grid.innerHTML = `<p class="lead">${esc(t("common.noResults", lang))}</p>`;
        return;
      }
      grid.innerHTML = list
        .map(
          (f) => `
        <article class="glass-card">
          <div class="card-body">
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:0.5rem;">
              <div class="faculty-avatar" aria-hidden="true">${esc(f.initials)}</div>
              <div>
                <h3 style="margin-bottom:0.2rem;">${esc(pick(f, "name", lang))}</h3>
                <span class="badge">${esc(pick(f, "role", lang))}</span>
              </div>
            </div>
            <p class="lead" style="font-size:0.94rem;">${esc(pick(f, "expertise", lang))}</p>
            <a href="mailto:${esc(f.email)}" style="margin-top:auto;font-size:0.9rem;font-weight:600;"><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${esc(f.email)}</a>
          </div>
        </article>
      `
        )
        .join("");
    }

    if (search) search.addEventListener("input", render);
    render();
    window.addEventListener("mct:langchange", render);
  }

  function initFilterableFeed(kind) {
    const items = kind === "events" ? DATA.events : DATA.news;
    const grid = document.getElementById("feed-grid");
    const chips = document.getElementById("feed-chips");
    const search = document.getElementById("feed-search");
    const count = document.getElementById("feed-count");
    if (!grid) return;

    const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
    let activeCat = "All";

    function renderChips() {
      const lang = getLang();
      if (!chips) return;
      chips.innerHTML = cats
        .map((c) => {
          const sample = items.find((i) => i.category === c);
          const label = c === "All" ? t("common.all", lang) : lang === "bn" && sample ? sample.category_bn : c;
          return `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === activeCat}">${esc(label)}</button>`;
        })
        .join("");
      chips.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          renderChips();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const lang = getLang();
      const q = (search ? search.value : "").trim().toLowerCase();
      const filtered = items.filter((item) => {
        const okCat = activeCat === "All" || item.category === activeCat;
        const okQ = !q || `${item.title_en} ${item.title_bn} ${item.summary_en} ${item.summary_bn} ${item.category}`.toLowerCase().includes(q);
        return okCat && okQ;
      });
      if (count) count.textContent = `${t("common.showing", lang)} ${formatNum(filtered.length, lang)} ${t("common.items", lang)}`;
      if (!filtered.length) {
        grid.innerHTML = `<p class="lead">${esc(t("common.noResults", lang))}</p>`;
        return;
      }
      grid.innerHTML = filtered
        .map(
          (item) => `
        <article class="glass-card">
          <div class="card-media"><img src="${item.image}" alt="${esc(pick(item, "title", lang))}" width="900" height="520" loading="lazy"></div>
          <div class="card-body">
            <div class="meta-row"><span class="badge">${esc(lang === "bn" ? item.category_bn : item.category)}</span><span>${esc(pick(item, "date", lang))}</span></div>
            <h3>${esc(pick(item, "title", lang))}</h3>
            <p class="lead" style="font-size:0.95rem;">${esc(pick(item, "summary", lang))}</p>
            ${item.venue_en ? `<div class="meta-row" style="margin-top:auto;"><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>${esc(pick(item, "venue", lang))}</span></div>` : ""}
          </div>
        </article>
      `
        )
        .join("");
    }

    if (search) search.addEventListener("input", renderGrid);
    renderChips();
    renderGrid();
    window.addEventListener("mct:langchange", () => {
      renderChips();
      renderGrid();
    });
  }

  function initResources() {
    const grid = document.getElementById("resources-grid");
    if (!grid) return;
    function render() {
      const lang = getLang();
      grid.innerHTML = DATA.resources
        .map(
          (g) => `
        <article class="glass-card">
          <div class="card-body">
            <div class="card-icon"><i class="${g.icon}" aria-hidden="true"></i></div>
            <h3>${esc(pick(g, "group", lang))}</h3>
            <ul style="list-style:none;padding:0;margin:0.5rem 0 0;display:flex;flex-direction:column;gap:0.6rem;">
              ${g.links
                .map(
                  (lnk) => `
                <li>
                  <a href="${esc(lnk.url)}" ${/^https?:/.test(lnk.url) ? 'target="_blank" rel="noopener noreferrer"' : ""} style="font-weight:600;display:inline-flex;align-items:center;gap:0.45rem;">
                    <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.78rem;" aria-hidden="true"></i>
                    <span>${esc(pick(lnk, "label", lang))}</span>
                  </a>
                </li>
              `
                )
                .join("")}
            </ul>
          </div>
        </article>
      `
        )
        .join("");
    }
    render();
    window.addEventListener("mct:langchange", render);
  }

  function initContact() {
    const form = document.getElementById("contact-form");
    const success = document.getElementById("contact-success");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = getLang();
      let ok = true;
      ["c-name", "c-email", "c-subject", "c-message"].forEach((id) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-err`);
        const val = input.value.trim();
        let msg = "";
        if (!val) msg = t("contact.errRequired", lang);
        else if (id === "c-email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = t("contact.errEmail", lang);
        err.textContent = msg;
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg) ok = false;
      });
      if (!ok) return;
      if (success) {
        success.textContent = t("contact.success", lang);
        success.hidden = false;
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     4. Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    if (window.MCT_CHATBOT) window.MCT_CHATBOT.mountChatbot();
    applyLanguage(getLang());
    initControls();

    const page = document.body.getAttribute("data-page");
    if (page === "home") initHome();
    if (page === "academics") initAcademics();
    if (page === "faculty") initFaculty();
    if (page === "events") initFilterableFeed("events");
    if (page === "news") initFilterableFeed("news");
    if (page === "resources") initResources();
    if (page === "contact") initContact();
  });
})();
