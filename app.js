/* Renders every collection in data.js into the page shell and wires the form. */
(function () {
  'use strict';

  const D = window.DATA;
  if (!D) return;

  const $ = (sel) => document.querySelector(sel);

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));

  const setText = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };

  /* certificates, shared by the hackathon list, the credential grid and the
     lightbox — one list so a "Certificate" link opens the right neighbour */
  const certsWithImage = (Array.isArray(D.certifications) ? D.certifications : []).filter((c) => c.image);
  const certShots = certsWithImage.map((c) => ({
    src: c.image,
    alt: c.imageAlt || c.title,
    caption: `${c.event || c.title} · ${c.meta}`
  }));
  const certIndexBySrc = new Map(certsWithImage.map((c, i) => [c.image, i]));

  /* ---------- identity ---------- */
  setText('#hero-first', D.identity.first);
  setText('#hero-last', D.identity.last);
  setText('#hero-role', D.identity.role + ' · B.Tech CSE, SATI Vidisha');
  setText('#tagline', D.identity.taglines[0]);
  setText('#about-copy', D.identity.about);

  const telemetry = $('#hero-telemetry');
  if (telemetry) {
    telemetry.innerHTML = D.identity.telemetry.map((item) => `<li>${esc(item)}</li>`).join('');
  }

  const spec = $('#about-spec');
  if (spec) {
    spec.innerHTML = D.identity.spec
      .map(
        (row) =>
          `<div class="record__row"><dt>${esc(row.k)}</dt><span class="record__sep" aria-hidden="true">:</span><dd>${esc(row.v)}</dd></div>`
      )
      .join('');
  }

  const social = $('#about-social');
  if (social) {
    const github = D.profiles.find((p) => /github/i.test(p.platform));
    const linkedin = D.profiles.find((p) => /linkedin/i.test(p.platform));
    const mail = `<a href="mailto:${esc(D.identity.email)}" aria-label="Email"><svg class="stroked" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg></a>`;
    const ghIcon = `<svg viewBox="0 0 496 512" aria-hidden="true"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path></svg>`;
    const liIcon = `<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"></path></svg>`;

    social.innerHTML =
      mail +
      (github ? `<a href="${esc(github.href)}" target="_blank" rel="noopener" aria-label="GitHub">${ghIcon}</a>` : '') +
      (linkedin ? `<a href="${esc(linkedin.href)}" target="_blank" rel="noopener" aria-label="LinkedIn">${liIcon}</a>` : '');
  }

  /* ---------- experience ---------- */
  const exp = $('#exp-list');
  if (exp) {
    exp.innerHTML = D.experience
      .map(
        (job, i) => `
        <li class="tl-item reveal">
          <article class="tl-card">
            <div class="tl-top">
              <span class="tl-num mono">${String(i + 1).padStart(2, '0')}</span>
              <span class="tl-dates mono">${esc(job.start)} to ${esc(job.end)}</span>
            </div>
            <div class="tl-head">
              ${job.logo ? `<span class="tl-logo"><img src="${esc(job.logo)}" alt="${esc(job.logoAlt || job.company + ' logo')}" width="96" height="96" loading="lazy" decoding="async" /></span>` : ''}
              <div>
                <h3 class="tl-role">${esc(job.role)}</h3>
                <p class="tl-company mono">${esc(job.company)}${job.location ? ' · ' + esc(job.location) : ''}</p>
              </div>
            </div>
            <ul class="bullets">${job.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
            <ul class="chips">${job.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
          </article>
        </li>`
      )
      .join('');
  }

  /* ---------- education ---------- */
  const edu = $('#edu-list');
  if (edu && Array.isArray(D.education)) {
    edu.innerHTML = D.education
      .map(
        (e) => `
        <article class="edu__card reveal">
          <div>
            <h4 class="edu__school">${esc(e.institution)}</h4>
            <p class="edu__place">${esc(e.place)}</p>
            <p class="edu__degree mono">${esc(e.degree)}</p>
          </div>
          <p class="edu__when mono">${esc(e.when)}<span>${esc(e.gpa)}</span></p>
          <p class="edu__note">${esc(e.note)}</p>
          <ul class="chips">${e.focus.map((f) => `<li class="chip">${esc(f)}</li>`).join('')}</ul>
        </article>`
      )
      .join('');
  }

  /* ---------- hackathons and courses ---------- */
  const renderCredentials = (listEl, rows) => {
    if (!listEl || !Array.isArray(rows)) return;
    listEl.innerHTML = rows
      .filter((h) => !h.hidden)
      .map((h, i) => {
        const certIndex = h.cert ? certIndexBySrc.get(h.cert) : undefined;
        const open = Number.isInteger(certIndex) ? ` data-cert-open="${certIndex}"` : '';
        return `
        <li class="hack reveal">
          <span class="hack__num mono">${String(i + 1).padStart(2, '0')}</span>
          <span class="hack__head">
            ${
              h.cert
                ? `<button class="hack__thumb" type="button"${open} aria-label="Open the certificate: ${esc(h.name)}">
              <img src="${esc(h.cert)}" alt="Certificate: ${esc(h.name)}" width="1200" height="900" loading="lazy" decoding="async" />
            </button>`
                : ''
            }
            <span class="hack__name">${esc(h.name)}</span>
          </span>
          <span class="hack__end">
            ${h.note ? `<span class="hack__note mono">${esc(h.note)}</span>` : ''}
            ${
              h.cert
                ? `<a class="hack__cert mono" href="${esc(h.cert)}" target="_blank" rel="noopener"${open}>Certificate <span aria-hidden="true">↗</span></a>`
                : ''
            }
          </span>
        </li>`;
      })
      .join('');
  };

  renderCredentials($('#hack-list'), D.hackathons);
  renderCredentials($('#course-list'), D.courses);

  /* ---------- lightbox: the certificate previews open it ---------- */
  const lightbox = $('#lightbox');
  const bigImg = $('#lightbox-img');
  const capEl = $('#lightbox-cap');
  const countEl = $('#lightbox-count');
  let activeShots = [];
  let at = 0;

  const paintLightbox = (index) => {
    if (!lightbox || !activeShots.length) return;
    at = (index + activeShots.length) % activeShots.length;
    const shot = activeShots[at];
    bigImg.src = shot.src;
    bigImg.alt = shot.alt || '';
    capEl.textContent = shot.caption || '';
    countEl.textContent = `${String(at + 1).padStart(2, '0')} / ${String(activeShots.length).padStart(2, '0')}`;
  };

  const openLightbox = (list, index) => {
    if (!lightbox || !Array.isArray(list) || !list.length) return;
    activeShots = list;
    paintLightbox(index);
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  };

  if (lightbox) {
    $('#lightbox-prev').addEventListener('click', () => paintLightbox(at - 1));
    $('#lightbox-next').addEventListener('click', () => paintLightbox(at + 1));
    $('#lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    document.addEventListener('keydown', (event) => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') paintLightbox(at - 1);
      if (event.key === 'ArrowRight') paintLightbox(at + 1);
    });
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-cert-open]');
      if (!trigger) return;
      const index = Number(trigger.dataset.certOpen);
      if (!Number.isInteger(index) || !certShots[index]) return;
      event.preventDefault();
      openLightbox(certShots, index);
    });
  }

  /* ---------- projects ---------- */
  const projects = $('#projects-grid');
  if (projects) {
    projects.innerHTML = D.projects
      .map(
        (p, i) => `
        <article class="card card--world reveal" style="--glow:${esc(p.glow || '#3fe8ff')}">
          <span class="card__index mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div class="card__world" data-world="${esc(p.world || '')}" aria-hidden="true"></div>
          <div class="card__top">
            <span class="card__cat"><i class="card__dot" aria-hidden="true"></i>${esc(p.category)}</span>
            <span class="status-tag">${esc(p.status)}</span>
          </div>
          <h3 class="card__title">${esc(p.title)}</h3>
          <p class="card__desc">${esc(p.description)}</p>
          <ul class="chips">${p.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
          ${p.role ? `<p class="card__role mono">${esc(p.role)}</p>` : ''}
          ${p.limits ? `<p class="card__limit mono">Limit: ${esc(p.limits)}</p>` : ''}
          ${(p.shots || []).length
            ? `<div class="card__shots">${p.shots
                .map(
                  (s) => `<a href="${esc(s.src)}" target="_blank" rel="noopener" aria-label="Open the screenshot: ${esc(s.alt)}"><img src="${esc(s.src)}" alt="${esc(s.alt)}"${
                    s.width ? ` width="${s.width}" height="${s.height}"` : ''
                  } loading="lazy" decoding="async" /></a>`
                )
                .join('')}</div>`
            : ''}
          <div class="card__links">
            ${p.case ? `<a class="link" href="${esc(p.case)}">Case study <span aria-hidden="true">→</span></a>` : ''}
            ${p.live ? `<a class="link" href="${esc(p.live)}" target="_blank" rel="noopener">Live app <span aria-hidden="true">↗</span></a>` : ''}
            ${p.demo ? `<a class="link" href="${esc(p.demo)}" target="_blank" rel="noopener">Demo <span aria-hidden="true">↗</span></a>` : ''}
            ${p.source ? `<a class="link" href="${esc(p.source)}" target="_blank" rel="noopener">Source <span aria-hidden="true">↗</span></a>` : ''}
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- research paper ---------- */
  const papers = $('#paper-list');
  if (papers && Array.isArray(D.papers)) {
    papers.innerHTML = D.papers
      .map(
        (p) => `
        <article class="paper__card reveal">
          <a class="paper__page" href="${esc(p.image)}" target="_blank" rel="noopener" aria-label="Open the first page of ${esc(p.title)}">
            <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="1127" height="1600" loading="lazy" decoding="async" />
            <span class="paper__zoom">Open page <span aria-hidden="true">↗</span></span>
          </a>
          <div class="paper__body">
            <p class="paper__badge"><span class="status-tag">${esc(p.status)}</span><span class="paper__note mono">${esc(p.note)}</span></p>
            <h4 class="paper__title">${esc(p.title)}</h4>
            <p class="paper__subtitle">${esc(p.subtitle)}</p>
            <p class="paper__summary">${esc(p.summary)}</p>
            <p class="paper__authors">${p.authors.map((a) => `<b>${esc(a)}</b>`).join('<span class="paper__dot" aria-hidden="true">·</span>')}</p>
            <p class="paper__meta mono">${esc(p.meta)}${p.guide ? ` · guide ${esc(p.guide)}` : ''}</p>
            ${p.case ? `<a class="paper__case mono" href="${esc(p.case)}">Read the case study <span aria-hidden="true">→</span></a>` : ''}
            ${
              p.cert
                ? `<a class="paper__cert" href="${esc(p.cert.src)}" target="_blank" rel="noopener" data-cert-open="${certIndexBySrc.get(p.cert.src) ?? ''}">
              <img src="${esc(p.cert.src)}" alt="${esc(p.cert.alt || p.cert.label)}" width="1200" height="900" loading="lazy" decoding="async" />
              <span class="paper__certlabel mono">${esc(p.cert.label)} <span aria-hidden="true">↗</span></span>
            </a>`
                : ''
            }
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- skills ---------- */
  const tabsEl = $('#skill-tabs');
  const gridEl = $('#skill-grid');
  const sphereEl = $('#skill-sphere');

  if (tabsEl && gridEl) {
    const categories = ['All', ...D.skills.map((group) => group.category)];
    const all = [];
    D.skills.forEach((group) => {
      group.items.forEach((name) => all.push({ name, group: group.category }));
    });

    tabsEl.innerHTML = categories
      .map(
        (cat, i) =>
          `<button class="tab" type="button" aria-pressed="${i === 0}" data-category="${esc(cat)}"><i class="tab__dot" aria-hidden="true"></i>${esc(cat)}</button>`
      )
      .join('');

    const paint = (cat) => {
      const list = cat === 'All' ? all : all.filter((item) => item.group === cat);
      gridEl.innerHTML = list
        .map(
          (item, i) =>
            `<li class="skill" style="--i:${i}"><span>${esc(item.name)}</span><span class="skill__cat">${esc(
              item.group.split(' ')[0]
            )}</span></li>`
        )
        .join('');
      if (sphereEl) sphereEl.dataset.filter = cat;
    };

    paint('All');

    tabsEl.addEventListener('click', (event) => {
      const button = event.target.closest('.tab');
      if (!button) return;
      tabsEl.querySelectorAll('.tab').forEach((tab) => {
        tab.setAttribute('aria-pressed', String(tab === button));
      });
      paint(button.dataset.category);
    });
  }

  /* ---------- design work ---------- */
  const designGrid = $('#design-grid');
  if (designGrid && Array.isArray(D.design)) {
    designGrid.innerHTML = D.design
      .map(
        (d) => `
        <article class="dcase reveal">
          ${
            d.image
              ? `<div class="dcase__shot"><img src="${esc(d.image)}" alt="${esc(d.imageAlt || d.title)}"${
                  d.width ? ` width="${d.width}" height="${d.height}"` : ''
                } loading="lazy" decoding="async" /></div>`
              : `<div class="dcase__shot dcase__shot--type" aria-hidden="true"><span>${esc(d.mark || d.title)}</span></div>`
          }
          <div class="dcase__body">
            <p class="dcase__kind mono">${esc(d.kind)}</p>
            <h3 class="dcase__title">${esc(d.title)}</h3>
            <p class="dcase__sub">${esc(d.subtitle)}</p>
            <p class="dcase__desc">${esc(d.summary)}</p>
            <ul class="chips">${(d.tags || []).map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
            ${
              d.link
                ? `<a class="link" href="${esc(d.link)}"${d.external ? ' target="_blank" rel="noopener"' : ''}>${esc(d.action || 'View')} <span aria-hidden="true">${d.external ? '↗' : '→'}</span></a>`
                : ''
            }
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- graphic design shelf ---------- */
  /* Real pieces, so the wall is a gallery: each image keeps its own
     proportions and the caption names the work and opens the full size file. */
  const wall = $('#graphic-grid');
  if (wall && Array.isArray(D.graphics) && D.graphics.length) {
    wall.innerHTML = D.graphics
      .map(
        (g, i) => `
        <a class="gwork" href="${esc(g.image)}" target="_blank" rel="noopener" aria-label="Open ${esc(g.title)} at full size">
          <img src="${esc(g.image)}" alt="${esc(g.imageAlt || g.title)}"${
            g.width ? ` width="${g.width}" height="${g.height}"` : ''
          } loading="lazy" decoding="async" />
          <span class="gwork__cap">
            <span class="gwork__n mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="gwork__title">${esc(g.title)}</span>
            <span class="gwork__kind mono">${esc(g.kind)}</span>
          </span>
        </a>`
      )
      .join('');
  }

  /* ---------- graphic design wall ----------
     The pieces are grouped by kind, and the pills above the wall show one group
     at a time. Without scripting every piece is simply on the wall, in order. */
  const shelf = $('#gwall-inner');
  if (shelf && wall && Array.isArray(D.graphics) && D.graphics.length) {
    const pieces = D.graphics;
    const kinds = ['All', ...Array.from(new Set(pieces.map((p) => p.group).filter(Boolean)))];
    const filters = document.createElement('div');
    filters.className = 'gwall__filters';
    filters.id = 'gwall-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Filter the graphic design pieces by kind');
    filters.innerHTML = kinds
      .map(
        (kind, i) =>
          `<button class="gtag${i === 0 ? ' is-on' : ''}" type="button" aria-pressed="${i === 0}" data-kind="${esc(kind)}">${esc(kind)}</button>`
      )
      .join('');
    shelf.insertBefore(filters, wall);

    const tiles = Array.from(wall.querySelectorAll('.gwork'));
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('.gtag');
      if (!button) return;
      const kind = button.dataset.kind;
      filters.querySelectorAll('.gtag').forEach((tag) => {
        const on = tag === button;
        tag.classList.toggle('is-on', on);
        tag.setAttribute('aria-pressed', String(on));
      });
      tiles.forEach((tile, i) => {
        tile.hidden = !(kind === 'All' || pieces[i].group === kind);
      });
    });
  }

  /* ---------- beyond the code ---------- */
  const interests = $('#interest-grid');
  if (interests && Array.isArray(D.interests)) {
    interests.innerHTML = D.interests
      .map(
        (item, i) => `
        <article class="interest reveal">
          ${
            item.image
              ? `<div class="interest__media"><img src="${esc(item.image)}" alt="${esc(item.imageAlt || item.title)}" width="1280" height="720" loading="lazy" decoding="async" /></div>`
              : ''
          }
          <div class="interest__body">
            <span class="interest__n mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="interest__title">${esc(item.title)}</h3>
            <p class="interest__note">${esc(item.note)}</p>
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- leetcode ---------- */
  const leetcode = $('#lc-card');
  if (leetcode && D.leetcode) {
    const n = D.leetcode;
    leetcode.innerHTML = `
      <div class="lc__id">
        <p class="lc__solved">${esc(String(n.solved))}<span class="mono"> of ${esc(n.total.toLocaleString('en-IN'))}</span></p>
        <p class="lc__label mono">Problems solved</p>
      </div>
      <ul class="lc__rows" aria-label="Problems by difficulty">
        ${n.breakdown
          .map(
            (d) => `
          <li class="lc__row lc__row--${esc(d.tone)}">
            <span class="lc__name mono">${esc(d.label)}</span>
            <b class="lc__count">${esc(String(d.solved))}</b>
            <span class="lc__meter" aria-hidden="true"><i style="--pct:${((d.solved / d.total) * 100).toFixed(1)}%"></i></span>
            <span class="lc__of mono">of ${esc(String(d.total))}</span>
          </li>`
          )
          .join('')}
      </ul>
      <div class="lc__meta">
        <p class="mono"><span>Rating</span><b>${esc(n.rating)}</b></p>
        <p class="mono"><span>Top</span><b>${esc(n.top)}</b></p>
        <p class="mono"><span>Streak</span><b>${esc(n.streak)}</b></p>
      </div>`;
  }

  /* ---------- profiles ---------- */
  const profileIcons = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>'
  };
  const profiles = $('#profiles-grid');
  if (profiles) {
    profiles.innerHTML = D.profiles
      .map(
        (p) => `
        <a class="card profile reveal" href="${esc(p.href)}" target="_blank" rel="noopener">
          <span class="profile__mark" aria-hidden="true">${profileIcons[p.platform.toLowerCase()] || ''}</span>
          <span>
            <span class="profile__platform">${esc(p.platform)}</span>
            <span class="profile__handle mono">${esc(p.handle)}</span>
            <span class="profile__note">${esc(p.note)}</span>
          </span>
          <span class="profile__action mono">${esc(p.action)} <span aria-hidden="true">↗</span></span>
        </a>`
      )
      .join('');
  }

  /* ---------- contact ---------- */
  const purpose = $('#purpose');
  if (purpose) {
    purpose.innerHTML =
      '<option value="" disabled selected>Select a purpose</option>' +
      D.contact.purposes.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
  }

  const mail = $('#contact-email');
  if (mail) {
    mail.href = `mailto:${D.identity.email}`;
    mail.textContent = D.identity.email;
  }

  const footerLinks = $('#footer-links');
  if (footerLinks) {
    footerLinks.innerHTML =
      D.profiles.map((p) => `<a href="${esc(p.href)}" target="_blank" rel="noopener">${esc(p.platform)}</a>`).join('') +
      `<a href="mailto:${esc(D.identity.email)}">Email</a>`;
  }

  setText('#year', String(new Date().getFullYear()));

  /* ---------- copy the address ---------- */
  const copyBtn = $('#copy-email');
  if (copyBtn) {
    const label = $('#copy-label');
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.dataset.copy || D.identity.email;
      let copied = false;
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch (err) {
        /* clipboard needs a secure context; fall back to a hidden field */
        const area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        document.body.appendChild(area);
        area.select();
        try {
          copied = document.execCommand('copy');
        } catch (err2) {
          copied = false;
        }
        area.remove();
      }
      if (!copied) {
        /* Clipboard blocked: select the address so one keystroke finishes it. */
        const address = $('#contact-email');
        if (address && window.getSelection) {
          const range = document.createRange();
          range.selectNodeContents(address);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }

      copyBtn.classList.add('is-copied');
      if (label) label.textContent = copied ? 'Copied' : 'Selected. Press Ctrl or Cmd and C';
      window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (label) label.textContent = 'Copy';
      }, 3200);
    });
  }

  /* ---------- contact form (mail app by default, Web3Forms with a key) ---------- */
  const form = $('#contact-form');
  if (form) {
    const status = $('#form-status');
    const fallback = $('#form-fallback');
    const keyField = $('#form-access-key');
    const key = (D.contact && D.contact.formKey) || '';

    if (keyField) keyField.value = key;
    /* With a key the form posts in the background; without one it hands
       the message to the visitor's mail app. */
    if (key) {
      form.action = 'https://api.web3forms.com/submit';
      const hint = $('#form-hint');
      if (hint) hint.hidden = true;
    }

    const say = (text, kind) => {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle('is-ok', kind === 'ok');
      status.classList.toggle('is-err', kind === 'err');
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const fields = Object.fromEntries(new FormData(form).entries());

      if (!key) {
        const subject = `Portfolio message from ${fields.name}`;
        const body =
          `Name: ${fields.name}\n` +
          `Email: ${fields.email}\n` +
          `Purpose: ${fields.purpose}\n\n` +
          `${fields.message}`;
        const link =
          `mailto:${D.identity.email}` +
          `?subject=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(body)}`;
        const opener = $('#form-open-mail');
        if (opener) opener.href = link;
        if (fallback) fallback.hidden = false;
        window.location.href = link;
        say('Your mail app should be opening with the message written. Send it there and it reaches me.', 'ok');
        return;
      }

      const button = form.querySelector('.form__submit');
      const resting = button ? button.innerHTML : '';
      if (button) {
        button.disabled = true;
        button.textContent = 'Sending…';
      }
      say('Sending…', '');

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) throw new Error(result.message || 'rejected');

        form.reset();
        if (keyField) keyField.value = key;
        say('Sent. I read every message and usually reply within a day or two.', 'ok');
      } catch (err) {
        say(`That didn't go through. Email ${D.identity.email} instead, that always arrives.`, 'err');
      } finally {
        if (button) {
          button.disabled = false;
          button.innerHTML = resting;
        }
      }
    });
  }

  /* ---------- mobile menu ----------
     One disclosure, no animation: the button toggles the panel, a chosen link
     closes it, Escape closes it and puts focus back on the button. */
  const nav = document.querySelector('.nav');
  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');
  if (nav && navToggle && navLinks) {
    const label = navToggle.querySelector('.nav__toggle-label');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    };

    navToggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));

    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
      setOpen(false);
      navToggle.focus();
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open') || nav.contains(event.target)) return;
      setOpen(false);
    });

    const wide = window.matchMedia('(min-width: 901px)');
    const closeOnWide = (event) => {
      if (event.matches) setOpen(false);
    };
    if (wide.addEventListener) wide.addEventListener('change', closeOnWide);
    else if (wide.addListener) wide.addListener(closeOnWide);
  }

  /* ---------- resume dialog ---------- */
  const dialog = $('#resume-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const frame = dialog.querySelector('iframe');

    document.querySelectorAll('[data-open-resume]').forEach((button) => {
      button.addEventListener('click', () => {
        if (frame && !frame.getAttribute('src')) frame.setAttribute('src', 'resume.html');
        dialog.showModal();
      });
    });

    dialog.querySelectorAll('[data-close-resume]').forEach((button) => {
      button.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  } else {
    document.querySelectorAll('[data-open-resume]').forEach((button) => {
      button.addEventListener('click', () => window.open('resume.html', '_blank', 'noopener'));
    });
  }
})();
