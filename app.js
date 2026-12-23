(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(text) {
    return escapeHtml(text).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  // Crisp inline SVG social icons
  const SOCIAL_ICONS = {
    github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
  };

  function renderSocialIcons(container) {
    if (!container) return;
    container.innerHTML = data.profile.socials
      .map((s) => {
        const isMail = s.url.startsWith("mailto:");
        const icon = SOCIAL_ICONS[s.id] || SOCIAL_ICONS.email;
        return `
        <a class="social-icon-link"
           href="${escapeHtml(s.url)}"
           aria-label="${escapeHtml(s.label)}"
           title="${escapeHtml(s.label)} — ${escapeHtml(s.handle)}"
           ${isMail ? "" : 'target="_blank" rel="noopener noreferrer"'}>
          ${icon}
        </a>`;
      })
      .join("");
  }

  // -------------------------------------------------------------------------
  // Theme Toggle (safe under file://)
  // -------------------------------------------------------------------------
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch {
    // Ignore storage errors in restricted modes
  }

  $("#theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Session-only fallback
    }
  });

  // -------------------------------------------------------------------------
  // Hydrate Profile, Hero Portrait & Social Icons
  // -------------------------------------------------------------------------
  function hydrateProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.role}`;
    $("#nav-brand").textContent = p.brand;
    $("#hero-availability").textContent = p.availability;
    $("#hero-headline").textContent = p.headline;
    $("#hero-role-line").textContent = p.roleLine || "";
    $("#hero-subheadline").textContent = p.subheadline;
    $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name} · ${p.role}`;

    // Frameless portrait blended directly into the hero background
    const portraitBox = $("#hero-portrait");
    if (p.portraitUrl) {
      portraitBox.innerHTML = `<img class="portrait-blended" src="${escapeHtml(p.portraitUrl)}" alt="${escapeHtml(p.name)}" />`;
    } else {
      const initials = p.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      portraitBox.innerHTML = `
        <div class="portrait-ghost">
          <div class="portrait-ghost-silhouette" aria-hidden="true">${escapeHtml(initials)}</div>
          <div class="placeholder-sub">Drop transparent portrait at assets/profile.png &amp; set portraitUrl in data/portfolio.js</div>
        </div>`;
    }

    // Social symbols right next to brand name in top-left header + contact section
    renderSocialIcons($("#header-socials"));
    renderSocialIcons($("#contact-socials"));

    // Organizations strip
    $("#org-logos").innerHTML = data.organizationsStrip
      .map(
        (org) => `
        <li class="org-logo-item">
          <span>${escapeHtml(org.name)}</span>
          <span class="org-logo-tag">${escapeHtml(org.tag)}</span>
        </li>`
      )
      .join("");
  }

  // -------------------------------------------------------------------------
  // 01 / Experience (Grouped by company with role progression) + Certifications
  // -------------------------------------------------------------------------
  function renderExperience() {
    $("#experience-list").innerHTML = data.experience
      .map((entry) => {
        // Support both grouped { company, roles: [...] } and single-role entries
        const roles = Array.isArray(entry.roles)
          ? entry.roles
          : [
              {
                role: entry.role,
                period: entry.period,
                type: entry.type,
                summary: entry.summary,
                highlights: entry.highlights,
                stack: entry.stack
              }
            ];

        return `
        <article class="exp-company-card reveal">
          <div class="exp-company-head">
            <div>
              <h3 class="exp-company-name">${escapeHtml(entry.company)}</h3>
              <div class="exp-location">${escapeHtml(entry.location || "")}</div>
            </div>
            <div class="exp-company-meta">
              <div class="exp-period">${escapeHtml(entry.period)}</div>
              <span class="exp-role-count">${roles.length} ${roles.length === 1 ? "role" : "roles"}</span>
            </div>
          </div>

          <div class="exp-roles-timeline">
            ${roles
              .map(
                (r) => `
              <div class="exp-role-item">
                <div class="exp-role-top">
                  <div>
                    <h4 class="exp-role">${escapeHtml(r.role)}</h4>
                    ${r.type ? `<span class="exp-type">${escapeHtml(r.type)}</span>` : ""}
                  </div>
                  <div class="exp-role-period">${escapeHtml(r.period)}</div>
                </div>
                <p class="exp-summary">${escapeHtml(r.summary)}</p>
                <ul class="exp-highlights">
                  ${(r.highlights || []).map((h) => `<li>${formatInline(h)}</li>`).join("")}
                </ul>
                <div class="chip-row">
                  ${(r.stack || []).map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </article>`;
      })
      .join("");

    $("#cert-grid").innerHTML = (data.certifications || [])
      .map(
        (cert) => `
        <div class="edu-card is-highlight">
          <h4 class="edu-degree">${escapeHtml(cert.name)}</h4>
          <div class="edu-inst">${escapeHtml(cert.issuer)}</div>
          <div class="edu-meta">
            <span class="edu-score">${escapeHtml(cert.status)}</span>
            <span>${escapeHtml(cert.period)}</span>
          </div>
        </div>`
      )
      .join("");
  }

  // -------------------------------------------------------------------------
  // 02 / Skills Section
  // -------------------------------------------------------------------------
  function setupSkills() {
    $("#skills-grid").innerHTML = data.skillGroups
      .map(
        (group) => `
        <article class="skill-card reveal">
          <div class="skill-card-head">
            <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
            <span class="skill-card-hint">${escapeHtml(group.hint)}</span>
          </div>
          <div class="skill-tags">
            ${group.skills
              .map(
                (skill) => `
                <span class="skill-tag" data-skill-level="${escapeHtml(skill.level)}">
                  <span class="dot dot-${skill.level.toLowerCase()}" aria-hidden="true"></span>
                  <span>${escapeHtml(skill.name)}</span>
                </span>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    const legend = $("#skill-legend");
    legend.addEventListener("click", (e) => {
      const btn = e.target.closest(".legend-pill");
      if (!btn) return;
      const level = btn.dataset.level;
      $$(".legend-pill", legend).forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      $$(".skill-tag").forEach((tag) => {
        const match = level === "all" || tag.dataset.skillLevel === level;
        tag.classList.toggle("is-dimmed", !match);
      });
    });
  }

  // -------------------------------------------------------------------------
  // 03 / Featured Projects (supports status: "visible" | "coming-soon")
  // -------------------------------------------------------------------------
  function isProjectComingSoon(project) {
    return String(project.status || "visible").toLowerCase() === "coming-soon";
  }

  function setupProjects() {
    const container = $("#projects-container");
    container.innerHTML = data.projects
      .map((p) => {
        const comingSoon = isProjectComingSoon(p);
        const hasVideo = !comingSoon && Boolean(p.videoUrl);
        const badgeText = comingSoon
          ? "◷ COMING SOON"
          : `✦ ${escapeHtml(p.badge || "FEATURED PROJECT")}`;

        return `
        <article class="featured-card reveal ${comingSoon ? "is-coming-soon" : ""}">
          <div class="featured-card-content">
            <span class="featured-badge ${comingSoon ? "is-coming-soon" : ""}">${badgeText}</span>
            <div class="featured-grid">
              <div class="project-media" data-video-box="${escapeHtml(p.id)}">
                <img class="project-media-img" src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.title)} interface preview" />
                ${
                  !comingSoon
                    ? hasVideo
                      ? `<video class="project-media-video" src="${escapeHtml(p.videoUrl)}" muted loop playsinline preload="metadata"></video>
                         <span class="media-hover-pill">▶ Hover to preview</span>`
                      : `<span class="media-hover-pill">▶ Demo video coming soon</span>`
                    : ""
                }
              </div>

              <div class="featured-info">
                <h3 class="featured-title">${escapeHtml(p.title)}</h3>
                <p class="featured-tagline">${escapeHtml(p.tagline)}</p>
                <p class="featured-desc">${formatInline(p.description)}</p>
                <div class="chip-row">
                  ${p.stack.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
                </div>
                <div class="featured-actions">
                  ${
                    comingSoon
                      ? `<span class="btn btn-secondary btn-disabled" aria-disabled="true">Coming soon</span>`
                      : `<button type="button" class="btn btn-primary" data-open-project="${escapeHtml(p.id)}">
                           <span>Explore</span>
                           <span aria-hidden="true">↗</span>
                         </button>
                         ${
                           p.githubUrl
                             ? `<a class="btn btn-secondary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">
                                  ${SOCIAL_ICONS.github}
                                  <span>Source</span>
                                </a>`
                             : ""
                         }
                         ${
                           p.liveUrl
                             ? `<a class="btn btn-secondary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
                             : ""
                         }`
                  }
                </div>
              </div>
            </div>
          </div>
          ${
            comingSoon
              ? `<div class="card-coming-soon-overlay" aria-label="${escapeHtml(p.title)} is coming soon">
                   <span class="coming-soon-pill">◷ Coming Soon</span>
                   <p class="coming-soon-note">${escapeHtml(p.title)} is currently in active development.</p>
                 </div>`
              : ""
          }
        </article>`;
      })
      .join("");

    // Wire hover-to-play video smoothly whenever videoUrl is attached on visible projects
    $$(".project-media").forEach((box) => {
      const video = box.querySelector("video");
      if (!video) return;
      box.addEventListener("mouseenter", () => {
        box.classList.add("is-playing");
        video.play().catch(() => {});
      });
      box.addEventListener("mouseleave", () => {
        box.classList.remove("is-playing");
        video.pause();
        video.currentTime = 0;
      });
    });

    $$("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
    });
  }

  function openProjectModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p || isProjectComingSoon(p)) return;

    $("#project-modal-meta").textContent = `${p.category} · ${p.year}`;
    const flowHtml = p.architectureFlow
      .map((node, i) =>
        i < p.architectureFlow.length - 1
          ? `<span class="arch-node">${escapeHtml(node)}</span><span class="arch-arrow" aria-hidden="true">→</span>`
          : `<span class="arch-node">${escapeHtml(node)}</span>`
      )
      .join("");

    $("#project-modal-body").innerHTML = `
      <h2 class="drawer-title" id="project-modal-title">${escapeHtml(p.title)}</h2>
      <p class="drawer-subtitle">${escapeHtml(p.tagline)}</p>

      <div class="chip-row" style="margin-bottom: 16px;">
        ${p.stack.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
      </div>

      <div class="arch-diagram">
        <div class="arch-label">Architecture &amp; Pipeline Flow</div>
        <div class="arch-steps">${flowHtml}</div>
      </div>

      <div class="case-block">
        <h3>Problem</h3>
        <p>${formatInline(p.caseStudy.problem)}</p>
      </div>

      <div class="case-block">
        <h3>Approach</h3>
        <p>${formatInline(p.caseStudy.approach)}</p>
      </div>

      <div class="case-block">
        <h3>Key Engineering Decisions</h3>
        <ul>
          ${p.caseStudy.decisions.map((d) => `<li>${formatInline(d)}</li>`).join("")}
        </ul>
      </div>

      <div class="case-block">
        <h3>Outcome &amp; Roadmap</h3>
        <p>${formatInline(p.caseStudy.outcome)}</p>
      </div>

      <div class="hero-cta" style="margin-top: 28px;">
        ${p.githubUrl ? `<a class="btn btn-primary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>` : ""}
        ${p.liveUrl ? `<a class="btn btn-secondary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open live demo ↗</a>` : ""}
      </div>
    `;

    openModal("project-modal");
  }

  // -------------------------------------------------------------------------
  // 04 / Blog Card Grid (with Cover Images + Overlaid Tags)
  // -------------------------------------------------------------------------
  let currentBlogCategory = "All";

  function setupBlog() {
    const categories = ["All", ...new Set(data.blogPosts.map((b) => b.category))];
    const filterEl = $("#blog-filters");

    filterEl.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat === "All" ? "is-active" : ""}" data-blog-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    filterEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      currentBlogCategory = btn.dataset.blogCat;
      $$(".filter-pill", filterEl).forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      renderBlogGrid();
    });

    const scrollEl = $("#blog-modal-scroll");
    scrollEl.addEventListener("scroll", () => {
      const max = scrollEl.scrollHeight - scrollEl.clientHeight;
      const pct = max > 0 ? Math.min(100, (scrollEl.scrollTop / max) * 100) : 100;
      $("#reader-progress").style.width = `${pct}%`;
    });

    renderBlogGrid();
  }

  function renderBlogGrid() {
    const filtered =
      currentBlogCategory === "All"
        ? data.blogPosts
        : data.blogPosts.filter((post) => post.category === currentBlogCategory);

    $("#blog-grid").innerHTML = filtered
      .map((post) => {
        const isUpcoming = post.status === "Upcoming";
        const tag = isUpcoming ? "article" : "button";
        const attrs = isUpcoming
          ? 'class="blog-card is-upcoming"'
          : `type="button" class="blog-card" data-open-blog="${escapeHtml(post.id)}"`;
        const tags = (post.tags || [post.category]).slice(0, 2);

        return `
        <${tag} ${attrs}>
          <div class="blog-card-media">
            <img class="blog-card-img" src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.title)}" loading="lazy" />
            <div class="blog-tag-overlay">
              ${tags.map((t) => `<span class="overlay-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div class="blog-card-body">
            <h3 class="blog-card-title">${escapeHtml(post.title)}</h3>
            <p class="blog-card-summary">${escapeHtml(post.summary)}</p>
            <div class="blog-card-footer">
              <span>${escapeHtml(post.date)}</span>
              ${
                isUpcoming
                  ? `<span class="badge-upcoming">Upcoming</span>`
                  : `<span class="blog-read-link">${escapeHtml(post.readTime)} →</span>`
              }
            </div>
          </div>
        </${tag}>`;
      })
      .join("");

    $$("[data-open-blog]").forEach((btn) => {
      btn.addEventListener("click", () => openBlogModal(btn.dataset.openBlog));
    });
  }

  function renderArticleBlock(block, idx) {
    switch (block.type) {
      case "h2":
        return `<h2>${escapeHtml(block.text)}</h2>`;
      case "p":
        return `<p>${formatInline(block.text)}</p>`;
      case "list":
        return `<ul>${block.items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`;
      case "callout":
        return `<div class="reader-callout">${formatInline(block.text)}</div>`;
      case "code":
        return `
          <div class="code-block-wrap">
            <div class="code-block-head">
              <span>${escapeHtml(block.lang || "code")}</span>
              <button type="button" class="copy-json-btn" data-copy-snippet="${idx}">Copy</button>
            </div>
            <pre><code>${escapeHtml(block.code)}</code></pre>
          </div>`;
      default:
        return "";
    }
  }

  function openBlogModal(postId) {
    const post = data.blogPosts.find((b) => b.id === postId);
    if (!post || post.status === "Upcoming") return;

    $("#blog-modal-meta").textContent = `${post.category} · ${post.readTime}`;
    const bodyHtml = (post.blocks || [])
      .map((block, i) => renderArticleBlock(block, i))
      .join("");

    $("#blog-modal-body").innerHTML = `
      ${post.imageUrl ? `<img class="reader-cover" src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.title)}" />` : ""}
      <h1 class="reader-title" id="blog-modal-title">${escapeHtml(post.title)}</h1>
      <div class="reader-meta-bar">
        <span>${escapeHtml(post.date)}</span>
        <span>${escapeHtml(post.category)}</span>
        <span>${escapeHtml(post.readTime)}</span>
      </div>
      ${bodyHtml}
    `;

    $$("[data-copy-snippet]", $("#blog-modal-body")).forEach((btn) => {
      const idx = Number(btn.dataset.copySnippet);
      btn.addEventListener("click", () => {
        copyText(post.blocks[idx]?.code || "", "Code snippet copied");
      });
    });

    $("#blog-modal-scroll").scrollTop = 0;
    $("#reader-progress").style.width = "0%";
    openModal("blog-modal");
  }

  // -------------------------------------------------------------------------
  // 05 / Contact Form (supports Formspree/Web3Forms endpoint OR mailto draft)
  // -------------------------------------------------------------------------
  function setupContactForm() {
    const form = $("#contact-form");
    const feedback = $("#cf-feedback");
    const submitBtn = $("#cf-submit");

    function showFeedback(text, isError = false) {
      feedback.textContent = text;
      feedback.classList.toggle("is-error", isError);
      feedback.hidden = false;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#cf-name").value.trim();
      const email = $("#cf-email").value.trim();
      const message = $("#cf-message").value.trim();

      if (!name || !email || !message) {
        showFeedback("Please fill in your name, email, and message.", true);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback("Please enter a valid email address.", true);
        return;
      }

      const endpoint = (data.profile.formEndpoint || "").trim();
      if (endpoint) {
        submitBtn.disabled = true;
        try {
          const resp = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message })
          });
          if (!resp.ok) throw new Error("Request failed");
          showFeedback("Thanks for reaching out! Your message has been sent.");
          showToast("Message sent!");
          form.reset();
        } catch {
          showFeedback("Could not send right now — please try again shortly.", true);
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      // No backend endpoint configured yet: open a clean pre-filled email draft
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`Hi Omkar,\n\n${message}\n\nBest,\n${name}\n${email}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showFeedback(
        "Opening your email app with your message ready to send."
      );
      showToast("Email draft ready!");
    });
  }

  // -------------------------------------------------------------------------
  // Modal Manager
  // -------------------------------------------------------------------------
  let lastFocused = null;

  function openModal(id) {
    lastFocused = document.activeElement;
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const focusable = modal.querySelector("input, button");
    if (focusable) focusable.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if ($$(".modal-backdrop:not([hidden])").length === 0) {
      document.body.classList.remove("modal-open");
    }
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function closeAllModals() {
    $$(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
  }

  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // -------------------------------------------------------------------------
  // Quick Jump Command Palette (Ctrl/Cmd + K)
  // -------------------------------------------------------------------------
  function setupCommandPalette() {
    const items = [
      { label: "Work Experience", type: "Section", run: () => (location.hash = "#experience") },
      { label: "Skills & Technical Stack", type: "Section", run: () => (location.hash = "#skills") },
      { label: "Personal Project — DocPulse", type: "Section", run: () => (location.hash = "#projects") },
      { label: "Engineering Blogs & Articles", type: "Section", run: () => (location.hash = "#writing") },
      { label: "Contact Form", type: "Section", run: () => (location.hash = "#contact") },
      {
        label: `Copy Email (${data.profile.email})`,
        type: "Action",
        run: () => copyText(data.profile.email, `Copied ${data.profile.email}`)
      },
      {
        label: "Toggle Dark / Light Theme",
        type: "Action",
        run: () => $("#theme-toggle").click()
      },
      ...data.projects.map((p) => {
        const comingSoon = isProjectComingSoon(p);
        return {
          label: `${p.title} — ${p.tagline}`,
          type: comingSoon ? "Coming soon" : "Project",
          run: () => (comingSoon ? (location.hash = "#projects") : openProjectModal(p.id))
        };
      }),
      ...data.blogPosts
        .filter((b) => b.status === "Published")
        .map((b) => ({
          label: b.title,
          type: "Article",
          run: () => openBlogModal(b.id)
        }))
    ];

    const input = $("#cmd-input");
    const list = $("#cmd-list");
    let visibleItems = items;
    let selectedIdx = 0;

    function renderList() {
      const q = input.value.trim().toLowerCase();
      visibleItems = q
        ? items.filter(
            (item) =>
              item.label.toLowerCase().includes(q) ||
              item.type.toLowerCase().includes(q)
          )
        : items;
      selectedIdx = 0;

      if (!visibleItems.length) {
        list.innerHTML = `<li class="empty-state" style="padding:20px;">No matches found.</li>`;
        return;
      }

      list.innerHTML = visibleItems
        .map(
          (item, i) => `
          <li>
            <button type="button" class="cmd-item ${i === selectedIdx ? "is-selected" : ""}" data-cmd-idx="${i}">
              <span>${escapeHtml(item.label)}</span>
              <span class="cmd-item-type">${escapeHtml(item.type)}</span>
            </button>
          </li>`
        )
        .join("");

      $$("[data-cmd-idx]", list).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = visibleItems[Number(btn.dataset.cmdIdx)];
          closeModal("cmd-modal");
          item.run();
        });
      });
    }

    function openCmd() {
      input.value = "";
      renderList();
      openModal("cmd-modal");
    }

    $("#cmd-trigger").addEventListener("click", openCmd);
    input.addEventListener("input", renderList);

    input.addEventListener("keydown", (e) => {
      if (!visibleItems.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % visibleItems.length;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + visibleItems.length) % visibleItems.length;
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = visibleItems[selectedIdx];
        closeModal("cmd-modal");
        item.run();
        return;
      } else {
        return;
      }

      $$("[data-cmd-idx]", list).forEach((btn, i) => {
        btn.classList.toggle("is-selected", i === selectedIdx);
      });
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const isOpen = !$("#cmd-modal").hidden;
        if (isOpen) closeModal("cmd-modal");
        else openCmd();
      } else if (e.key === "Escape") {
        closeAllModals();
      }
    });
  }

  // -------------------------------------------------------------------------
  // Header scroll border, Mobile Menu, Scroll Spy & Reveal Animations
  // -------------------------------------------------------------------------
  function setupChrome() {
    const header = $("#site-header");
    window.addEventListener(
      "scroll",
      () => header.classList.toggle("is-scrolled", window.scrollY > 12),
      { passive: true }
    );

    const mobileBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    mobileBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    $$("a", mobileNav).forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Progressive enhancement scroll reveal
    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );
      $$(".reveal").forEach((el) => observer.observe(el));

      setTimeout(() => {
        $$(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
      }, 900);
    }

    // Active nav highlight
    const navLinks = $$(".nav-links a");
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) =>
              a.classList.toggle("is-active", a.getAttribute("href") === id)
            );
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  // Boot
  hydrateProfile();
  renderExperience();
  setupSkills();
  setupProjects();
  setupBlog();
  setupContactForm();
  setupCommandPalette();
  setupChrome();
})();
