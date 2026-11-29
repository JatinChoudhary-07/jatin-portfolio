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
      .map((row) => `<div class="spec__row"><dt>${esc(row.k)}</dt><dd>${esc(row.v)}</dd></div>`)
      .join('');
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

  /* ---------- projects ---------- */
  const projects = $('#projects-grid');
  if (projects) {
    projects.innerHTML = D.projects
      .map(
        (p) => `
        <article class="card card--world reveal">
          <div class="card__world" data-world="${esc(p.world || '')}" aria-hidden="true"></div>
          <div class="card__top">
            <span class="card__cat">${esc(p.category)}</span>
            <span class="status-tag">${esc(p.status)}</span>
          </div>
          <h3 class="card__title">${esc(p.title)}</h3>
          <p class="card__desc">${esc(p.description)}</p>
          <ul class="chips">${p.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
          <div class="card__links">
            ${p.live ? `<a class="link" href="${esc(p.live)}" target="_blank" rel="noopener">Live app <span aria-hidden="true">↗</span></a>` : ''}
            ${p.source ? `<a class="link" href="${esc(p.source)}" target="_blank" rel="noopener">Source <span aria-hidden="true">↗</span></a>` : ''}
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- transmissions ---------- */
  /* A signal trace drawn twice end to end, then slid by half its width: the
     loop never seams. A seeded PRNG keeps each row's noise stable across
     reloads. */
  const tracePoints = (seed) => {
    let s = (seed + 1) * 9301;
    const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const values = [];
    for (let x = 0; x <= 98; x += 2) {
      const burst = rand() > 0.86 ? 1 : 0.28;
      values.push(11 + (rand() - 0.5) * 17 * burst);
    }
    const points = [];
    for (let copy = 0; copy < 2; copy += 1) {
      values.forEach((v, k) => points.push(`${copy * 100 + k * 2},${v.toFixed(1)}`));
    }
    points.push(`200,${values[0].toFixed(1)}`);
    return points.join(' ');
  };

  const transmissions = $('#transmission-list');
  if (transmissions) {
    transmissions.innerHTML = D.transmissions
      .map(
        (t, i) => `
        <article class="transmission reveal">
          <p class="transmission__id">${esc(t.id)}</p>
          <div>
            <h4 class="transmission__title">${esc(t.title)}</h4>
            <p class="transmission__finding">${esc(t.finding)}</p>
            <p class="transmission__meta">${esc(t.type)} · ${esc(t.meta)}</p>
            <div class="transmission__trace" aria-hidden="true">
              <svg viewBox="0 0 200 22" preserveAspectRatio="none"><polyline points="${tracePoints(i)}" /></svg>
            </div>
          </div>
          <div class="transmission__side">
            <a class="link" href="${esc(t.href)}" target="_blank" rel="noopener">Downlink <span aria-hidden="true">↗</span></a>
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
        (c) => `
        <article class="card cert reveal">
          <p class="cert__issuer">${esc(c.issuer)} · ${esc(c.meta)}</p>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.summary)}</p>
          <div class="cert__meta">
            ${
              c.href
                ? `<a class="link" href="${esc(c.href)}" target="_blank" rel="noopener">View credential <span aria-hidden="true">↗</span></a>`
                : `<span>${esc(c.note || 'Completed')}</span>`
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

  /* ---------- contact form ---------- */
  const form = $('#contact-form');
  if (form) {
    const status = $('#form-status');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const chosen = String(data.get('purpose') || '').trim();
      const message = String(data.get('message') || '').trim();

      const subject = `[${chosen}] ${name}`;
      const body = `${message}\n\n— ${name}\n${email}`;
      window.location.href = `mailto:${D.identity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = `Opening your mail client. If nothing happens, write to ${D.identity.email}.`;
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
