/* Motion layer: launch sequence, inertial scroll, reticle cursor, reveals,
   card tilt and the skill sphere. Everything runs off one scroll value and
   one requestAnimationFrame loop. */
(function () {
  'use strict';

  const D = window.DATA || {};
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* Set in index.html: the still version for low end devices, ?lite=1 or
     reduced motion. Nothing below loops, downloads or follows the pointer. */
  const lite = !!window.SITE_LITE;
  if (lite) document.body.classList.add('no-webgl');

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const range = (v, from, to) => clamp01((v - from) / (to - from));

  const state = {
    scrollY: 0,
    progress: 0,
    launchT: -1,
    clutter: 1,
    mouseX: 0,
    mouseY: 0
  };

  /* ---------- inertial scrolling ----------
     The real scroll position still moves, so sticky, anchors and the
     scrollbar keep working; the wheel just gets eased into place. */
  const smooth = {
    enabled: finePointer && !reduceMotion && !lite,
    target: 0,
    current: 0,
    ease: 0.11,
    running: false
  };

  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  let lastFrame = 0;

  const smoothTick = (now) => {
    const max = maxScroll();
    if (smooth.target > max) smooth.target = max;

    // Frame-rate independent easing: the same 0.11 per 60Hz frame, whatever
    // the scene is doing to the frame budget. Per-frame easing turned into a
    // crawl (and felt like broken scrolling) on a slow GPU.
    const dt = lastFrame ? Math.min(64, now - lastFrame) : 16.7;
    lastFrame = now;
    const k = 1 - Math.pow(1 - smooth.ease, dt / 16.67);

    const diff = smooth.target - smooth.current;
    if (Math.abs(diff) < 0.4) {
      smooth.current = smooth.target;
      smooth.running = false;
      window.scrollTo(0, smooth.current);
      return;
    }

    smooth.current += diff * k;
    window.scrollTo(0, smooth.current);
    requestAnimationFrame(smoothTick);
  };

  const startSmooth = () => {
    if (smooth.running) return;
    // always accelerate from where the page actually is
    smooth.current = window.scrollY;
    if (Math.abs(smooth.target - smooth.current) < 1) return;
    smooth.running = true;
    lastFrame = 0;
    requestAnimationFrame(smoothTick);
  };

  if (smooth.enabled) {
    smooth.target = smooth.current = window.scrollY;

    window.addEventListener(
      'wheel',
      (event) => {
        if (event.ctrlKey) return;
        event.preventDefault();
        // While the loop is idle the browser is the source of truth: a stale
        // target would otherwise make one wheel notch fling the page.
        if (!smooth.running) smooth.target = smooth.current = window.scrollY;
        const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? window.innerHeight : 1;
        smooth.target = Math.min(maxScroll(), Math.max(0, smooth.target + event.deltaY * unit));
        startSmooth();
      },
      { passive: false }
    );

    // Scrollbar, keyboard, find-in-page: only adopted when the loop is idle.
    window.addEventListener(
      'scroll',
      () => {
        if (!smooth.running) smooth.target = smooth.current = window.scrollY;
      },
      { passive: true }
    );
  }

  const scrollToY = (y) => {
    const dest = Math.min(maxScroll(), Math.max(0, y));
    if (smooth.enabled) {
      smooth.target = dest;
      startSmooth();
    } else {
      window.scrollTo({ top: dest, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      scrollToY(target.getBoundingClientRect().top + window.scrollY - 10);
    });
  });

  /* ---------- cursor: brackets that lock onto whatever you point at ---------- */
  if (finePointer && !reduceMotion && !lite) {
    const dot = document.getElementById('cursor-dot');
    const reticle = document.getElementById('reticle');

    if (dot && reticle) {
      const R = { x: 0, y: 0, w: 26, h: 26 };
      const T = { x: 0, y: 0, w: 26, h: 26 };
      let locked = null;

      window.addEventListener(
        'pointermove',
        (event) => {
          dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
          document.body.classList.add('cursor-on');
          if (!locked) {
            T.x = event.clientX;
            T.y = event.clientY;
            T.w = 26;
            T.h = 26;
          }
        },
        { passive: true }
      );

      document.addEventListener('pointerover', (event) => {
        const hit = event.target.closest('a, button');
        if (!hit) return;
        locked = hit;
        reticle.classList.add('locked');
      });

      document.addEventListener('pointerout', (event) => {
        if (locked && !event.relatedTarget?.closest?.('a, button')) {
          locked = null;
          reticle.classList.remove('locked');
        }
      });

      document.addEventListener('pointerleave', () => document.body.classList.remove('cursor-on'));

      (function reticleTick() {
        if (locked) {
          const box = locked.getBoundingClientRect();
          T.x = box.left + box.width / 2;
          T.y = box.top + box.height / 2;
          T.w = box.width + 16;
          T.h = box.height + 16;
        }
        R.x = lerp(R.x, T.x, 0.34);
        R.y = lerp(R.y, T.y, 0.34);
        R.w = lerp(R.w, T.w, 0.28);
        R.h = lerp(R.h, T.h, 0.28);
        reticle.style.width = `${R.w}px`;
        reticle.style.height = `${R.h}px`;
        reticle.style.transform = `translate(${R.x - R.w / 2}px, ${R.y - R.h / 2}px)`;
        requestAnimationFrame(reticleTick);
      })();
    }
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      state.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      state.mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  /* ---------- launch preloader ----------
     The counter tracks real load progress, then the scene flies. */
  const preloader = document.getElementById('preloader');
  const heroName = document.getElementById('hero-name');

  const finishBoot = () => {
    document.body.classList.remove('is-loading');
    // Also retire the overlay: if the tab loaded in the background, rAF is
    // paused and the launch would otherwise leave a full-screen panel on top
    // of a page that is already scrollable.
    if (preloader) preloader.classList.add('done');
    if (heroName) heroName.classList.add('is-lit');
    const heroInner = document.querySelector('.hero__inner');
    if (heroInner) heroInner.classList.add('is-lit');
  };

  if (!preloader || reduceMotion || lite) {
    if (preloader) preloader.remove();
    finishBoot();
  } else {
    const fill = document.getElementById('pre-bar');
    const countEl = document.getElementById('pre-count');
    const statusEl = document.getElementById('pre-status');

    let loaded = 0;
    let shown = 0;
    let launching = false;

    const bump = () => {
      loaded = Math.min(100, loaded + 100 / 3);
    };

    (document.fonts ? document.fonts.ready : Promise.resolve()).then(bump);
    window.addEventListener('sky-ready', bump, { once: true });
    window.addEventListener('load', bump, { once: true });
    setTimeout(bump, 900);
    setTimeout(() => {
      loaded = 100;
    }, 2800);

    const LAUNCH_MS = 2400;

    const beginLaunch = () => {
      if (launching) return;
      launching = true;
      if (countEl) countEl.textContent = '100';
      if (statusEl) statusEl.textContent = 'Ignition';
      const t0 = performance.now();

      const fly = (now) => {
        const t = Math.min(1, (now - t0) / LAUNCH_MS);
        state.launchT = t;
        if (window.SKY) window.SKY.launch(t);
        if (t > 0.1 && statusEl && statusEl.textContent !== 'Liftoff') {
          statusEl.textContent = 'Liftoff';
        }
        if (t > 0.42) {
          preloader.classList.add('done');
          finishBoot();
        }
        if (t < 1) {
          requestAnimationFrame(fly);
        } else {
          preloader.style.display = 'none';
        }
      };

      requestAnimationFrame(fly);
    };

    // Last-resort unlock: never leave the page with overflow:hidden.
    window.setTimeout(finishBoot, 4200);

    (function preTick() {
      if (launching) return;
      shown = lerp(shown, loaded, 0.08);
      if (loaded >= 100 && shown > 99) shown = 100;
      if (fill) fill.style.transform = `scaleX(${(shown / 100).toFixed(3)})`;
      if (countEl) countEl.textContent = String(Math.min(99, Math.round(shown))).padStart(2, '0');
      if (shown >= 99.5) setTimeout(beginLaunch, 180);
      else requestAnimationFrame(preTick);
    })();
  }

  /* If the scene never boots (offline CDN or no WebGL), show the CSS art. */
  window.setTimeout(() => {
    if (!window.SKY) document.body.classList.add('no-webgl');
  }, 3200);

  /* ---------- section titles: a line sliding out of its own mask ---------- */
  const headings = Array.from(document.querySelectorAll('.sec-head h2'));
  headings.forEach((heading) => {
    if (heading.dataset.split) return;
    heading.dataset.split = '1';
    heading.classList.add('split-line');
    const inner = document.createElement('span');
    inner.textContent = heading.textContent.trim();
    heading.textContent = '';
    heading.appendChild(inner);
  });

  /* ---------- reveals ----------
     A sweep rather than an observer: a fast scroll can move an element past
     the viewport between two IntersectionObserver checks, and it would then
     stay invisible for good. */
  let pending = Array.from(document.querySelectorAll('.reveal')).concat(headings);

  const sweepReveals = () => {
    if (!pending.length) return;
    const line = window.innerHeight * 0.88;
    const entered = [];
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top > line) return true;
      entered.push(el);
      return false;
    });
    // A group that arrives together still arrives in order. The delay is
    // cleared afterwards so it never slows a later hover transition.
    entered.forEach((el, i) => {
      const delay = el.dataset.delay ? 0 : Math.min(i, 5) * 70;
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
        window.setTimeout(() => { el.style.transitionDelay = ''; }, delay + 1300);
      }
      el.classList.add('is-in');
    });
  };

  /* ---------- card tilt + spotlight ---------- */
  if (finePointer && !reduceMotion && !lite) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (event) => {
          const box = card.getBoundingClientRect();
          const px = (event.clientX - box.left) / box.width - 0.5;
          const py = (event.clientY - box.top) / box.height - 0.5;
          card.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
          card.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
          card.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
        },
        { passive: true }
      );

      const reset = () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      };
      card.addEventListener('pointerleave', reset);
      card.addEventListener('blur', reset);
    });
  }

  /* ---------- nav scroll spy ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav__links a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-46% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- skill sphere ----------
     Fibonacci-distributed points, projected with a short focal length so
     the near tags grow and the far ones shrink: depth you can read. */
  const sphere = document.getElementById('skill-sphere');
  let renderCloud = () => {};

  if (sphere && Array.isArray(D.skills) && D.skills.length) {
    const items = [];
    D.skills.forEach((group) => {
      group.items.forEach((name) => items.push({ name, group: group.category }));
    });

    const goldenAngle = Math.PI * (1 + Math.sqrt(5));
    const count = items.length;

    const tags = items.map((item, i) => {
      const el = document.createElement('span');
      el.className = 'tag';
      el.dataset.group = item.group;
      el.textContent = item.name;
      sphere.appendChild(el);

      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = goldenAngle * (i + 0.5);
      return {
        el,
        group: item.group,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi)
      };
    });

    const cloud = {
      rx: 180,
      ry: 180,
      maxHalf: 70,
      angleX: -0.22,
      angleY: 0,
      velX: 0.0012,
      velY: 0.003,
      dragging: false,
      flat: false
    };

    const size = () => {
      cloud.flat = sphere.clientWidth < 560;
      sphere.classList.toggle('is-flat', cloud.flat);
      if (cloud.flat) return;

      tags.forEach((tag) => {
        tag.w = tag.el.offsetWidth;
        tag.h = tag.el.offsetHeight;
      });
      cloud.maxHalf = Math.max.apply(null, tags.map((tag) => tag.w)) / 2 || 70;
      const width = sphere.clientWidth;
      const height = sphere.clientHeight;
      const K = 1.2;
      const OVAL = 1.16;
      const roomX = (width / 2 - cloud.maxHalf - 8) / (K * OVAL);
      const roomY = (height / 2 - 14) / K;
      const radius = Math.max(96, Math.min(width * 0.42, roomX, roomY));
      cloud.rx = radius * OVAL;
      cloud.ry = radius;
    };

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          // The still version has no loop, so a sphere scrolling into view
          // has to place its tags here or they all stack in one corner.
          if (visible && lite) renderCloud();
        },
        { rootMargin: '10% 0px' }
      ).observe(sphere);
    }

    renderCloud = () => {
      if (cloud.flat || !visible) return;

      if (!cloud.dragging) {
        cloud.angleY += cloud.velY;
        cloud.angleX += cloud.velX;
        cloud.velY = lerp(cloud.velY, 0.003, 0.02);
        cloud.velX = lerp(cloud.velX, 0.0012, 0.02);
        cloud.angleX = Math.max(-0.9, Math.min(0.9, cloud.angleX));
      }

      const width = sphere.clientWidth;
      const height = sphere.clientHeight;
      const fov = cloud.rx * 2.5;
      const filter = sphere.dataset.filter || 'All';
      const cosY = Math.cos(cloud.angleY);
      const sinY = Math.sin(cloud.angleY);
      const cosX = Math.cos(cloud.angleX);
      const sinX = Math.sin(cloud.angleX);

      const frames = [];
      for (let i = 0; i < tags.length; i += 1) {
        const tag = tags[i];
        const x1 = tag.x * cosY - tag.z * sinY;
        const z1 = tag.x * sinY + tag.z * cosY;
        const y2 = tag.y * cosX - z1 * sinX;
        const z2 = tag.y * sinX + z1 * cosX;
        const scale = fov / (fov + z2 * cloud.rx);
        const px = width / 2 + x1 * cloud.rx * scale;
        const py = height / 2 + y2 * cloud.ry * scale;

        tag.el.style.left = `${px.toFixed(1)}px`;
        tag.el.style.top = `${py.toFixed(1)}px`;
        tag.el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        tag.el.style.zIndex = String(Math.round(scale * 200));

        frames.push({ tag, px, py, w: (tag.w || 90) * scale, h: (tag.h || 20) * scale, scale });
      }

      // Readability pass: a near label wins the space it occupies, so the far
      // one behind it fades out instead of printing two names on top of
      // each other. Cheap (36² worst case) and only decides opacity.
      const placed = [];
      frames.sort((a, b) => b.scale - a.scale);
      frames.forEach((frame) => {
        const clash = placed.some(
          (other) =>
            Math.abs(frame.px - other.px) < (frame.w + other.w) * 0.46 &&
            Math.abs(frame.py - other.py) < (frame.h + other.h) * 0.4
        );
        frame.hidden = clash;
        if (!clash) placed.push(frame);
      });

      frames.forEach(({ tag, scale, hidden }) => {
        const match = filter === 'All' || filter === tag.group;
        const depth = clamp01((scale - 0.45) / 0.9);
        tag.el.classList.toggle('dim', !match);
        tag.el.classList.toggle('match', match && filter !== 'All');
        if (match) {
          const base = 0.62 + 0.38 * depth;
          tag.el.style.opacity = (hidden ? base * 0.1 : base).toFixed(3);
        }
      });
    };

    sphere.addEventListener('pointerdown', (event) => {
      if (cloud.flat) return;
      cloud.dragging = true;
      cloud.lastX = event.clientX;
      cloud.lastY = event.clientY;
      sphere.classList.add('is-dragging');
      if (sphere.setPointerCapture) sphere.setPointerCapture(event.pointerId);
    });

    sphere.addEventListener('pointermove', (event) => {
      if (!cloud.dragging) return;
      const dx = event.clientX - cloud.lastX;
      const dy = event.clientY - cloud.lastY;
      cloud.lastX = event.clientX;
      cloud.lastY = event.clientY;
      cloud.angleY += dx * 0.005;
      cloud.angleX -= dy * 0.005;
      cloud.velY = dx * 0.0016;
      cloud.velX = -dy * 0.0016;
    });

    const endDrag = (event) => {
      if (!cloud.dragging) return;
      cloud.dragging = false;
      sphere.classList.remove('is-dragging');
      if (sphere.releasePointerCapture && event && event.pointerId !== undefined) {
        try {
          sphere.releasePointerCapture(event.pointerId);
        } catch (error) {
          /* pointer already released */
        }
      }
    };

    sphere.addEventListener('pointerup', endDrag);
    sphere.addEventListener('pointercancel', endDrag);
    sphere.addEventListener('pointerleave', endDrag);

    window.addEventListener('resize', () => {
      window.clearTimeout(size.timer);
      size.timer = window.setTimeout(() => {
        size();
        renderCloud();
      }, 160);
    });

    size();
    requestAnimationFrame(() => {
      size();
      renderCloud();
    });
  }

  /* ---------- tagline typewriter ---------- */
  const tagline = document.getElementById('tagline');
  const lines = (D.identity && D.identity.taglines) || [];
  if (tagline && lines.length > 1) {
    if (reduceMotion || lite) {
      tagline.textContent = lines[0];
    } else {
      let lineIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = () => {
        const text = lines[lineIndex];
        charIndex += deleting ? -1 : 1;
        tagline.textContent = text.slice(0, charIndex);

        let delay = deleting ? 26 : 52;
        if (!deleting && charIndex === text.length) {
          delay = 1900;
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % lines.length;
          delay = 340;
        }
        window.setTimeout(tick, delay);
      };

      window.setTimeout(tick, 1500);
    }
  }

  /* ---------- the one loop ---------- */
  const hero = document.getElementById('home');
  const skillsSection = document.getElementById('skills');

  function tick() {
    state.scrollY = window.scrollY;
    const max = maxScroll();
    state.progress = max > 0 ? clamp01(state.scrollY / max) : 0;
    root.style.setProperty('--p', state.progress.toFixed(4));

    if (hero) {
      const box = hero.getBoundingClientRect();
      const out = clamp01(-box.top / Math.max(1, box.height - window.innerHeight));
      root.style.setProperty('--hero-out', out.toFixed(4));
    }

    if (skillsSection) {
      const top = skillsSection.getBoundingClientRect().top;
      state.clutter = range(top, window.innerHeight * 0.4, window.innerHeight * 1.5);
    }

    sweepReveals();
    renderCloud();
    // Reduced motion keeps the first rendered frame and leaves it still.
    if (window.SKY && !reduceMotion) window.SKY.update(state);

    requestAnimationFrame(tick);
  }

  if (lite) {
    /* The still version has no loop. Reveals land through an observer, the
       scroll read updates once per frame only while scrolling, and the sphere
       draws when it changes instead of sixty times a second. */
    const revealNow = (el) => el.classList.add('is-in');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealNow(entry.target);
            io.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px' }
      );
      pending.forEach((el) => io.observe(el));
      pending = [];
    } else {
      pending.forEach(revealNow);
      pending = [];
    }

    /* A filter click changes the sphere's data-filter and nothing else in the
       loop; without this the labels keep their old dimming. */
    if ('MutationObserver' in window) {
      new MutationObserver(() => renderCloud()).observe(sphere, {
        attributes: true,
        attributeFilter: ['data-filter']
      });
    }

    let queued = 0;
    const applyScroll = () => {
      queued = 0;
      state.scrollY = window.scrollY;
      const max = maxScroll();
      state.progress = max > 0 ? clamp01(state.scrollY / max) : 0;
      root.style.setProperty('--p', state.progress.toFixed(4));

      if (hero) {
        const box = hero.getBoundingClientRect();
        const out = clamp01(-box.top / Math.max(1, box.height - window.innerHeight));
        root.style.setProperty('--hero-out', out.toFixed(4));
      }

      renderCloud();
    };

    const requestScroll = () => {
      if (!queued) queued = requestAnimationFrame(applyScroll);
    };

    window.addEventListener('scroll', requestScroll, { passive: true });
    window.addEventListener('resize', requestScroll, { passive: true });
    applyScroll();
  } else {
    requestAnimationFrame(tick);
  }
})();
