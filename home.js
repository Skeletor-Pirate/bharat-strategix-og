/* ═══════════════════════════════════════════════════════════
   HOME.JS — Bharat Strategix Homepage
   Animations: loader, cursor, nav, counter, magnetic,
               card tilt, scroll reveal, marquee, page transition
═══════════════════════════════════════════════════════════ */

/* ── INDUSTRY PREVIEW DATA (first 6) ────────────── */
const PREVIEW_IND = [
  { icon:"🏛️", n:"01", title:"Government, Public Policy & Governance", count:15 },
  { icon:"🎓", n:"02", title:"Education, Skill Development & Human Capital", count:15 },
  { icon:"🌾", n:"03", title:"Agriculture, Food Systems & Rural Economy", count:16 },
  { icon:"🏥", n:"04", title:"Healthcare, Life Sciences & Bioeconomy", count:13 },
  { icon:"⚡", n:"05", title:"Power, Energy & Utilities", count:13 },
  { icon:"🤖", n:"06", title:"Artificial Intelligence & Deep Technologies", count:13 },
];

/* ── TICKER DATA ─────────────────────────────────── */
const TICKER_ITEMS = [
  "Strategy & Management Consulting","Public Policy & Governance",
  "Digital Transformation","AI & Automation","Investment Promotion",
  "Program Management","Research & Analytics","ESG & Sustainability",
  "Capacity Building","Public-Private Partnerships","Technology Transfer",
  "Monitoring, Evaluation & Learning","Innovation Ecosystems","Fund Raising"
];

const MARQUEE_ROW1 = [
  "Strategy & Management Consulting","Public Policy & Governance",
  "Artificial Intelligence & Automation","Digital Transformation",
  "Investment Promotion & Facilitation","Program Management Units (PMUs)",
  "Project Management Consulting (PMC)","Capacity Building & Institutional Strengthening"
];
const MARQUEE_ROW2 = [
  "Monitoring, Evaluation & Learning (MEL)","Research & Analytics",
  "Public-Private Partnerships (PPP)","Sustainability & ESG",
  "Technology Transfer","Change Management","Business Transformation",
  "Outcome & Impact Assessment","Fund Raising & Investor Engagement","Innovation & Ecosystem Development"
];

/* ═══════════════════════════════════════════════════
   LOADER
═══════════════════════════════════════════════════ */
const loader = document.getElementById('loader');
const loaderBar = document.querySelector('.ld-bar');
if (loader && loaderBar) {
  loaderBar.style.width = '100%';
  setTimeout(() => {
    loader.classList.add('gone');
    document.body.classList.remove('loading');
  }, 1800);
}

/* ═══════════════════════════════════════════════════
   PAGE TRANSITION
═══════════════════════════════════════════════════ */
const overlay = document.getElementById('page-overlay');

function navigateTo(url) {
  if (!overlay) { window.location = url; return; }
  overlay.classList.add('covering');
  setTimeout(() => { window.location = url; }, 650);
}

window.addEventListener('load', () => {
  if (!overlay) return;
  overlay.classList.add('uncovering');
  setTimeout(() => overlay.classList.remove('covering', 'uncovering'), 700);
});

document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (href && (href.endsWith('.html') || href === 'index.html') && !href.startsWith('#')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(href);
    });
  }
});

/* ═══════════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════════ */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

// Hover state
const hoverTargets = () => document.querySelectorAll('a, button, .srv-card, .ip-card, .stat-card, .sdot, .step');
function bindHover() {
  hoverTargets().forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });
}
bindHover();

document.addEventListener('mouseleave', () => { dot.style.opacity='0'; ring.style.opacity='0'; });
document.addEventListener('mouseenter', () => { dot.style.opacity='1'; ring.style.opacity='1'; });

/* ═══════════════════════════════════════════════════
   PROGRESS BAR
═══════════════════════════════════════════════════ */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const s = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  if (progressBar) progressBar.style.width = (s * 100) + '%';
}, { passive: true });

/* ═══════════════════════════════════════════════════
   NAV — dark/light, scroll effect, section dots
═══════════════════════════════════════════════════ */
const nav = document.getElementById('nav');
const sdotsEl = document.getElementById('sdots');

// Dark sections (Oxford Blue backgrounds)
const darkSections = ['hero','ind-preview','marquee-sec','cta-section','footer'];
const allSectionIds = ['hero','manifesto','services','ind-preview','impact','approach','marquee-sec','cta-section'];

function updateNav() {
  if (!nav) return;
  const scrollY = window.scrollY;

  // Which section is at top?
  let currentSection = 'hero';
  allSectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && scrollY >= el.offsetTop - 100) currentSection = id;
  });

  const isDark = darkSections.includes(currentSection);
  nav.classList.toggle('dark', isDark);
  nav.classList.toggle('light', !isDark);
  nav.classList.toggle('scrolled', scrollY > 30);

  // Cursor on dark
  document.body.classList.toggle('on-dark', isDark);

  // Section dots
  if (sdotsEl) {
    const dots = sdotsEl.querySelectorAll('.sdot');
    dots.forEach((d, i) => {
      const sid = allSectionIds[i];
      const sec = document.getElementById(sid);
      const active = sec && scrollY >= sec.offsetTop - window.innerHeight / 2
        && (i === allSectionIds.length - 1 || scrollY < document.getElementById(allSectionIds[i+1])?.offsetTop - window.innerHeight / 2);
      d.classList.toggle('active', active);
      d.classList.toggle('wh', isDark);
    });
  }
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Section dots click
if (sdotsEl) {
  sdotsEl.querySelectorAll('.sdot').forEach((d, i) => {
    d.addEventListener('click', () => {
      const sid = allSectionIds[i];
      document.getElementById(sid)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════════
   BUILD TICKER
═══════════════════════════════════════════════════ */
const tickerTrack = document.getElementById('ticker-track');
if (tickerTrack) {
  [...TICKER_ITEMS, ...TICKER_ITEMS].forEach(item => {
    const span = document.createElement('span');
    span.className = 'tick-item';
    span.innerHTML = `<span class="tick-dot"></span>${item}`;
    tickerTrack.appendChild(span);
  });
}

/* ═══════════════════════════════════════════════════
   BUILD INDUSTRIES PREVIEW
═══════════════════════════════════════════════════ */
const prevGrid = document.getElementById('ind-prev-grid');
if (prevGrid) {
  PREVIEW_IND.forEach(d => {
    const card = document.createElement('div');
    card.className = 'ip-card';
    card.innerHTML = `
      <p class="ip-card-idx">${d.n}</p>
      <div class="ip-card-icon">${d.icon}</div>
      <h3 class="ip-card-title">${d.title}</h3>
      <p class="ip-card-count">${d.count} areas covered</p>
    `;
    prevGrid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════
   BUILD MARQUEE
═══════════════════════════════════════════════════ */
function buildMarquee(id, items) {
  const el = document.getElementById(id);
  if (!el) return;
  [...items, ...items].forEach(item => {
    const span = document.createElement('span');
    span.className = 'mq-item';
    span.innerHTML = `<span class="mq-item-dot"></span>${item}`;
    el.appendChild(span);
  });
}
buildMarquee('mq-row1', MARQUEE_ROW1);
buildMarquee('mq-row2', MARQUEE_ROW2);

/* ═══════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════ */
function animCounter(el, target, duration = 1800) {
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const t = parseInt(e.target.dataset.target);
      animCounter(e.target, t);
      counterIO.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterIO.observe(el));

/* ═══════════════════════════════════════════════════
   SCROLL REVEAL (rv, rv-up, rv-left, rv-right, rv-scale)
═══════════════════════════════════════════════════ */
const revIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
    setTimeout(() => el.classList.add('active'), delay);
    revIO.unobserve(el);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.rv, .rv-up, .rv-left, .rv-right, .rv-scale').forEach(el => revIO.observe(el));

/* ═══════════════════════════════════════════════════
   MANIFESTO LINE ANIMATION
═══════════════════════════════════════════════════ */
const manIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.man-line-inner').forEach((ln, i) => {
      ln.style.transition = `transform 0.9s cubic-bezier(0,0,0.2,1) ${i * 0.12}s, opacity 0.9s ${i * 0.12}s`;
      ln.style.transform = 'translateY(0)';
      ln.style.opacity = '1';
    });
    manIO.unobserve(e.target);
  });
}, { threshold: 0.2 });

const manStatement = document.querySelector('.man-statement');
if (manStatement) {
  manStatement.querySelectorAll('.man-line-inner').forEach(ln => {
    ln.style.transform = 'translateY(105%)';
    ln.style.opacity = '0';
  });
  manIO.observe(manStatement);
}

/* ═══════════════════════════════════════════════════
   MAGNETIC BUTTONS
═══════════════════════════════════════════════════ */
document.querySelectorAll('.btn, .n-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    btn.style.transition = 'transform 0.1s';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
  });
});

/* ═══════════════════════════════════════════════════
   SERVICE CARD TILT — skipped: flip cards handle 3D
   (Flip cards are generated in index.html inline script)
═══════════════════════════════════════════════════ */
// Service cards use CSS 3D flip (rotateY 180°), not tilt.
// Tilt for other cards is handled in index.html inline script.

/* ═══════════════════════════════════════════════════
   STAT CARD STAGGER (hero)
═══════════════════════════════════════════════════ */
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach((c, i) => {
  c.style.transitionDelay = `${i * 60}ms`;
});

/* ═══════════════════════════════════════════════════
   TEXT SCRAMBLE on section headings (on scroll trigger)
═══════════════════════════════════════════════════ */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
function scrambleText(el) {
  const original = el.dataset.original || el.textContent;
  el.dataset.original = original;
  let frame = 0;
  const total = original.length;
  const interval = setInterval(() => {
    el.textContent = original.split('').map((ch, i) => {
      if (i < frame) return ch;
      if (ch === ' ') return ' ';
      return CHARS[Math.floor(Math.random() * CHARS.length)];
    }).join('');
    frame += 1.5;
    if (frame >= total) { el.textContent = original; clearInterval(interval); }
  }, 28);
}

const scrambleIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => scrambleText(e.target), 100);
      scrambleIO.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-scramble]').forEach(el => scrambleIO.observe(el));

/* ═══════════════════════════════════════════════════
   PARALLAX on hero watermark
═══════════════════════════════════════════════════ */
const heroRings = document.querySelector('.hero-rings');
window.addEventListener('scroll', () => {
  if (heroRings) {
    heroRings.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

/* ═══════════════════════════════════════════════════
   IMPACT NUMBER SECTION — color band hover effect
═══════════════════════════════════════════════════ */
document.querySelectorAll('.imp-num-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.background = 'rgba(255,255,255,0.07)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.background = 'transparent';
  });
});

/* ═══════════════════════════════════════════════════
   STEP DOTS sequential reveal
═══════════════════════════════════════════════════ */
const stepsIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.step').forEach((step, i) => {
      step.style.opacity = '0';
      step.style.transform = 'translateY(24px)';
      setTimeout(() => {
        step.style.transition = 'opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out)';
        step.style.opacity = '1';
        step.style.transform = 'translateY(0)';
      }, i * 120);
    });
    stepsIO.unobserve(e.target);
  });
}, { threshold: 0.2 });
const stepsTrack = document.querySelector('.steps-track');
if (stepsTrack) stepsIO.observe(stepsTrack);

console.log('🚀 Bharat Strategix | home.js loaded');
