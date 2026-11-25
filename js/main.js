(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el) el.href = value;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  function initThemeAndNav() {
    const savedTheme = localStorage.getItem("sk-theme");
    applyTheme(savedTheme || "light");

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem("sk-theme", next);
      });
    }

    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    setText("footer-year", String(new Date().getFullYear()));
  }

  function bindLightbox(container, items, selector = ".gallery-item") {
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbCap = document.getElementById("lightbox-caption");
    const lbClose = document.getElementById("lightbox-close");
    if (!container || !lightbox || !lbImg || !lbCap || !items?.length) return;

    const closeLightbox = () => lightbox.classList.remove("open");

    container.querySelectorAll(selector).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = items[Number(btn.getAttribute("data-idx"))];
        if (!item) return;
        const caption = item.caption || item.alt || "";
        lbImg.src = item.src;
        lbImg.alt = caption;
        lbCap.textContent = item.caption || "";
        lightbox.classList.add("open");
      });
    });

    lbClose?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function initHomePage() {
    const { profile, homeHighlights, engineeringPhotos } = data;
    setText("hero-availability", profile.availability);
    setText("hero-name", profile.name);
    setText("hero-bio", profile.aboutMe);
    setText("spec-college", profile.university);
    setText("spec-major", profile.degree);
    setText("spec-grad", profile.graduation);
    setText("spec-gpa", profile.gpa);
    setText("spec-location", profile.location);
    setText("spec-focus", profile.focus);
    setHref("hero-linkedin", profile.linkedin);
    setHref("hero-github", profile.github);

    const highlightsEl = document.getElementById("home-highlights");
    if (highlightsEl && homeHighlights) {
      highlightsEl.innerHTML = homeHighlights
        .map(
          (item) => `
          <article class="highlight-card">
            <div class="highlight-thumb">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
            </div>
            <div>
              <div class="highlight-meta">${escapeHtml(item.period)}</div>
              <h3 class="highlight-title">${escapeHtml(item.title)}</h3>
              <p class="highlight-desc">${escapeHtml(item.overview)}</p>
              <a href="project.html?id=${encodeURIComponent(item.slug)}" class="highlight-more">More →</a>
            </div>
          </article>`
        )
        .join("");
    }

    const photosEl = document.getElementById("home-photos");
    if (photosEl && engineeringPhotos?.length) {
      photosEl.innerHTML = engineeringPhotos
        .map(
          (item, idx) => `
          <button type="button" class="photo-tile" data-idx="${idx}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || "Engineering photo")}" loading="lazy" />
          </button>`
        )
        .join("");
      bindLightbox(photosEl, engineeringPhotos, ".photo-tile");
    }
  }

  function renderProjectCard(project) {
    const isLogo = project.cardFit === "contain";
    const thumbHtml = project.cardThumbnail
      ? `<img src="${escapeHtml(project.cardThumbnail)}" alt="${escapeHtml(project.title)}" loading="lazy" />`
      : `<div class="project-thumb-placeholder">
           <span class="tag tag-accent" style="margin-bottom: 0.5rem;">${escapeHtml(project.status)}</span>
           <strong style="font-size: 0.95rem;">${escapeHtml(project.placeholderBadge || project.title)}</strong>
         </div>`;

    const metricsHtml = (project.metrics || [])
      .slice(0, 2)
      .map((m) => `<span class="tag tag-accent">${escapeHtml(m.value)}</span>`)
      .join("");

    const tagsHtml = (project.tags || [])
      .slice(0, 3)
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    return `
      <a href="project.html?id=${encodeURIComponent(project.slug)}" class="project-card">
        <div class="project-thumb ${isLogo ? "is-logo" : ""}">
          ${thumbHtml}
          <div class="project-badge-overlay">
            <span class="project-badge">${escapeHtml(project.category)}</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${escapeHtml(project.period)}</span>
            <span>${escapeHtml(project.location)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-metrics">${metricsHtml}</div>
          <div class="tag-row" style="margin-bottom: 0.95rem;">${tagsHtml}</div>
          <div class="project-cta">
            <span>View Project Details</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </a>
    `;
  }

  function initProjectsPage() {
    const { projects, filterCategories } = data;
    const timelineEl = document.getElementById("project-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = projects
        .map(
          (p) => `
          <a href="project.html?id=${encodeURIComponent(p.slug)}" class="timeline-node" data-color="${escapeHtml(p.timelineColor || "cobalt")}">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-card">
              <span class="timeline-date">${escapeHtml(p.timelineDate || p.period)}</span>
              <span class="timeline-title">${escapeHtml(p.title)}</span>
            </div>
          </a>`
        )
        .join("");

      const prevBtn = document.getElementById("timeline-prev");
      const nextBtn = document.getElementById("timeline-next");
      prevBtn?.addEventListener("click", () => timelineEl.scrollBy({ left: -280, behavior: "smooth" }));
      nextBtn?.addEventListener("click", () => timelineEl.scrollBy({ left: 280, behavior: "smooth" }));
    }

    const filterBar = document.getElementById("project-filters");
    const projectsGrid = document.getElementById("projects-grid");
    if (!filterBar || !projectsGrid) return;

    const categories = filterCategories?.length
      ? filterCategories
      : ["All", ...new Set(projects.map((p) => p.category))];
    let activeCategory = "All";

    const matchesCategory = (project, cat) => {
      if (cat === "All") return true;
      const list = project.categories?.length ? project.categories : [project.category];
      return list.includes(cat);
    };

    const render = () => {
      const filtered = projects.filter((p) => matchesCategory(p, activeCategory));

      filterBar.innerHTML = categories
        .map((cat) => {
          const count = projects.filter((p) => matchesCategory(p, cat)).length;
          const activeClass = cat === activeCategory ? "active" : "";
          return `<button type="button" class="filter-pill ${activeClass}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
        })
        .join("");

      projectsGrid.innerHTML = filtered.map(renderProjectCard).join("");

      filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-cat") || "All";
          render();
        });
      });
    };

    render();
  }

  function initSkillsPage() {
    const { skillGroups, experiences } = data;
    const skillsGrid = document.getElementById("skills-grid");
    if (skillsGrid) {
      skillsGrid.innerHTML = skillGroups
        .map(
          (group) => `
          <div class="skill-card">
            <h3><span class="dot" aria-hidden="true"></span>${escapeHtml(group.title)}</h3>
            <div class="skill-list">
              ${group.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>`
        )
        .join("");
    }

    const expEl = document.getElementById("experience-list");
    if (expEl) {
      expEl.innerHTML = experiences
        .map((exp) => {
          const bullets = exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
          const tags = exp.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
          const linkBtn = exp.projectSlug
            ? `<a href="project.html?id=${encodeURIComponent(exp.projectSlug)}" class="btn btn-secondary btn-sm">Related Project →</a>`
            : "";

          return `
            <article class="exp-card">
              <div class="exp-top">
                <div>
                  <h3 class="exp-role">${escapeHtml(exp.role)} · <span class="exp-org">${escapeHtml(exp.org)}</span></h3>
                </div>
                <div class="exp-meta">
                  <span>${escapeHtml(exp.period)}</span>
                  <span>·</span>
                  <span>${escapeHtml(exp.location)}</span>
                </div>
              </div>
              <ul class="exp-bullets">${bullets}</ul>
              <div class="exp-footer">
                <div class="tag-row">${tags}</div>
                ${linkBtn}
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  function initContactPage() {
    const { profile } = data;
    setText("contact-email", profile.email);
    setText("contact-phone", profile.phone);
    setHref("contact-linkedin", profile.linkedin);
    setHref("contact-github", profile.github);

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          showToast("Email copied to clipboard");
        } catch {
          showToast(profile.email);
        }
      });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("msg-name")?.value.trim() || "";
        const fromEmail = document.getElementById("msg-email")?.value.trim() || "";
        const subject = document.getElementById("msg-subject")?.value.trim() || "Portfolio Inquiry";
        const body = document.getElementById("msg-body")?.value.trim() || "";
        const fullBody = `Hi Satvik,\n\n${body}\n\nBest,\n${name} (${fromEmail})`;
        const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
        window.location.href = mailto;
        showToast("Opening your email client...");
      });
    }
  }

  function initProjectPage() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("id");
    const projects = data.projects;
    const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
    const project = projects[index];

    document.title = `${project.title} — ${data.profile.name}`;

    const headerEl = document.getElementById("project-header");
    if (headerEl) {
      const metricsHtml = (project.metrics || [])
        .map(
          (m) => `
          <div class="metric-box">
            <div class="metric-num">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
          </div>`
        )
        .join("");

      headerEl.innerHTML = `
        <div class="tag-row" style="margin-bottom: 0.85rem;">
          <span class="tag tag-accent">${escapeHtml(project.category)}</span>
          <span class="tag tag-success">${escapeHtml(project.status)}</span>
          <span class="tag">${escapeHtml(project.period)}</span>
          <span class="tag">${escapeHtml(project.location)}</span>
        </div>
        <h1 class="section-title" style="font-size: clamp(1.75rem, 3.2vw, 2.5rem);">${escapeHtml(project.title)}</h1>
        <p class="section-subtitle" style="max-width: 780px; margin-top: 0.65rem;">${escapeHtml(project.summary)}</p>
        <div class="detail-metrics">${metricsHtml}</div>
      `;
    }

    const contentEl = document.getElementById("project-content");
    if (contentEl) {
      const embedsHtml = (project.embeds || [])
        .map(
          (emb) => `
          <div class="writeup-section">
            <h2>${escapeHtml(emb.title)}</h2>
            <div class="embed-frame" style="margin-bottom: 0;">
              <iframe src="${escapeHtml(emb.src)}" title="${escapeHtml(emb.title)}" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen loading="lazy"></iframe>
            </div>
          </div>`
        )
        .join("");

      const lightboxItems = [];

      const sectionsHtml = (project.sections || [])
        .map((sec) => {
          const paras = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
          const bullets = sec.bullets?.length
            ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
            : "";

          const imgs = sec.images || [];
          const figuresHtml = imgs.length
            ? `<div class="section-figures ${imgs.length === 1 ? "single" : ""}">
                ${imgs
                  .map((img) => {
                    const idx = lightboxItems.length;
                    lightboxItems.push(img);
                    return `
                      <button type="button" class="gallery-item" data-idx="${idx}">
                        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || project.title)}" loading="lazy" />
                        ${img.caption ? `<div class="gallery-caption">${escapeHtml(img.caption)}</div>` : ""}
                      </button>`;
                  })
                  .join("")}
              </div>`
            : "";

          return `
            <article class="writeup-section">
              <h2>${escapeHtml(sec.heading)}</h2>
              ${paras}
              ${bullets}
              ${figuresHtml}
            </article>
          `;
        })
        .join("");

      const prevProject = projects[(index - 1 + projects.length) % projects.length];
      const nextProject = projects[(index + 1) % projects.length];
      const navFooter = `
        <div class="project-nav-footer">
          <a href="project.html?id=${encodeURIComponent(prevProject.slug)}" class="project-nav-link">
            <span class="spec-label">← Previous Project</span>
            <span class="spec-value">${escapeHtml(prevProject.title)}</span>
          </a>
          <a href="project.html?id=${encodeURIComponent(nextProject.slug)}" class="project-nav-link" style="text-align: right;">
            <span class="spec-label">Next Project →</span>
            <span class="spec-value">${escapeHtml(nextProject.title)}</span>
          </a>
        </div>
      `;

      contentEl.innerHTML = embedsHtml + sectionsHtml + navFooter;
      bindLightbox(contentEl, lightboxItems);
    }

    const sidebarEl = document.getElementById("project-sidebar");
    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="sidebar-card">
          <h3>Project Specs</h3>
          <div class="spec-cell" style="margin-bottom: 0.6rem;">
            <span class="spec-label">Timeline</span>
            <span class="spec-value">${escapeHtml(project.period)}</span>
          </div>
          <div class="spec-cell" style="margin-bottom: 0.6rem;">
            <span class="spec-label">Context / Location</span>
            <span class="spec-value">${escapeHtml(project.location)}</span>
          </div>
          <div class="spec-cell" style="margin-bottom: 1rem;">
            <span class="spec-label">Status</span>
            <span class="spec-value">${escapeHtml(project.status)}</span>
          </div>
          <h3>Tools &amp; Stack</h3>
          <div class="tag-row">
            ${(project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          ${project.reportPdf ? `<a href="${escapeHtml(project.reportPdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="width: 100%; margin-top: 1.15rem;">View Technical Report PDF ↗</a>` : ""}
        </div>
      `;
    }
  }

  initThemeAndNav();
  const page = document.body.getAttribute("data-page");
  if (page === "home") initHomePage();
  if (page === "projects") initProjectsPage();
  if (page === "skills") initSkillsPage();
  if (page === "contact") initContactPage();
  if (page === "project") initProjectPage();
})();
