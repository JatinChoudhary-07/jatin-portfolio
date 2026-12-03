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
              <span class="tl-dates mono">${esc(job.start)} — ${esc(job.end)}</span>
            </div>
            <h3 class="tl-role">${esc(job.role)}</h3>
            <p class="tl-company mono">${esc(job.company)}${job.location ? ' · ' + esc(job.location) : ''}</p>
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
            <p class="edu__degree mono">${esc(e.degree)}</p>
          </div>
          <p class="edu__when mono">${esc(e.when)}<span>${esc(e.gpa)}</span></p>
          <p class="edu__note">${esc(e.note)}</p>
          <ul class="chips">${e.focus.map((f) => `<li class="chip">${esc(f)}</li>`).join('')}</ul>
        </article>`
      )
      .join('');
  }

  /* ---------- hackathons ---------- */
  const hacks = $('#hack-list');
  if (hacks && Array.isArray(D.hackathons)) {
    hacks.innerHTML = D.hackathons
      .map((h, i) => {
        const certIndex = h.cert ? certIndexBySrc.get(h.cert) : undefined;
        return `
        <li class="hack reveal">
          <span class="hack__num mono">${String(i + 1).padStart(2, '0')}</span>
          <span class="hack__name">${esc(h.name)}</span>
          <span class="hack__end">
            ${h.note ? `<span class="hack__note mono">${esc(h.note)}</span>` : ''}
            ${
              h.cert
                ? `<a class="hack__cert mono" href="${esc(h.cert)}" target="_blank" rel="noopener"${
                    Number.isInteger(certIndex) ? ` data-cert-open="${certIndex}"` : ''
                  }>Certificate <span aria-hidden="true">↗</span></a>`
                : ''
            }
          </span>
        </li>`;
      })
      .join('');
  }

  /* ---------- lightbox: beyond code cards and certificates share it ---------- */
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

  /* ---------- beyond code (one wall of photos, the pills filter it) ---------- */
  const beyondTabs = $('#beyond-tabs');
  const beyondGrid = $('#beyond-grid');
  const beyondBlurb = $('#beyond-blurb');
  const beyondData = D.beyond && Array.isArray(D.beyond.tabs) ? D.beyond.tabs : [];

  const shotOf = (item) => ({
    src: item.src,
    alt: item.alt || item.caption || '',
    caption: item.caption || ''
  });

  /* one flat list in render order, so the lightbox arrows walk the whole wall */
  const beyondShots = [];
  beyondData.forEach((tab) => {
    (tab.items || []).forEach((item) => beyondShots.push(shotOf(item)));
  });

  if (beyondTabs && beyondGrid && beyondData.length) {
    const pad = (n) => String(n).padStart(2, '0');
    const groups = [{ label: 'All', count: beyondShots.length }].concat(
      beyondData.map((tab) => ({ label: tab.label, count: (tab.items || []).length }))
    );

    beyondTabs.innerHTML = groups
      .map(
        (g, i) =>
          `<button class="tab" type="button" data-photo-filter="${esc(g.label)}" aria-pressed="${i === 0}">${esc(
            g.label
          )} <span class="tab__n">${pad(g.count)}</span></button>`
      )
      .join('');

    let at = 0;
    const tiles = [];
    beyondData.forEach((tab) => {
      (tab.items || []).forEach((item) => {
        const index = at++;
        tiles.push(`<button class="shot" type="button" data-beyond="${index}" data-group="${esc(
          tab.label
        )}" aria-label="Open image: ${esc(item.caption || item.alt || '')}">
            <img src="${esc(item.src)}" alt="${esc(item.alt || item.caption || '')}" width="1200" height="900" loading="lazy" decoding="async" />
            <span class="shot__n mono" aria-hidden="true">${pad(index + 1)}</span>
            <span class="shot__cap">${esc(item.caption || '')}</span>
          </button>`);
      });
    });
    beyondGrid.innerHTML = tiles.join('');

    beyondTabs.addEventListener('click', (event) => {
      const button = event.target.closest('.tab');
      if (!button) return;
      const filter = button.dataset.photoFilter;
      const group = beyondData.find((tab) => tab.label === filter);
      if (beyondBlurb) beyondBlurb.textContent = group ? group.blurb : D.beyond.blurb || '';
      beyondTabs.querySelectorAll('.tab').forEach((tab) => tab.setAttribute('aria-pressed', String(tab === button)));
      beyondGrid.querySelectorAll('.shot').forEach((shot) => {
        shot.hidden = filter !== 'All' && shot.dataset.group !== filter;
      });
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-beyond]');
      if (!trigger) return;
      openLightbox(beyondShots, Number(trigger.dataset.beyond));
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
          <div class="card__links">
            ${p.case ? `<a class="link" href="${esc(p.case)}">Case study <span aria-hidden="true">→</span></a>` : ''}
            ${p.live ? `<a class="link" href="${esc(p.live)}" target="_blank" rel="noopener">Live app <span aria-hidden="true">↗</span></a>` : ''}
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

  /* ---------- certifications ---------- */
  const certs = $('#certs-grid');
  if (certs) {
    certs.innerHTML = D.certifications
      .map(
        (c, index) => `
        <article class="card cert${c.feature ? ' cert--feature' : ''} reveal">
          <button class="cert__thumb" type="button" data-cert-open="${index}" aria-label="Open the certificate: ${esc(c.title)}">
            <img src="${esc(c.image)}" alt="${esc(c.imageAlt || c.title)}" width="1200" height="900" loading="lazy" decoding="async" />
            <span class="cert__hint mono" aria-hidden="true">Open scan</span>
            <span class="cert__over">
              <span class="cert__over-name">${esc(c.event || c.title)}</span>
              <span class="cert__over-date mono">${esc(c.meta)}</span>
            </span>
          </button>
          <div class="cert__body">
            <p class="cert__kind mono">${esc(c.kind || 'Credential')}</p>
            <h3>${esc(c.title)}</h3>
            <p class="cert__issuer">${esc(c.issuer)}</p>
            <p class="cert__summary">${esc(c.summary)}</p>
            ${
              c.verify
                ? `<a class="cert__verify mono" href="${esc(c.verify.href)}" target="_blank" rel="noopener">${esc(
                    c.verify.label
                  )} <span aria-hidden="true">↗</span></a>`
                : ''
            }
            <p class="cert__meta"><span>${esc(c.meta)}</span><span>${esc(c.note || '')}</span></p>
          </div>
        </article>`
      )
      .join('');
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
              ? `<div class="dcase__shot"><img src="${esc(d.image)}" alt="${esc(d.imageAlt || d.title)}" loading="lazy" decoding="async" /></div>`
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

  /* ---------- profiles ---------- */
  const profiles = $('#profiles-grid');
  if (profiles) {
    profiles.innerHTML = D.profiles
      .map(
        (p) => `
        <a class="card profile reveal" href="${esc(p.href)}" target="_blank" rel="noopener">
          <span class="profile__mark mono" aria-hidden="true">${esc(p.platform.slice(0, 2).toUpperCase())}</span>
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
      if (label) label.textContent = copied ? 'Copied' : 'Selected — press Ctrl/Cmd + C';
      window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (label) label.textContent = 'Copy';
      }, 3200);
    });
  }

  /* ---------- contact form (Web3Forms — no mail client needed) ---------- */
  const form = $('#contact-form');
  if (form) {
    const status = $('#form-status');
    const fallback = $('#form-fallback');
    const keyField = $('#form-access-key');
    const key = (D.contact && D.contact.formKey) || '';

    if (keyField) keyField.value = key;
    if (!key && fallback) fallback.hidden = false;

    const say = (text, kind) => {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle('is-ok', kind === 'ok');
      status.classList.toggle('is-err', kind === 'err');
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      if (!key) {
        if (fallback) fallback.hidden = false;
        say(`The form isn't connected yet — copy the address above and write to ${D.identity.email}.`, 'err');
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
        say(`That didn't go through. Email ${D.identity.email} instead — that always arrives.`, 'err');
      } finally {
        if (button) {
          button.disabled = false;
          button.innerHTML = resting;
        }
      }
    });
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
