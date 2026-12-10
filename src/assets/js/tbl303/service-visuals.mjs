// LOPIX v2.0.0 — animated technical illustrations for the three default service images.
// Pure inline SVG (SMIL motion + a few CSS loops), no dependencies. A visual replaces the stored image only
// while the service still uses its default illustration file, so admin-chosen images are always respected.
// Animations pause when off screen or inside an inactive slide, and stay on a static frame for reduced motion.

const NS = 'http://www.w3.org/2000/svg';
const f = (t, T) => Math.min(1, Math.max(0, t / T)).toFixed(4);
let uid = 0;

// <animate> from [time, value] frames (times in seconds inside one loop of T seconds).
function anim(attr, frames, T) {
  const points = [...frames].sort((a, b) => a[0] - b[0]);
  if (points[0][0] > 0) points.unshift([0, points[0][1]]);
  if (points.at(-1)[0] < T) points.push([T, points.at(-1)[1]]);
  return `<animate attributeName="${attr}" dur="${T}s" repeatCount="indefinite" values="${points.map(p => p[1]).join(';')}" keyTimes="${points.map(p => f(p[0], T)).join(';')}"/>`;
}
const pulses = (attr, times, T, low, high, rise = .12, fall = .75) => anim(attr, times.flatMap(t => [[t, low], [t + rise, high], [t + rise + fall, low]]), T);
const steps = (attr, events, T, start, reset) => anim(attr, [[0, start], ...events.flatMap(([t, from, to]) => [[t, from], [t + .25, to]]), [reset, events.at(-1)[2]], [Math.min(T, reset + .3), start]], T);

// A data packet travelling along a path during [t0, t1].
function packet(path, t0, t1, T, { r = 3.4, cls = 'v-dot', reverse = false, extra = '' } = {}) {
  const [a, b] = reverse ? [1, 0] : [0, 1];
  return `<circle r="${r}" class="${cls}" opacity="0"><animateMotion dur="${T}s" repeatCount="indefinite" calcMode="linear" keyPoints="${a};${a};${b};${b}" keyTimes="0;${f(t0, T)};${f(t1, T)};1"><mpath href="#${path}"/></animateMotion>${anim('opacity', [[t0, 0], [t0 + .08, 1], [t1 - .08, 1], [t1, 0]], T)}${extra}</circle>`;
}

// 1 — AI Agent ve LLM Sistemleri: a central agent orchestrating the C-LOPAI specialists over a shared context.
function agentScene(p) {
  const T = 6;
  const specialists = [['FIXER', 'web kontrolü'], ['MINDER', 'hatırlatma'], ['FORCER', 'çalışma oturumu'], ['SHAPER', 'alışkanlık'], ['HEALER', 'kişisel not']];
  const returns = [];
  let edges = '', nodes = '', flow = '';
  specialists.forEach(([name, role], i) => {
    const y = 64 + i * 68;
    const out = .7 + i * .8, back = out + .95;
    returns.push(back + .6);
    edges += `<path id="${p}e${i}" class="v-edge" d="M348 200 C 404 200 404 ${y} 460 ${y}"/>`;
    flow += packet(`${p}e${i}`, out, out + .7, T) + packet(`${p}e${i}`, back, back + .6, T, { reverse: true, cls: 'v-dot v-dot--soft', r: 2.8 });
    nodes += `<g transform="translate(460 ${y - 20})"><rect class="v-card v-card--live" stroke-opacity=".16" width="150" height="40" rx="12">${pulses('stroke-opacity', [out + .62], T, .16, 1)}</rect>`
      + `<circle cx="18" cy="20" r="4" class="v-led" fill-opacity=".25">${pulses('fill-opacity', [out + .62], T, .25, 1)}</circle>`
      + `<text x="32" y="17" class="v-t v-t--main">${name}</text><text x="32" y="31" class="v-t v-t--mute v-t--xs">${role}</text></g>`;
  });
  const cells = Array.from({ length: 12 }, (_, i) => {
    const filled = i < 2 ? .55 : returns[Math.floor((i - 2) / 2)];
    return `<rect x="${32 + i * 12}" y="330" width="9" height="16" rx="2.5" class="v-cell" fill-opacity=".1">${steps('fill-opacity', [[filled, .1, .95]], T, .1, 5.7)}</rect>`;
  }).join('');
  const loop = ['Plan', 'Araç', 'Gözlem'].map((label, i) => `<g transform="translate(${32 + i * 62} 96)"><rect class="v-chip v-chip--live" fill-opacity=".06" width="54" height="24" rx="12">${anim('fill-opacity', [[i * 2, .06], [i * 2 + .15, .9], [i * 2 + 1.85, .9], [i * 2 + 2, .06]], T)}</rect><text x="27" y="16" text-anchor="middle" class="v-t v-t--xs v-t--main">${label}</text></g>`).join('');
  return `<circle cx="300" cy="200" r="170" fill="url(#${p}glow)"/>
  <text x="32" y="78" class="v-t v-t--mute v-t--xs">Görev döngüsü</text>${loop}
  <path id="${p}in" class="v-edge" d="M172 200 H252"/>
  <g transform="translate(32 182)"><rect class="v-card" width="140" height="36" rx="18"/><text x="18" y="22" class="v-t v-t--main">Kullanıcı isteği</text><rect class="v-caret" x="122" y="11" width="2" height="14" rx="1"/></g>
  ${edges}
  <circle cx="300" cy="200" r="74" class="v-orbit"/>
  <circle cx="300" cy="200" r="48" class="v-ring" stroke-opacity="0">${anim('r', [[.6, 48], [1.4, 78]], T)}${anim('stroke-opacity', [[.6, 0], [.62, .7], [1.4, 0]], T)}</circle>
  <rect x="252" y="152" width="96" height="96" rx="28" class="v-core"/>
  <g class="v-spin"><circle cx="300" cy="190" r="17" class="v-loop"/><path d="M314 181 l4 -6 l2 7z" class="v-arrow"/></g>
  <text x="300" y="234" text-anchor="middle" class="v-t v-t--main v-t--b">Agent</text>
  ${packet(`${p}in`, .05, .6, T, { r: 4 })}
  ${flow}${nodes}
  <text x="32" y="320" class="v-t v-t--mute v-t--xs">Ortak bağlam</text>${cells}`;
}

// 2 — AI Destekli Yazılımlar: an LLM suggestion in a controlled editor ships to a mobile chat and a wearable/voice surface.
function softwareScene(p) {
  const T = 7;
  const widths = [[120, 0], [180, 1], [92, 0], [150, 1], [64, 0], [0, 0], [0, 0], [136, 0], [104, 1]];
  const code = widths.map(([w, kw], i) => `<text x="44" y="${118 + i * 20}" class="v-t v-t--num">${i + 1}</text>`
    + (w ? `<rect x="${kw ? 96 : 70}" y="${111 + i * 20}" width="${w}" height="7" rx="3.5" class="v-code"/>${kw ? `<rect x="70" y="${111 + i * 20}" width="20" height="7" rx="3.5" class="v-kw"/>` : ''}` : '')).join('');
  const typed = (y, width, t0, t1) => `<rect x="70" y="${y}" height="7" rx="3.5" class="v-ghost" fill-opacity=".45" width="0">${anim('width', [[t0, 0], [t1, width], [6.6, width], [6.9, 0]], T)}${anim('fill-opacity', [[t0, .45], [2.55, .45], [2.7, 1], [6.6, 1], [6.9, .45]], T)}</rect>`
    + `<rect y="${y - 4}" width="2" height="15" rx="1" class="v-caret-static" x="70">${anim('x', [[t0, 70], [t1, 72 + width]], T)}${anim('opacity', [[0, 0], [t0 - .01, 0], [t0, 1], [t1 + .4, 1], [t1 + .5, 0]], T)}</rect>`;
  const bars = [60, 104, 84].map((w, i) => `<rect x="432" y="${166 + i * 16}" height="7" rx="3.5" class="v-code v-code--light" width="0">${anim('width', [[3.9 + i * .3, 0], [4.2 + i * .3, w], [6.6, w], [6.9, 0]], T)}</rect>`).join('');
  const wave = Array.from({ length: 13 }, (_, i) => `<rect x="${448 + i * 8}" y="300" width="3" height="20" rx="1.5" class="v-wave" style="animation-delay:${(-i * .13).toFixed(2)}s"/>`).join('');
  return `<circle cx="470" cy="190" r="180" fill="url(#${p}glow)"/>
  <g transform="translate(28 48)"><rect class="v-window" width="340" height="250" rx="16"/><circle cx="20" cy="20" r="4" class="v-led-off"/><circle cx="34" cy="20" r="4" class="v-led-off"/><circle cx="48" cy="20" r="4" class="v-led-off"/>
  <text x="70" y="24" class="v-t v-t--mute v-t--xs">assistant.ts</text><path d="M0 40 H340" class="v-rule"/></g>
  ${code}${typed(211, 150, .55, 1.6)}${typed(231, 96, 1.65, 2.35)}
  <g transform="translate(226 252)" opacity="0">${anim('opacity', [[.5, 0], [.7, 1], [2.5, 1], [2.7, 0]], T)}<rect class="v-chip v-chip--on" width="122" height="24" rx="12"/><text x="61" y="16" text-anchor="middle" class="v-t v-t--xs v-t--main">LLM önerisi · Tab</text></g>
  <path id="${p}api" class="v-edge" d="M368 172 C 392 172 384 102 404 102"/>
  ${packet(`${p}api`, 2.65, 3.1, T, { r: 3.8 })}
  <g transform="translate(404 40)"><rect class="v-window" width="176" height="320" rx="30"/><rect x="66" y="12" width="44" height="6" rx="3" class="v-led-off"/></g>
  <g opacity="0">${anim('opacity', [[3.05, 0], [3.25, 1], [6.6, 1], [6.9, 0]], T)}<rect x="486" y="84" width="80" height="28" rx="14" class="v-bubble-user"/><rect x="500" y="95" width="52" height="6" rx="3" class="v-code v-code--onv"/></g>
  <g opacity="0">${anim('opacity', [[3.3, 0], [3.45, 1], [3.85, 1], [3.95, 0]], T)}<circle cx="432" cy="140" r="3" class="v-typing"/><circle cx="443" cy="140" r="3" class="v-typing"/><circle cx="454" cy="140" r="3" class="v-typing"/></g>
  <rect x="418" y="152" width="150" height="62" rx="14" class="v-bubble" opacity="0">${anim('opacity', [[3.85, 0], [3.95, 1], [6.6, 1], [6.9, 0]], T)}</rect>${bars}
  <g transform="translate(418 290)"><rect class="v-card" width="150" height="40" rx="20"/><circle cx="20" cy="20" r="10" class="v-mic"/></g>${wave}
  <path id="${p}wear" class="v-edge" d="M404 316 C 330 336 250 352 186 352"/>
  ${packet(`${p}wear`, 5, 5.6, T, { r: 3 })}
  <g transform="translate(40 330)"><rect class="v-lens" stroke-opacity=".35" x="20" y="10" width="44" height="28" rx="12">${pulses('stroke-opacity', [5.55], T, .35, 1)}</rect><rect class="v-lens" stroke-opacity=".35" x="80" y="10" width="44" height="28" rx="12">${pulses('stroke-opacity', [5.55], T, .35, 1)}</rect><path d="M64 22 q8 -6 16 0" class="v-rule v-rule--b"/>
  <text x="140" y="29" class="v-t v-t--mute v-t--xs">Giyilebilir arayüz</text></g>`;
}

// 3 — Otomasyon ve Veri İşleme: a scheduled job collects raw records, cleans and classifies them into read-only reports.
function automationScene(p) {
  const T = 6.4;
  const sources = [['Web', 140], ['Form', 210], ['Dosya', 280]];
  const lanes = [['Öncelikli', 140, 'v-cat-a'], ['Rutin', 210, 'v-cat-b'], ['Arşiv', 280, 'v-cat-c']];
  const records = [[0, 0, 6], [1, 1, 3.2], [2, 2, 5], [0, 2, 3.6], [1, 0, 7], [2, 1, 4.2]];
  const arrivals = lanes.map(() => []);
  const colours = { 'v-cat-a': '#6c3cff', 'v-cat-b': '#a98bff', 'v-cat-c': '#ffffff' };
  let paths = '', dots = '';
  records.forEach(([s, l, r0], k) => {
    const ys = sources[s][1], yl = lanes[l][1];
    const t0 = .35 + k * .68, t1 = t0 + 2.1, at = share => t0 + share * (t1 - t0);
    const colour = colours[lanes[l][2]];
    arrivals[l].push(t1);
    paths += `<path id="${p}r${k}" class="v-edge v-edge--faint" d="M128 ${ys} C 170 ${ys} 168 210 206 210 L 392 210 C 424 210 426 ${yl} 460 ${yl}"/>`;
    // Raw (uneven, grey) → cleaned (uniform, white) at the first gate → classified (lane colour) at the second.
    dots += packet(`${p}r${k}`, t0, t1, T, { r: r0, cls: 'v-rec', extra: anim('r', [[at(.34), r0], [at(.38), 4]], T)
      + anim('fill', [[at(.34), '#5d5a67'], [at(.38), '#e9e7f0'], [at(.6), '#e9e7f0'], [at(.64), colour], [Math.min(T - .01, at(.64) + 1.9), colour], [T, '#5d5a67']], T) });
  });
  const sourceCards = sources.map(([label, y], i) => `<g transform="translate(32 ${y - 22})"><rect class="v-card" width="96" height="44" rx="12"/>${[
    '<circle cx="22" cy="22" r="8" class="v-glyph"/><path d="M14 22 H30 M22 14 q-6 8 0 16 M22 14 q6 8 0 16" class="v-glyph"/>',
    '<rect x="14" y="13" width="16" height="18" rx="3" class="v-glyph"/><path d="M18 19 H26 M18 24 H24" class="v-glyph"/>',
    '<path d="M15 13 H25 L30 18 V31 H15 Z M25 13 V18 H30" class="v-glyph"/>'][i]}<text x="40" y="27" class="v-t v-t--main">${label}</text></g>`).join('');
  const gate = (x, label) => `<g transform="translate(${x} 134)"><rect class="v-gate" width="40" height="152" rx="20"/><rect class="v-scan" x="8" y="18" width="24" height="2" rx="1"/><text x="20" y="176" text-anchor="middle" class="v-t v-t--mute v-t--xs">${label}</text></g>`;
  const rows = lanes.map(([label, y], l) => `<g transform="translate(460 ${y - 22})"><rect class="v-card v-card--live" stroke-opacity=".16" width="148" height="44" rx="12">${pulses('stroke-opacity', arrivals[l], T, .16, 1, .1, .6)}</rect><circle cx="18" cy="22" r="4.5" class="${lanes[l][2]}"/>`
    + `<text x="32" y="20" class="v-t v-t--main v-t--xs">${label}</text><rect x="32" y="27" height="5" rx="2.5" class="v-bar ${lanes[l][2]}" width="0">${steps('width', arrivals[l].map((t, n) => [t, n * 48, (n + 1) * 48]), T, 0, 6.12)}</rect></g>`).join('');
  const ticks = Array.from({ length: 13 }, (_, i) => `<path d="M${32 + i * 48} 54 V${i % 3 ? 60 : 64}" class="v-rule"/>`).join('');
  return `<circle cx="330" cy="210" r="190" fill="url(#${p}glow)"/>
  <text x="32" y="40" class="v-t v-t--mute v-t--xs">Zamanlanmış görev · her gün 09:00</text>
  <path d="M32 57 H608" class="v-rule"/>${ticks}
  <circle cy="57" r="5" class="v-head" cx="32">${anim('cx', [[0, 32], [T, 608]], T)}</circle>
  <circle cx="32" cy="57" r="5" class="v-ring" stroke-opacity="0">${anim('r', [[0, 5], [.6, 16]], T)}${anim('stroke-opacity', [[0, .8], [.6, 0]], T)}</circle>
  ${paths}${sourceCards}${gate(220, 'Temizle')}${gate(310, 'Sınıflandır')}
  <path d="M206 210 H392" class="v-edge"/>
  ${dots}${rows}
  <g transform="translate(460 318)"><rect class="v-chip" width="112" height="26" rx="13"/><path d="M16 14 h10 v8 h-10z M18 14 v-3 a3 3 0 0 1 6 0 v3" class="v-glyph"/><text x="34" y="17" class="v-t v-t--xs v-t--main">salt okunur</text></g>`;
}

const scenes = {
  'assets/images/tbl303/agent.svg': [agentScene, 'Merkezdeki Agent, kullanıcı isteğini FIXER, MINDER, FORCER, SHAPER ve HEALER uzman Agent’larına dağıtıyor; dönen sonuçlar ortak bağlamda birleşiyor.'],
  'assets/images/tbl303/yazilim.svg': [softwareScene, 'Kontrollü bir LLM editöründeki öneri, mobil sohbet arayüzüne, sesli etkileşime ve giyilebilir bir arayüze aktarılıyor.'],
  'assets/images/tbl303/otomasyon.svg': [automationScene, 'Zamanlanmış bir görev web, form ve dosya kaynaklarındaki ham kayıtları temizleyip sınıflandırıyor ve salt okunur raporlara ayırıyor.']
};

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const visuals = new Set();
const sync = visual => {
  const svg = visual.firstElementChild;
  const slide = visual.closest('.carousel-item');
  const inactive = slide && !slide.matches('.active, .carousel-item-next, .carousel-item-prev');
  const run = visual.isConnected && visual.dataset.visible === 'true' && !inactive && !reduce.matches;
  visual.classList.toggle('is-paused', !run);
  if (typeof svg.pauseAnimations !== 'function') return;
  if (run) svg.unpauseAnimations();
  else {
    svg.pauseAnimations();
    if (reduce.matches) svg.setCurrentTime(+visual.dataset.still);
  }
};
let observer;
const watch = visual => {
  observer ??= new IntersectionObserver(entries => entries.forEach(entry => {
    entry.target.dataset.visible = String(entry.isIntersecting);
    sync(entry.target);
  }));
  visuals.add(visual);
  observer.observe(visual);
};
reduce.addEventListener?.('change', () => visuals.forEach(sync));
// Bootstrap carousel events bubble: start the incoming slide's visual and pause the outgoing one.
for (const type of ['slide.bs.carousel', 'slid.bs.carousel']) {
  document.addEventListener(type, () => requestAnimationFrame(() => visuals.forEach(sync)));
}

export function serviceVisual(path) {
  const scene = scenes[path];
  if (!scene) return null;
  const [draw, label] = scene;
  const p = `lxv${++uid}`;
  const visual = document.createElement('span');
  visual.className = 'lx-visual is-paused';
  visual.setAttribute('role', 'img');
  visual.setAttribute('aria-label', label);
  visual.dataset.still = { agentScene: 4.35, softwareScene: 4.75, automationScene: 3.2 }[draw.name];
  // Callers treat this like an <img>: an empty alt makes it decorative, a text alt becomes its label.
  Object.defineProperty(visual, 'alt', {
    get: () => visual.getAttribute('aria-label') ?? '',
    set: value => {
      if (value) { visual.setAttribute('role', 'img'); visual.setAttribute('aria-label', value); visual.removeAttribute('aria-hidden'); }
      else { visual.removeAttribute('role'); visual.removeAttribute('aria-label'); visual.setAttribute('aria-hidden', 'true'); }
    }
  });
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 640 400');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.innerHTML = `<defs><radialGradient id="${p}glow"><stop offset="0" stop-color="#6c3cff" stop-opacity=".22"/><stop offset="1" stop-color="#6c3cff" stop-opacity="0"/></radialGradient></defs>${draw(p)}`;
  visual.append(svg);
  watch(visual);
  return visual;
}
