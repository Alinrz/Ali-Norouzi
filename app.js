(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.7L19.6 10.6l-5.7 1.9L12 18.2l-1.9-5.7-5.7-1.9 5.7-1.9L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></svg>`,
    leaf: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    scholar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>`,
    orcid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM8.6 16.5H7.2V9.3h1.4zm-.7-8.3a.9.9 0 1 1 .9-.9.9.9 0 0 1-.9.9zm5.9 8.3h-3.1V9.3h3.1c2.5 0 3.9 1.5 3.9 3.6s-1.4 3.6-3.9 3.6zm-.1-5.9h-1.6v4.6h1.6c1.6 0 2.5-.9 2.5-2.3s-.9-2.3-2.5-2.3z"/></svg>`,
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>`,
    pdf: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 2H6.5A2.5 2.5 0 0 0 4 4.5v15A2.5 2.5 0 0 0 6.5 22h11a2.5 2.5 0 0 0 2.5-2.5V8L14 2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 2v6h6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><text x="12" y="17.2" text-anchor="middle" fill="currentColor" font-family="system-ui,-apple-system,sans-serif" font-size="6.4" font-weight="800" letter-spacing="0.2">PDF</text></svg>`
  };

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  function highlightAuthor(authorsText) {
    return authorsText.replace(/(Ali Norouzi|Norouzi,\s*A\.?)/gi, "<strong>$1</strong>");
  }

  /* 1. Hero + Circular Avatar + Icon Bar Below Photo */
  function renderHero() {
    const p = data.profile;
    document.getElementById("heroAvailability").textContent = p.availability;
    document.getElementById("heroName").textContent = p.name;
    document.getElementById("heroTagline").textContent = `${p.tagline} · ${p.affiliation}`;
    document.getElementById("heroBio").textContent = p.bio;
    document.getElementById("footerUpdated").textContent = `Last updated: ${p.lastUpdated}`;

    const photo = document.getElementById("profilePhoto");
    if (p.profilePhoto) photo.src = p.profilePhoto;

    const actions = document.getElementById("heroActions");
    actions.innerHTML = `
      <a href="mailto:${p.email}" class="btn btn-primary">
        ${ICONS.mail}
        Get in Touch
      </a>
      ${p.cvFile
        ? `<a href="${p.cvFile}" download class="btn btn-secondary">Download CV (PDF)</a>`
        : `<button type="button" class="btn btn-secondary" id="heroPrintBtn">Save / Print CV</button>`
      }
      <a href="#publications" class="btn btn-secondary">Publications ↓</a>
    `;

    const heroPrintBtn = document.getElementById("heroPrintBtn");
    if (heroPrintBtn) heroPrintBtn.addEventListener("click", () => window.print());

    // Icon-only Contact & Social Links beneath circular photo (no duplicate print icon or email text)
    const iconBar = document.getElementById("profileIconBar");
    const iconItems = [
      { label: "Email", href: `mailto:${p.email}`, icon: ICONS.mail, external: false },
      { label: "LinkedIn", href: p.linkedin, icon: ICONS.linkedin, external: true }
    ];
    if (p.googleScholar) iconItems.push({ label: "Google Scholar", href: p.googleScholar, icon: ICONS.scholar, external: true });
    if (p.orcid) iconItems.push({ label: "ORCID", href: p.orcid, icon: ICONS.orcid, external: true });
    if (p.github) iconItems.push({ label: "GitHub", href: p.github, icon: ICONS.github, external: true });

    iconBar.innerHTML = iconItems.map(item =>
      `<a class="social-icon-link" href="${item.href}" data-tooltip="${item.label}" aria-label="${item.label}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>${item.icon}</a>`
    ).join("");
  }

  /* 2. Metrics (3 Balanced Academic Cards) */
  function renderMetrics() {
    const grid = document.getElementById("metricsGrid");
    grid.innerHTML = data.metrics.map(m => `
      <div class="metric-card">
        <div>
          <div class="metric-label">${m.label}</div>
          <div class="metric-sub">${m.sublabel}</div>
        </div>
        <div class="metric-value" data-target="${m.value}" data-decimals="${m.decimals}" data-suffix="${m.suffix}">0${m.suffix}</div>
      </div>
    `).join("");

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals, 10) || 0;
        const suffix = el.dataset.suffix || "";
        const duration = 780;
        const start = performance.now();

        function tick(now) {
          const prog = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - prog, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (prog < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.35 });

    grid.querySelectorAll(".metric-value").forEach(el => observer.observe(el));
  }

  /* 3. Research Interests (Minimal, No Descriptions) */
  function renderResearch() {
    document.getElementById("researchGrid").innerHTML = data.researchInterests.map((item, idx) => `
      <div class="research-pill-card reveal" style="transition-delay:${idx * 50}ms">
        <div class="research-icon">${ICONS[item.icon] || ICONS.sparkles}</div>
        <h3 class="research-pill-title">${item.title}</h3>
      </div>
    `).join("");
  }

  /* 4. Education */
  function renderEducation() {
    document.getElementById("educationGrid").innerHTML = data.education.map((edu, idx) => `
      <article class="edu-card reveal" style="transition-delay:${idx * 65}ms">
        <div class="edu-top">
          <span class="period-badge">${edu.period}</span>
          ${edu.highlightBadge ? `<span class="highlight-badge">${edu.highlightBadge}</span>` : ""}
        </div>
        <div>
          <h3 class="edu-degree">${edu.degree}</h3>
          <p class="edu-school">${edu.institution} · ${edu.location}</p>
        </div>
        <div class="edu-gpa">GPA: ${edu.gpa}</div>
        ${edu.thesis ? `
          <div class="thesis-box">
            <strong>Thesis:</strong>${edu.thesis.title}
            <span class="thesis-grade">(${edu.thesis.grade})</span>
          </div>
        ` : ""}
        <div class="chip-list">
          ${edu.courses.map(c => `<span class="chip">${c}</span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  /* 5. Publications (Chronological Editorial List Ordered by Year) */
  function renderPublications() {
    const container = document.getElementById("publicationsList");
    // Sort strictly descending by year (preserving order within the same year)
    const sorted = [...data.publications].sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));

    container.innerHTML = `<ul class="pub-list">${sorted.map((pub, idx) => {
      const isSub = pub.status.toLowerCase().includes("submission");
      const statusLabel = isSub ? "Under Submission" : "Published";
      const statusClass = isSub ? "under-submission" : "published";
      const titleHtml = pub.link
        ? `<a href="${pub.link}" target="_blank" rel="noopener noreferrer">${pub.title}</a>`
        : pub.title;

      return `
        <li class="pub-row">
          <div class="pub-year-col">
            <span class="pub-year-num">${pub.dateLabel || pub.year}</span>
            <span class="pub-status-dot ${statusClass}">${statusLabel}</span>
          </div>
          <div class="pub-main-col">
            <h3 class="pub-title">${titleHtml}</h3>
            <p class="pub-meta-line">
              ${highlightAuthor(pub.authors)} · <span class="pub-venue-inline">${pub.venue}</span>
            </p>
          </div>
          <div class="pub-actions-col">
            ${pub.link ? `<a class="pub-btn pub-btn-link" href="${pub.link}" target="_blank" rel="noopener noreferrer">Paper ↗</a>` : ""}
            ${pub.fullTextLink ? `<a class="pub-btn pub-btn-link" href="${pub.fullTextLink}" target="_blank" rel="noopener noreferrer">Full Text ↗</a>` : ""}
            ${pub.doi ? `<a class="pub-btn pub-btn-link" href="${pub.doi}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ""}
            <button type="button" class="pub-btn" data-copy-apa="${idx}">APA</button>
            <button type="button" class="pub-btn" data-copy-bib="${idx}">BibTeX</button>
          </div>
        </li>
      `;
    }).join("")}</ul>`;

    container.addEventListener("click", (e) => {
      const apaBtn = e.target.closest("[data-copy-apa]");
      if (apaBtn) copyText(sorted[apaBtn.dataset.copyApa].apa, "APA citation copied!");
      const bibBtn = e.target.closest("[data-copy-bib]");
      if (bibBtn) copyText(sorted[bibBtn.dataset.copyBib].bibtex, "BibTeX copied!");
    });
  }

  /* 6. Work Experience (Minimal Editorial List with Category Filters) */
  function renderExperience() {
    const categories = ["All", ...new Set(data.experience.map(e => e.category))];
    const filterWrap = document.getElementById("experienceFilters");
    const panel = document.getElementById("experienceTimeline");

    let activeCat = "All";

    function drawExp() {
      const items = activeCat === "All"
        ? data.experience
        : data.experience.filter(item => item.category === activeCat);

      panel.innerHTML = `<ul class="exp-list">${items.map(item => `
        <li class="exp-row">
          <div class="exp-period-col">
            <span class="${item.current ? "exp-live-dot" : "exp-dot"}" aria-hidden="true"></span>
            <span>${item.period}</span>
          </div>
          <div class="exp-main-col">
            <div class="exp-headline">
              <span class="exp-role">${item.role}</span>
              <span class="exp-sep">·</span>
              <span class="exp-org">${item.organization}</span>
            </div>
            ${item.details ? `<p class="exp-subline">${item.details}</p>` : ""}
          </div>
          <div class="exp-right-col">
            ${item.tag
              ? (item.tagUrl
                  ? `<a class="highlight-badge" href="${item.tagUrl}" target="_blank" rel="noopener noreferrer">${item.tag} ↗</a>`
                  : `<span class="highlight-badge">${item.tag}</span>`)
              : ""}
            ${item.link
              ? `<a class="inline-link-pill" href="${item.link}" target="_blank" rel="noopener noreferrer">${item.linkLabel || "Link"} ↗</a>`
              : ""}
          </div>
        </li>
      `).join("")}</ul>`;
    }

    filterWrap.innerHTML = categories.map(cat => `
      <button type="button" class="filter-pill ${cat === "All" ? "active" : ""}" data-cat="${cat}">${cat}</button>
    `).join("");

    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      filterWrap.querySelectorAll(".filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      drawExp();
    });

    drawExp();
  }

  /* 7. Skills & Languages */
  function renderSkills() {
    const s = data.skills;
    document.getElementById("skillsLayout").innerHTML = `
      <div class="skill-panel reveal">
        <h3>Programming &amp; Core Competencies</h3>
        <div class="skill-tags" style="margin-bottom:0.75rem;">
          ${s.programming.map(p => `<span class="skill-badge">${p.name} <span class="skill-level">${p.level}</span></span>`).join("")}
        </div>
        <div class="chip-list">
          ${s.domain.map(d => `<span class="chip">${d}</span>`).join("")}
        </div>
      </div>

      <div class="skill-panel reveal reveal-delay-1">
        <h3>Software &amp; Engineering Tools</h3>
        <div class="skill-tags">
          ${s.software.map(sw => `<span class="skill-badge">${sw.name} <span class="skill-level">${sw.level}</span></span>`).join("")}
        </div>
      </div>

      <div class="skill-panel reveal">
        <h3>Interpersonal Strengths</h3>
        <div class="skill-tags">
          ${s.personal.map(p => `<span class="skill-badge">${p}</span>`).join("")}
        </div>
      </div>

      <div class="skill-panel reveal reveal-delay-1">
        <h3>Languages</h3>
        <div class="lang-list">
          ${s.languages.map(l => `
            <div>
              <div class="lang-row-top">
                <strong>${l.name}</strong>
                <span style="color:var(--ink-muted)">${l.level}</span>
              </div>
              <div class="lang-bar"><div class="lang-fill" style="width:${l.percent}%"></div></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  /* 8. Honors & Teaching */
  function renderHonorsAndTeaching() {
    document.getElementById("honorsList").innerHTML = data.honors.map((h, idx) => `
      <article class="honor-card reveal" style="transition-delay:${idx * 45}ms">
        <div class="honor-row">
          <div>
            <h3 class="honor-title">${h.title}</h3>
            <p class="honor-org">${h.organization}</p>
          </div>
          <div class="honor-badges">
            <span class="period-badge">${h.year}</span>
            <span class="highlight-badge">${h.badge}</span>
          </div>
        </div>
      </article>
    `).join("");

    document.getElementById("teachingList").innerHTML = data.teaching.map((t, idx) => `
      <article class="teaching-card reveal" style="transition-delay:${idx * 55}ms">
        <div class="honor-row" style="margin-bottom:0.2rem;">
          <h3 class="teaching-title">${t.title}</h3>
          <span class="period-badge">${t.audience}</span>
        </div>
        <p class="teaching-desc">${t.description}</p>
      </article>
    `).join("");
  }

  /* 9. Certifications (Minimal Grouped List) */
  function renderCertifications() {
    const issuers = ["All", "ACEMI", "Coursera", "FAD"];
    const filterWrap = document.getElementById("certFilters");
    const container = document.getElementById("certGrid");
    const searchInput = document.getElementById("certSearch");

    let activeIssuer = "All";
    let query = "";

    function renderGroupPanel(issuerKey, items, useTwoCol) {
      if (!items.length) return "";
      const info = (data.certIssuers && data.certIssuers[issuerKey]) || { name: issuerKey, url: "" };
      const titleHtml = info.url
        ? `<a class="cert-group-title" href="${info.url}" target="_blank" rel="noopener noreferrer">${info.name} <span style="opacity:0.65;font-size:0.74rem;">↗</span></a>`
        : `<span class="cert-group-title">${info.name}</span>`;

      return `
        <div class="cert-group-panel">
          <div class="cert-group-header">
            <div class="cert-group-brand">
              <span class="cert-issuer-dot ${issuerKey.toLowerCase()}" aria-hidden="true"></span>
              ${titleHtml}
            </div>
            <span class="cert-group-count">${items.length} ${items.length === 1 ? "cert" : "certs"}</span>
          </div>
          <ul class="cert-list ${useTwoCol ? "two-col-list" : ""}">
            ${items.map(c => `
              <li class="cert-row">
                ${c.url
                  ? `<a class="cert-row-link" href="${c.url}" target="_blank" rel="noopener noreferrer" title="Open verified certificate">
                      <span class="cert-row-title">${c.title}</span>
                      <span class="cert-row-meta">
                        <span class="cert-date">${c.date}</span>
                        <span class="cert-pdf-icon" title="View Certificate (PDF)" aria-hidden="true">${ICONS.pdf}</span>
                      </span>
                    </a>`
                  : `<div class="cert-row-link">
                      <span class="cert-row-title">${c.title}</span>
                      <span class="cert-row-meta"><span class="cert-date">${c.date}</span></span>
                    </div>`
                }
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    }

    function drawCerts() {
      const filtered = data.certifications.filter(c => {
        const issuerMeta = (data.certIssuers && data.certIssuers[c.issuer]) || {};
        const matchIssuer = activeIssuer === "All" || c.issuer === activeIssuer;
        const matchQuery = !query ||
          c.title.toLowerCase().includes(query) ||
          c.issuer.toLowerCase().includes(query) ||
          (issuerMeta.name || "").toLowerCase().includes(query) ||
          c.date.toLowerCase().includes(query);
        return matchIssuer && matchQuery;
      });

      if (!filtered.length) {
        container.className = "cert-groups-layout single-col";
        container.innerHTML = `<p style="color:var(--ink-muted);margin:0.4rem 0;">No certifications match your search.</p>`;
        return;
      }

      const acemiItems = filtered.filter(c => c.issuer === "ACEMI");
      const courseraItems = filtered.filter(c => c.issuer === "Coursera");
      const fadItems = filtered.filter(c => c.issuer === "FAD");
      const otherItems = filtered.filter(c => !["ACEMI", "Coursera", "FAD"].includes(c.issuer));

      const hasLeft = acemiItems.length > 0;
      const hasRight = (courseraItems.length + fadItems.length + otherItems.length) > 0;

      if (hasLeft && hasRight) {
        container.className = "cert-groups-layout";
        container.innerHTML = `
          <div class="cert-col-stack">
            ${renderGroupPanel("ACEMI", acemiItems, false)}
          </div>
          <div class="cert-col-stack">
            ${renderGroupPanel("Coursera", courseraItems, false)}
            ${renderGroupPanel("FAD", fadItems, false)}
            ${otherItems.length ? renderGroupPanel(otherItems[0].issuer, otherItems, false) : ""}
          </div>
        `;
      } else {
        container.className = "cert-groups-layout single-col";
        let htmlOut = "";
        if (acemiItems.length) htmlOut += renderGroupPanel("ACEMI", acemiItems, acemiItems.length > 5);
        if (courseraItems.length) htmlOut += renderGroupPanel("Coursera", courseraItems, courseraItems.length > 5);
        if (fadItems.length) htmlOut += renderGroupPanel("FAD", fadItems, false);
        if (otherItems.length) htmlOut += renderGroupPanel(otherItems[0].issuer, otherItems, otherItems.length > 5);
        container.innerHTML = htmlOut;
      }
    }

    filterWrap.innerHTML = issuers.map(iss => {
      const count = iss === "All" ? data.certifications.length : data.certifications.filter(c => c.issuer === iss).length;
      return `<button type="button" class="filter-pill ${iss === "All" ? "active" : ""}" data-issuer="${iss}">${iss} (${count})</button>`;
    }).join("");

    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeIssuer = btn.dataset.issuer;
      filterWrap.querySelectorAll(".filter-pill").forEach(b => b.classList.toggle("active", b === btn));
      drawCerts();
    });

    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      drawCerts();
    });

    drawCerts();
  }

  /* 10. References */
  function renderReferences() {
    document.getElementById("referencesGrid").innerHTML = data.references.map((r, idx) => `
      <article class="ref-card reveal" style="transition-delay:${idx * 65}ms">
        <div>
          <h3 class="ref-name">${r.name}</h3>
          <p class="ref-role">${r.role}</p>
          <p class="ref-inst">${r.institution}</p>
        </div>
        <div class="ref-links">
          <a href="mailto:${r.email}" class="ref-email">${r.email}</a>
          ${(r.links || []).filter(l => l.url).map(l =>
            `<a class="inline-link-pill" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
          ).join("")}
        </div>
      </article>
    `).join("");
  }

  /* 11. Scroll Reveal, Progress Bar, Scroll Spy & Theme */
  function initScrollAndUI() {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

    const navbar = document.getElementById("navbar");
    const progress = document.getElementById("scrollProgress");
    const sections = [...document.querySelectorAll("main section[id]")];
    const navLinks = [...document.querySelectorAll(".nav-link")];

    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
      navbar.classList.toggle("scrolled", scrollTop > 12);

      let currentId = "";
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - 120) currentId = sec.id;
      }
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    }, { passive: true });

    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");

    document.getElementById("themeToggle").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("portfolio-theme", "light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("portfolio-theme", "dark");
      }
    });

    document.getElementById("printBtn").addEventListener("click", () => window.print());

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navLinks");
    menuBtn.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.forEach(l => l.addEventListener("click", () => navMenu.classList.remove("open")));
  }

  renderHero();
  renderMetrics();
  renderResearch();
  renderEducation();
  renderPublications();
  renderExperience();
  renderSkills();
  renderHonorsAndTeaching();
  renderCertifications();
  renderReferences();
  initScrollAndUI();
})();
