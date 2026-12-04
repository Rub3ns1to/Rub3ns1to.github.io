(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: "es",
    theme: "dark",
    projectFilter: "all",
    expFilter: "all",
    activeProjectId: null,
    lastTriggerEl: null,
    githubStars: {},
    syncedProjects: null
  };

  const ICONS = {
    database:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"></path></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"></path></svg>',
    server:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="7" rx="2"></rect><rect x="3" y="14" width="18" height="7" rx="2"></rect><circle cx="7.5" cy="6.5" r="1" fill="currentColor"></circle><circle cx="7.5" cy="17.5" r="1" fill="currentColor"></circle></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    network:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="5" rx="1"></rect><rect x="2" y="17" width="6" height="5" rx="1"></rect><rect x="16" y="17" width="6" height="5" rx="1"></rect><path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"></path></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"></path></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.es || "";
  }

  function getUi() {
    return DATA.ui[state.lang] || DATA.ui.es;
  }

  function initPreferences() {
    try {
      const savedTheme = localStorage.getItem("portfolio_theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        state.theme = savedTheme;
      }
      const savedLang = localStorage.getItem("portfolio_lang");
      if (savedLang === "en" || savedLang === "es") {
        state.lang = savedLang;
      }
    } catch (e) {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch (e) {}

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#F8FAFC" : "#070B14");
    }

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      const ui = getUi();
      const label = theme === "dark" ? ui.themeToLight : ui.themeToDark;
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}

    const ui = getUi();
    document.title = ui.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (ui[key]) {
        el.textContent = ui[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuToggle && drawer) {
      menuToggle.setAttribute("aria-label", drawer.hidden ? ui.menuOpen : ui.menuClose);
    }

    const modalClose = document.getElementById("modal-close");
    if (modalClose) {
      modalClose.setAttribute("aria-label", ui.modalClose);
    }

    applyTheme(state.theme);
    renderAll();

    if (state.activeProjectId) {
      renderModalContent(state.activeProjectId);
    }
  }

  function renderAvatar() {
    const wrap = document.getElementById("avatar-wrap");
    if (!wrap) return;

    const { profile } = DATA;
    const src = profile.avatarPath || `https://github.com/${profile.githubUsername}.png?size=240`;

    wrap.innerHTML = "";
    const img = document.createElement("img");
    img.className = "avatar-img";
    img.alt = profile.name;
    img.src = src;
    img.loading = "eager";
    img.decoding = "async";

    img.addEventListener("error", () => {
      wrap.innerHTML = `<span class="avatar-fallback" aria-hidden="true">${escapeHtml(profile.initials)}</span>`;
    });

    wrap.appendChild(img);
  }

  function renderHero() {
    const { profile } = DATA;

    const availEl = document.getElementById("hero-availability");
    const nameEl = document.getElementById("hero-name");
    const roleEl = document.getElementById("hero-role");
    const tagEl = document.getElementById("hero-tagline");
    const cardNameEl = document.getElementById("hero-card-name");
    const cardLocEl = document.getElementById("hero-card-loc");
    const cvBtn = document.getElementById("hero-cv-btn");
    const terminalEl = document.getElementById("terminal-stats");

    if (availEl) availEl.textContent = t(profile.availability);
    if (nameEl) nameEl.textContent = profile.name;
    if (roleEl) roleEl.textContent = t(profile.role);
    if (tagEl) tagEl.textContent = t(profile.tagline);
    if (cardNameEl) cardNameEl.textContent = profile.name;
    if (cardLocEl) cardLocEl.textContent = t(profile.location);

    if (cvBtn) {
      if (profile.cvPdfPath) {
        cvBtn.href = profile.cvPdfPath;
        cvBtn.hidden = false;
      } else {
        cvBtn.hidden = true;
      }
    }

    if (terminalEl) {
      const visibleCount = getVisibleProjects().length;
      terminalEl.innerHTML = profile.terminalStats
        .map((row) => {
          let val = t(row.value);
          if (row.key === "projects") {
            val = state.lang === "es" ? `${visibleCount} proyectos públicos` : `${visibleCount} public projects`;
          }
          return `
          <div class="terminal-row">
            <span class="terminal-key">$ ${escapeHtml(row.key)}</span>
            <span class="terminal-val">${escapeHtml(val)}</span>
          </div>`;
        })
        .join("");
    }
  }

  function renderAbout() {
    const { profile } = DATA;
    const bioEl = document.getElementById("about-bio");
    const highlightsEl = document.getElementById("about-highlights");

    if (bioEl) {
      const paragraphs = t(profile.about) || [];
      bioEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = profile.highlights
        .map(
          (item) => `
          <article class="card pillar-card">
            <div class="pillar-icon">${ICONS[item.icon] || ICONS.code}</div>
            <h3 class="pillar-title">${escapeHtml(t(item.title))}</h3>
            <p class="pillar-desc">${escapeHtml(t(item.desc))}</p>
          </article>`
        )
        .join("");
    }
  }

  function getVisibleProjects() {
    return Array.isArray(state.syncedProjects) ? state.syncedProjects : DATA.projects;
  }

  function getProjectSvg(projectId) {
    switch (projectId) {
      case "calcasa":
        return `
          <svg viewBox="0 0 420 140" fill="none" aria-hidden="true">
            <rect x="20" y="34" width="112" height="84" rx="10" stroke="var(--border-strong)" stroke-width="1.5" fill="var(--bg-soft)"/>
            <path d="M36 98V66l24-18 24 18v32" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="52" y="78" width="16" height="20" rx="2" stroke="var(--emerald)" stroke-width="1.6"/>
            <path d="M142 76h46" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 4"/>
            <rect x="196" y="42" width="96" height="68" rx="10" stroke="var(--border)" stroke-width="1.5" fill="var(--bg-soft)"/>
            <path d="M214 92l16-18 14 10 22-26 12 10" stroke="var(--emerald)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="266" cy="58" r="4" fill="var(--emerald)"/>
            <path d="M300 76h28" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 4"/>
            <rect x="334" y="48" width="66" height="56" rx="10" stroke="var(--emerald)" stroke-width="1.6" fill="var(--emerald-soft)"/>
            <text x="367" y="74" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="600">±15%</text>
            <text x="367" y="90" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="9">R² 0.91</text>
          </svg>`;
      case "better-73-9":
        return `
          <svg viewBox="0 0 420 140" fill="none" aria-hidden="true">
            <rect x="24" y="30" width="156" height="86" rx="12" stroke="var(--border)" fill="var(--bg-soft)"/>
            <path d="M44 116V78a58 46 0 0 1 116 0v38" stroke="var(--accent)" stroke-width="1.8" stroke-opacity="0.8"/>
            <rect x="78" y="68" width="48" height="48" stroke="var(--border-strong)" stroke-width="1.4"/>
            <circle cx="102" cy="68" r="16" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="3 3"/>
            <circle cx="102" cy="96" r="5" fill="var(--amber)"/>
            <path d="M190 73h34" stroke="var(--amber)" stroke-width="1.8" stroke-dasharray="4 4"/>
            <rect x="232" y="34" width="164" height="78" rx="12" stroke="var(--amber)" stroke-opacity="0.55" fill="var(--amber-soft)"/>
            <text x="314" y="64" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="13" font-weight="700">TARGET &gt; 73-9</text>
            <text x="314" y="83" text-anchor="middle" fill="var(--amber)" font-family="var(--font-mono)" font-size="9.5">GMM · GBoost · 5K MC</text>
            <text x="314" y="98" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="9">NBA Draft 1980–Today</text>
          </svg>`;
      case "hexclimb":
        return `
          <svg viewBox="0 0 420 140" fill="none" aria-hidden="true">
            <path d="M36 108C76 104 106 86 146 82c42-4 76-26 122-24 38 2 76-18 112-28" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M36 108C80 100 120 92 162 94c44 2 78-10 124-8 34 2 68-8 94-16" stroke="var(--emerald)" stroke-width="1.7" stroke-dasharray="4 4"/>
            <path d="M36 108C78 106 116 102 162 104c46 2 84-2 128 0 32 2 62-4 90-8" stroke="var(--amber)" stroke-width="1.4" stroke-opacity="0.8"/>
            <circle cx="146" cy="82" r="4" fill="var(--accent)"/>
            <circle cx="268" cy="58" r="4" fill="var(--accent)"/>
            <circle cx="380" cy="30" r="5" fill="var(--emerald)"/>
            <text x="40" y="42" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="10">1,000 Monte Carlo Sims</text>
            <text x="376" y="114" text-anchor="end" fill="var(--accent)" font-family="var(--font-mono)" font-size="9.5">P25 · P50 · P75</text>
          </svg>`;
      case "calcar":
        return `
          <svg viewBox="0 0 420 140" fill="none" aria-hidden="true">
            <rect x="28" y="42" width="166" height="68" rx="12" stroke="var(--border)" fill="var(--bg-soft)"/>
            <rect x="44" y="64" width="60" height="24" rx="6" fill="var(--emerald-soft)" stroke="var(--emerald)"/>
            <text x="74" y="80" text-anchor="middle" fill="var(--emerald)" font-family="var(--font-mono)" font-size="10" font-weight="600">DGT · ECO</text>
            <text x="116" y="72" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10">LightGBM</text>
            <text x="116" y="88" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="9">47,921 cars</text>
            <path d="M204 76h34" stroke="var(--amber)" stroke-width="1.8" stroke-dasharray="4 4"/>
            <rect x="246" y="42" width="146" height="68" rx="12" stroke="var(--amber)" stroke-opacity="0.55" fill="var(--amber-soft)"/>
            <text x="319" y="70" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="600">R² 0.9352</text>
            <text x="319" y="88" text-anchor="middle" fill="var(--amber)" font-family="var(--font-mono)" font-size="9.5">P2P Calibrated</text>
          </svg>`;
      default:
        return `
          <svg viewBox="0 0 420 140" fill="none" aria-hidden="true">
            <rect x="34" y="38" width="142" height="72" rx="12" stroke="var(--border-strong)" fill="var(--accent-soft)"/>
            <text x="105" y="70" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="600">GitHub Public</text>
            <text x="105" y="88" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="9.5">Live Repo Sync</text>
            <path d="M184 74h52" stroke="var(--emerald)" stroke-width="1.8" stroke-dasharray="4 4"/>
            <rect x="244" y="38" width="142" height="72" rx="12" stroke="var(--border)" fill="var(--bg-soft)"/>
            <circle cx="272" cy="74" r="10" stroke="var(--emerald)" stroke-width="1.8"/>
            <path d="M268 74l3 3 6-6" stroke="var(--emerald)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="330" y="71" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10.5" font-weight="600">Auto Updated</text>
            <text x="330" y="87" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="9">Rub3ns1to</text>
          </svg>`;
    }
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const ui = getUi();
    const filtered = getVisibleProjects().filter((project) => {
      if (state.projectFilter === "all") return true;
      return project.categories.includes(state.projectFilter);
    });

    if (!filtered.length) {
      grid.innerHTML = `<p class="empty-projects">${escapeHtml(ui.emptyProjects)}</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((project) => {
        const stars = state.githubStars[project.repoName.toLowerCase()];
        const starsBadge =
          typeof stars === "number" && stars > 0
            ? `<span class="repo-stars" aria-label="GitHub stars">★ ${stars}</span>`
            : "";

        return `
          <article class="card project-card">
            <div class="project-visual">
              <div class="project-badge-row">
                <span class="status-badge status-badge--${escapeHtml(project.status)}">${escapeHtml(t(project.statusLabel))}</span>
                ${starsBadge}
              </div>
              ${getProjectSvg(project.id)}
            </div>

            <div class="project-body">
              <div>
                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                <p class="project-subtitle">${escapeHtml(t(project.subtitle))}</p>
              </div>

              <p class="project-summary">${escapeHtml(t(project.summary))}</p>

              <div class="metrics-row">
                ${project.metrics.map((m) => `<span class="metric-chip">${escapeHtml(t(m))}</span>`).join("")}
              </div>

              <div class="stack-row">
                ${project.stack.slice(0, 6).map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
              </div>

              <div class="project-actions">
                <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(project.id)}">
                  ${escapeHtml(ui.btnDetails)}
                </button>
                <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                  ${ICONS.github}
                  <span>${escapeHtml(ui.btnCode)}</span>
                </a>
                ${
                  project.demoUrl
                    ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                        ${ICONS.external}
                        <span>${escapeHtml(ui.btnDemo)}</span>
                      </a>`
                    : ""
                }
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderExtraRepos() {
    const wrap = document.getElementById("extra-repos-wrap");
    if (wrap) {
      wrap.hidden = true;
    }
  }

  function renderExperience() {
    const list = document.getElementById("experience-list");
    if (!list) return;

    const ui = getUi();
    const techItems = DATA.experience.filter((item) => item.tech);
    const otherItems = state.expFilter === "tech" ? [] : DATA.experience.filter((item) => !item.tech);

    const blocks = techItems.map(
      (item) => `
      <article class="card exp-card exp-card-compact exp-card--featured">
        <div class="exp-head">
          <div>
            <div class="exp-company-row">
              <h4 class="exp-company">${escapeHtml(item.company)}</h4>
              ${
                item.badge
                  ? `<span class="status-badge status-badge--complete">${escapeHtml(t(item.badge))}</span>`
                  : ""
              }
            </div>
            <p class="exp-role">${escapeHtml(t(item.role))}</p>
          </div>
          <span class="exp-period">${escapeHtml(t(item.period))}</span>
        </div>

        <p class="exp-desc">${escapeHtml(t(item.description))}</p>

        ${
          item.bullets
            ? `<ul class="exp-bullets">
                ${t(item.bullets).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>`
            : ""
        }

        <div class="stack-row">
          ${item.tags.map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </article>`
    );

    if (otherItems.length) {
      blocks.push(`
        <article class="card exp-other-card">
          <h4 class="exp-other-heading">${escapeHtml(ui.bgOtherExpLabel)}</h4>
          <ul class="exp-other-list">
            ${otherItems
              .map(
                (item) => `
                <li class="exp-other-row">
                  <div class="exp-other-top">
                    <span class="exp-other-company">${escapeHtml(item.company)} · <span class="exp-other-role">${escapeHtml(t(item.role))}</span></span>
                    <span class="exp-other-period">${escapeHtml(t(item.period))}</span>
                  </div>
                  <p class="exp-other-desc">${escapeHtml(t(item.description))}</p>
                </li>`
              )
              .join("")}
          </ul>
        </article>
      `);
    }

    list.innerHTML = blocks.join("");
  }

  function renderEducation() {
    const list = document.getElementById("education-list");
    const langList = document.getElementById("languages-list");

    if (list) {
      list.innerHTML = DATA.education
        .map(
          (edu) => `
          <article class="card edu-card edu-card-compact ${edu.current ? "edu-card--current" : ""}">
            <div class="edu-top">
              <span class="exp-period">${escapeHtml(t(edu.period))}</span>
              ${
                edu.current
                  ? `<span class="status-badge status-badge--live">${state.lang === "es" ? "En curso" : "In progress"}</span>`
                  : ""
              }
            </div>
            <h4 class="edu-title">${escapeHtml(t(edu.title))}</h4>
            <p class="edu-inst">${escapeHtml(t(edu.institution))}</p>
            <p class="edu-focus">${escapeHtml(t(edu.focus))}</p>
          </article>`
        )
        .join("");
    }

    if (langList) {
      langList.innerHTML = DATA.profile.languages
        .map(
          (lang) => `
          <li>
            <span>${escapeHtml(t(lang.name))}</span>
            <span class="info-level">${escapeHtml(t(lang.level))}</span>
          </li>`
        )
        .join("");
    }
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = DATA.skills
      .map(
        (group) => `
        <article class="card skill-card">
          <div class="skill-card-head">
            <div class="pillar-icon">${ICONS[group.icon] || ICONS.code}</div>
            <div>
              <h3 class="skill-card-title">${escapeHtml(t(group.title))}</h3>
              <p class="skill-card-sub">${escapeHtml(t(group.subtitle))}</p>
            </div>
          </div>
          <div class="skill-chips">
            ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderContact() {
    const grid = document.getElementById("contact-grid");
    if (!grid) return;

    const ui = getUi();
    const { profile } = DATA;

    const cards = [
      `
      <div class="contact-card">
        <span class="contact-label">${escapeHtml(ui.contactEmailLabel)}</span>
        <p class="contact-value">${escapeHtml(profile.email)}</p>
        <div class="contact-actions">
          <a href="mailto:${escapeHtml(profile.email)}" class="btn btn-primary btn-sm">${escapeHtml(ui.contactSendEmail)}</a>
          <button type="button" class="btn btn-secondary btn-sm" id="copy-email-btn">${escapeHtml(ui.contactCopyEmail)}</button>
        </div>
      </div>`,
      `
      <div class="contact-card">
        <span class="contact-label">${escapeHtml(ui.contactGithubLabel)}</span>
        <p class="contact-value">github.com/${escapeHtml(profile.githubUsername)}</p>
        <p class="contact-sub">${escapeHtml(ui.contactGithubSub)}</p>
        <div class="contact-actions">
          <a href="${escapeHtml(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            ${ICONS.github}
            <span>${escapeHtml(ui.ctaGithub)}</span>
          </a>
        </div>
      </div>`,
      `
      <div class="contact-card">
        <span class="contact-label">${escapeHtml(ui.contactLocationLabel)}</span>
        <p class="contact-value">${escapeHtml(t(profile.location))}</p>
        <p class="contact-sub">${escapeHtml(ui.contactLocationSub)}</p>
      </div>`
    ];

    if (profile.linkedinUrl) {
      cards.push(`
      <div class="contact-card">
        <span class="contact-label">${escapeHtml(ui.contactLinkedinLabel)}</span>
        <p class="contact-value">${escapeHtml(profile.name)}</p>
        <p class="contact-sub">${escapeHtml(ui.contactLinkedinSub)}</p>
        <div class="contact-actions">
          <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            ${ICONS.external}
            <span>LinkedIn</span>
          </a>
        </div>
      </div>`);
    }

    grid.innerHTML = cards.join("");
  }

  function renderModalContent(projectId) {
    const project = getVisibleProjects().find((p) => p.id === projectId);
    if (!project) return;

    const ui = getUi();
    const statusEl = document.getElementById("modal-status");
    const titleEl = document.getElementById("modal-title");
    const subtitleEl = document.getElementById("modal-subtitle");
    const bodyEl = document.getElementById("modal-body");
    const footerEl = document.getElementById("modal-footer");

    if (statusEl) {
      statusEl.className = `status-badge status-badge--${project.status}`;
      statusEl.textContent = t(project.statusLabel);
    }
    if (titleEl) titleEl.textContent = project.title;
    if (subtitleEl) subtitleEl.textContent = t(project.subtitle);

    if (bodyEl) {
      const highlights = t(project.highlightsList) || [];
      bodyEl.innerHTML = `
        <div class="metrics-row">
          ${project.metrics.map((m) => `<span class="metric-chip">${escapeHtml(t(m))}</span>`).join("")}
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(ui.modalChallenge)}</h3>
          <p>${escapeHtml(t(project.challenge))}</p>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(ui.modalSolution)}</h3>
          <p>${escapeHtml(t(project.solution))}</p>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(ui.modalHighlights)}</h3>
          <ul class="modal-list">
            ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(ui.modalStack)}</h3>
          <div class="stack-row">
            ${project.stack.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (footerEl) {
      footerEl.innerHTML = `
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${ICONS.github}
          <span>${escapeHtml(ui.btnCode)}</span>
        </a>
        ${
          project.demoUrl
            ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                ${ICONS.external}
                <span>${escapeHtml(ui.btnDemo)}</span>
              </a>`
            : ""
        }
      `;
    }
  }

  function openProjectModal(projectId, triggerEl) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    state.activeProjectId = projectId;
    state.lastTriggerEl = triggerEl || document.activeElement;
    renderModalContent(projectId);

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.style.overflow = "";
    state.activeProjectId = null;

    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
      state.lastTriggerEl.focus();
    }
    state.lastTriggerEl = null;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function copyEmailToClipboard() {
    const email = DATA.profile.email;
    const ui = getUi();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(ui.toastEmailCopied))
        .catch(() => fallbackCopy(email, ui.toastEmailCopied));
    } else {
      fallbackCopy(email, ui.toastEmailCopied);
    }
  }

  function fallbackCopy(text, message) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "absolute";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(message);
    } catch (e) {}
    document.body.removeChild(input);
  }

  function setupObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link[data-nav]");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  function inferRepoCategories(repo) {
    const text = `${repo.name || ""} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
    const cats = new Set(["fullstack"]);
    if (/\b(ai|ia|llm|rag|mcp|genai|openai|openrouter|gemini)\b/.test(text)) cats.add("ai");
    if (/\b(ml|xgboost|lightgbm|sklearn|scikit-learn|montecarlo|monte-carlo|data|analytics)\b/.test(text)) cats.add("ml");
    if (/\b(docker|nginx|linux|sql|fastapi|postgres|redis|grafana|prometheus)\b/.test(text)) cats.add("systems");
    return Array.from(cats);
  }

  function buildAutoProject(repo) {
    const updatedDate = repo.updated_at ? repo.updated_at.slice(0, 10) : "";
    const lang = repo.language || "Code";
    const stars = Number(repo.stargazers_count || 0);
    const topics = Array.isArray(repo.topics) ? repo.topics : [];
    const stack = Array.from(new Set([lang, ...topics].filter(Boolean))).slice(0, 6);
    const desc = repo.description || "";

    return {
      id: `gh-${repo.name.toLowerCase()}`,
      isAuto: true,
      title: repo.name,
      subtitle: {
        es: DATA.ui.es.autoProjectSubtitle,
        en: DATA.ui.en.autoProjectSubtitle
      },
      summary: {
        es: desc || DATA.ui.es.autoProjectSolutionBody,
        en: desc || DATA.ui.en.autoProjectSolutionBody
      },
      repoName: repo.name,
      repoUrl: repo.html_url,
      demoUrl: repo.homepage || "",
      status: "complete",
      statusLabel: {
        es: DATA.ui.es.autoProjectStatus,
        en: DATA.ui.en.autoProjectStatus
      },
      categories: inferRepoCategories(repo),
      metrics: [
        { es: lang, en: lang },
        { es: `★ ${stars}`, en: `★ ${stars}` },
        ...(updatedDate ? [{ es: `${DATA.ui.es.autoProjectUpdated}: ${updatedDate}`, en: `${DATA.ui.en.autoProjectUpdated}: ${updatedDate}` }] : [])
      ],
      stack,
      challenge: {
        es: desc || DATA.ui.es.autoProjectSolutionBody,
        en: desc || DATA.ui.en.autoProjectSolutionBody
      },
      solution: {
        es: DATA.ui.es.autoProjectSolutionBody,
        en: DATA.ui.en.autoProjectSolutionBody
      },
      highlightsList: {
        es: [
          `${DATA.ui.es.autoProjectLanguage}: ${lang}`,
          `${DATA.ui.es.autoProjectStars}: ${stars}`,
          ...(updatedDate ? [`${DATA.ui.es.autoProjectUpdated}: ${updatedDate}`] : [])
        ],
        en: [
          `${DATA.ui.en.autoProjectLanguage}: ${lang}`,
          `${DATA.ui.en.autoProjectStars}: ${stars}`,
          ...(updatedDate ? [`${DATA.ui.en.autoProjectUpdated}: ${updatedDate}`] : [])
        ]
      }
    };
  }

  async function syncGithubRepos() {
    if (!window.fetch || !window.AbortController) return;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);

    try {
      const url = `https://api.github.com/users/${encodeURIComponent(
        DATA.profile.githubUsername
      )}/repos?per_page=30&sort=updated`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) return;

      const repos = await res.json();
      if (!Array.isArray(repos)) return;

      const excluded = new Set(
        (DATA.excludedRepos || []).map((name) => String(name).toLowerCase())
      );
      excluded.add(`${DATA.profile.githubUsername.toLowerCase()}.github.io`);

      const publicMap = new Map();
      repos.forEach((repo) => {
        if (!repo || !repo.name || repo.private || repo.fork) return;
        const lower = repo.name.toLowerCase();
        if (excluded.has(lower)) return;
        publicMap.set(lower, repo);
        state.githubStars[lower] = Number(repo.stargazers_count || 0);
      });

      const matchedCurated = [];
      const seen = new Set();

      DATA.projects.forEach((project) => {
        const lower = project.repoName.toLowerCase();
        const liveRepo = publicMap.get(lower);
        if (!liveRepo) return;
        seen.add(lower);
        matchedCurated.push({
          ...project,
          demoUrl: project.demoUrl || liveRepo.homepage || ""
        });
      });

      const autoDiscovered = [];
      publicMap.forEach((repo, lower) => {
        if (!seen.has(lower)) {
          autoDiscovered.push(buildAutoProject(repo));
        }
      });

      state.syncedProjects = [...matchedCurated, ...autoDiscovered];
      renderHero();
      renderProjects();
      renderExtraRepos();

      if (state.activeProjectId) {
        renderModalContent(state.activeProjectId);
      }
    } catch (e) {
      clearTimeout(timer);
    }
  }

  function bindEvents() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang);
        }
      });
    });

    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuToggle && drawer) {
      menuToggle.addEventListener("click", () => {
        const isHidden = drawer.hidden;
        drawer.hidden = !isHidden;
        menuToggle.setAttribute("aria-expanded", String(isHidden));
        menuToggle.setAttribute("aria-label", isHidden ? getUi().menuClose : getUi().menuOpen);
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.hidden = true;
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", getUi().menuOpen);
        });
      });
    }

    const projectFilters = document.getElementById("project-filters");
    if (projectFilters) {
      projectFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        state.projectFilter = btn.getAttribute("data-filter") || "all";
        projectFilters.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderProjects();
      });
    }

    const expFilters = document.getElementById("experience-filters");
    if (expFilters) {
      expFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-exp-filter]");
        if (!btn) return;
        state.expFilter = btn.getAttribute("data-exp-filter") || "all";
        expFilters.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderExperience();
      });
    }

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-project]");
      if (openBtn) {
        openProjectModal(openBtn.getAttribute("data-open-project"), openBtn);
        return;
      }

      if (e.target.closest("#copy-email-btn")) {
        copyEmailToClipboard();
      }
    });

    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    if (modalClose) {
      modalClose.addEventListener("click", closeProjectModal);
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderProjects();
    renderExtraRepos();
    renderExperience();
    renderEducation();
    renderSkills();
    renderContact();
  }

  function init() {
    initPreferences();
    renderAvatar();
    bindEvents();
    applyLanguage(state.lang);
    setupObservers();
    syncGithubRepos();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
