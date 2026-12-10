// LOPIX v2.0.0 motion layer (visitor pages only).
// Adapted from the native CSS scroll-driven technique of the Onda template by 8B (MIT,
// https://github.com/8bsite/design-studio-website-template, cc3d6b0): motion gate, measurement
// kit, enter triggers, word split and scene measurements. Item counts are read at runtime so admin
// edits (more or fewer records) never break a scene. Without support, JS or with reduced motion the
// CSS shows every section in its finished, static layout.

const root = document.documentElement;
const body = document.body;
const visitor = body.dataset.audience === 'visitor';
const live = visitor && root.hasAttribute('data-lx-live');
if (!visitor) root.removeAttribute('data-lx-live');

const measures = new Set();
let queued = false;
const run = fn => { try { fn(); } catch (error) { console.error('[lopix-motion] measure failed', error); } };
const realign = () => document.getAnimations().forEach(animation => {
  if (animation.timeline && animation.timeline !== document.timeline && animation.playState === 'running') { animation.pause(); animation.play(); }
});
const remeasure = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; measures.forEach(run); realign(); });
};
const set = (element, vars) => { for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, String(value)); };
const box = element => { let x = 0, y = 0; for (let node = element; node; node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; } return { x, y, w: element.offsetWidth, h: element.offsetHeight }; };
const measure = fn => { measures.add(fn); run(fn); };
const scene = (id, fn) => {
  const section = document.querySelector(`[data-lx-section="${id}"]`);
  if (!section) return;
  try { fn(section); } catch (error) {
    console.error(`[lopix-motion] scene ${id} failed; it stays static`, error);
    section.setAttribute('data-lx-static', '');
  }
};

// Number [data-lx-items] groups with --i / --n (dynamic counts, re-run on every measure).
const number = () => document.querySelectorAll('[data-lx-items]').forEach(group => {
  let items;
  try { items = [...group.querySelectorAll(group.getAttribute('data-lx-items'))]; } catch { return; }
  items.forEach((item, index) => { item.style.setProperty('--i', index); item.style.setProperty('--n', items.length); });
});
number();

// Split [data-lx-motion~="ink"] text into words for the scroll-linked "ink" reveal.
const splitWords = element => {
  if (element.dataset.lxSplit === 'done' || !element.textContent.trim()) return;
  const text = element.textContent;
  const words = text.trim().split(/\s+/);
  const fragment = document.createDocumentFragment();
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--i', index);
    span.textContent = word;
    fragment.append(span, ' ');
  });
  const reader = document.createElement('span');
  reader.className = 'visually-hidden';
  reader.textContent = text;
  element.replaceChildren(reader, fragment);
  element.style.setProperty('--n', words.length);
  element.dataset.lxSplit = 'done';
};

// Project gallery enlargement (all visitor pages, with or without motion).
function galleryLightbox() {
  const links = document.querySelectorAll('.platform-project-gallery a[href]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'lx-lightbox';
  dialog.setAttribute('aria-label', 'Görsel büyütme');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'lx-icon-btn lx-lightbox__close';
  close.setAttribute('aria-label', 'Büyütmeyi kapat');
  close.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>';
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.alt = '';
  const caption = document.createElement('figcaption');
  figure.append(image, caption);
  dialog.append(close, figure);
  body.append(dialog);
  let opener = null;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); opener?.focus(); });
  document.addEventListener('click', event => {
    const link = event.target.closest?.('.platform-project-gallery a[href]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const source = link.querySelector('img');
    if (!source) return;
    event.preventDefault();
    opener = link;
    image.src = link.href;
    image.alt = source.alt;
    caption.textContent = source.alt;
    dialog.showModal();
    close.focus();
  });
  document.querySelectorAll('.platform-project-gallery a[href]').forEach(link => {
    const label = link.getAttribute('aria-label');
    if (label) link.setAttribute('aria-label', label.replace(' Tam boyutta aç (yeni sekme)', ' Büyüt'));
    link.removeAttribute('target');
  });
}

// Mobile/tablet menu overlay: lock page scroll and close with Escape.
function navigationOverlay() {
  const panel = document.getElementById('platform-navigation');
  const toggle = document.querySelector('.lx-nav__toggle');
  if (!panel || !toggle) return;
  panel.addEventListener('show.bs.collapse', () => root.classList.add('lx-menu-open'));
  panel.addEventListener('hide.bs.collapse', () => root.classList.remove('lx-menu-open'));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !panel.classList.contains('show')) return;
    if (panel.querySelector('.dropdown-menu.show')) return;
    window.bootstrap?.Collapse.getOrCreateInstance(panel).hide();
    toggle.focus();
  });
  const header = document.querySelector('[data-lx-nav]');
  const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (visitor) {
  galleryLightbox();
  navigationOverlay();
}

if (live) {
  // Enter triggers ("rise", "arrive", "iris"): play once when the element reaches ~88% of the viewport.
  const enter = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    enter.unobserve(entry.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  const watchEnter = () => document.querySelectorAll('[data-lx-motion~="rise"], [data-lx-motion~="arrive"], [data-lx-motion~="iris"]')
    .forEach(element => { if (!element.classList.contains('is-in')) enter.observe(element); });
  watchEnter();
  document.querySelectorAll('[data-lx-motion~="ink"]').forEach(splitWords);

  // Pause infinite decorative loops while off screen.
  const offscreen = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)));
  document.querySelectorAll('.lx-hero, #lx-footer').forEach(element => offscreen.observe(element));

  // Smooth mouse-wheel scrolling (fine pointers only; never inside modals, dialogs, menus or scrollable panes).
  if (matchMedia('(pointer: fine)').matches) {
    let target = scrollY, current = scrollY, last = 0, running = false;
    const blocked = () => body.classList.contains('modal-open') || root.classList.contains('lx-menu-open') || document.querySelector('dialog[open]');
    const inner = (node, dy) => {
      for (; node && node !== body && node !== root; node = node.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(node).overflowY) || node.scrollHeight <= node.clientHeight) continue;
        if (dy > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 0) return true;
      }
      return false;
    };
    const step = now => {
      current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
      last = now;
      if (Math.abs(target - current) < 0.5) current = target;
      scrollTo({ top: current, behavior: 'instant' });
      if (current !== target) requestAnimationFrame(step); else running = false;
    };
    addEventListener('wheel', event => {
      if (blocked() || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || inner(event.target, event.deltaY)) return;
      if (event.target.closest?.('iframe, select, .dropdown-menu')) return;
      event.preventDefault();
      if (!running) target = current = scrollY;
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
      target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target + event.deltaY * unit * 0.95));
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); }
    }, { passive: false });
    // Keyboard, anchors and scrollbar use native scrolling; resync so the next wheel starts from there.
    addEventListener('scroll', () => { if (!running) target = current = scrollY; }, { passive: true });
  }

  // Hero: the round brand aperture travels into the next section heading's dot.
  scene('hero', hero => {
    const aperture = hero.querySelector('.lx-hero__aperture');
    measure(() => {
      const next = hero.nextElementSibling;
      const target = next?.querySelector('[data-lx-handoff]');
      if (!target || !aperture) { set(hero, { '--hero-dx': '0px', '--hero-dy': '0px', '--hero-s': '1' }); return; }
      const from = box(aperture), to = box(target);
      set(hero, {
        '--hero-dx': `${(to.x + to.w / 2 - from.x - from.w / 2).toFixed(2)}px`,
        '--hero-dy': `${(to.y + to.h / 2 - from.y - from.h / 2).toFixed(2)}px`,
        '--hero-s': (to.w / from.w).toFixed(4)
      });
    });
  });

  // Featured work: horizontal run length and the curved exit of each card.
  scene('work', work => {
    const stage = work.querySelector('.lx-work__stage');
    const frame = work.querySelector('.lx-work__window');
    const track = work.querySelector('.lx-work__track');
    measure(() => {
      const padding = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
      const run = Math.max(0, track.scrollWidth - (work.clientWidth - 2 * padding));
      set(work, { '--run': `${Math.round(run)}px`, '--work-run': `${run.toFixed(2)}px` });
      const radius = innerWidth < 700 ? innerWidth * 2.1 : innerWidth * 0.95;
      const origin = box(frame).x;
      track.querySelectorAll('.lx-case').forEach(card => {
        const offset = origin + card.offsetLeft + card.offsetWidth / 2 - run - innerWidth / 2;
        const angle = offset / radius;
        set(card, {
          '--work-x': `${(radius * Math.sin(angle) - offset).toFixed(2)}px`,
          '--work-y': `${(radius * (1 - Math.cos(angle))).toFixed(2)}px`,
          '--work-r': `${(angle * 180 / Math.PI).toFixed(3)}deg`
        });
      });
    });
  });

  // Ecosystem wheel: cards ride a large rim; geometry and scroll length follow the live project count.
  scene('wheel', wheel => {
    const stage = wheel.querySelector('.lx-wheel__stage');
    const head = wheel.querySelector('.lx-wheel__head');
    const ring = wheel.querySelector('.lx-wheel__ring');
    measure(() => {
      const count = ring.querySelectorAll('.lx-spoke').length;
      if (!count) return;
      const width = innerWidth, height = stage.offsetHeight;
      const headBottom = head.offsetTop + head.offsetHeight;
      const room = height - headBottom - innerHeight * 0.04;
      const card = Math.max(170, Math.min(width * (width < 700 ? 0.62 : 0.22), (room - 32) / 1.3));
      const arcTop = headBottom + Math.max(28, (room - card * 1.3) * 0.4);
      const radius = Math.max(width * 0.95, card * 3.3);
      const step = 2 * Math.asin(Math.min(1, (card + Math.max(18, width * 0.02)) / (2 * radius))) * 180 / Math.PI;
      set(wheel, {
        '--card': `${card.toFixed(1)}px`, '--radius': `${radius.toFixed(1)}px`, '--step': `${step.toFixed(3)}deg`,
        '--arc-top': `${arcTop.toFixed(1)}px`,
        '--spin': `${Math.round(Math.min(count * innerHeight * 0.22, innerHeight * 3.2))}px`,
        '--wheel-from': `${(step * 0.55).toFixed(3)}deg`,
        '--wheel-to': `${(-(count - 0.45) * step).toFixed(3)}deg`,
        '--wheel-swing-r': `${Math.max(4, Math.asin(Math.min(1, width * 0.3 / radius)) * 180 / Math.PI - step * 0.55).toFixed(3)}deg`,
        '--wheel-swing-y': `${(-(arcTop - 40)).toFixed(2)}px`
      });
    });
  });

  // Service stack: each card shrinks and darkens under the next one. Timeline names are generated
  // for however many services exist (the reference hardcodes five).
  const stack = document.querySelector('.lx-stack');
  if (stack) {
    const cards = [...stack.querySelectorAll(':scope > .lx-service')];
    const names = cards.slice(1).map((_, index) => `--lx-stack-${index}`);
    stack.parentElement.style.setProperty('timeline-scope', names.join(', ') || 'none');
    cards.forEach((card, index) => {
      if (index > 0) card.style.setProperty('view-timeline', `${names[index - 1]} block`);
      if (index < cards.length - 1) {
        card.style.setProperty('--stack-timeline', names[index]);
        card.classList.add('is-stacked');
      }
    });
  }

  // Journal: each announcement row drives the reveal of its frame panel.
  const journal = document.querySelector('.lx-journal');
  if (journal) {
    const rows = [...journal.querySelectorAll('.platform-announcement-list > li')];
    const shots = [...journal.querySelectorAll('.lx-journal__shot')];
    const names = rows.map((_, index) => `--lx-journal-${index}`);
    journal.style.setProperty('timeline-scope', names.join(', ') || 'none');
    rows.forEach((row, index) => { row.style.setProperty('view-timeline', `${names[index]} block`); row.style.setProperty('--row-timeline', names[index]); });
    shots.forEach((shot, index) => { if (index > 0 && names[index]) shot.style.setProperty('--shot-timeline', names[index]); });
  }

  // Process ring: station dots positioned from the live step count.
  const stations = document.querySelector('[data-lx-stations]');
  if (stations) {
    const steps = document.querySelectorAll('.lx-method__steps > .lx-step');
    stations.replaceChildren(...[...steps].map((_, index) => {
      const dot = document.createElement('span');
      const angle = (index / steps.length) * Math.PI * 2;
      dot.className = 'lx-method__station';
      set(dot, { '--x': Math.sin(angle).toFixed(4), '--y': (-Math.cos(angle)).toFixed(4), '--i': index, '--n': steps.length });
      return dot;
    }));
  }

  // Footer: the brand mark grows from the size of a full stop.
  const footer = document.getElementById('lx-footer');
  if (footer) {
    const aperture = footer.querySelector('.lx-footer__aperture');
    const period = footer.querySelector('.lx-footer__period');
    measure(() => set(footer, { '--footer-dot': (period.offsetWidth / Math.max(1, aperture.offsetWidth)).toFixed(4) }));
  }

  measures.add(number);
  new ResizeObserver(remeasure).observe(body);
  document.fonts?.ready.then(remeasure);
  addEventListener('load', remeasure);
  requestAnimationFrame(realign);
  root.setAttribute('data-lx-ready', '');
}
