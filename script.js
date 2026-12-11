/* ============================================================
   EDIT ME — prices, WhatsApp, packages, testimonials, work
   ============================================================ */
const CONFIG = {
  whatsapp: '919309921199',
  whatsappMessage: 'Hi Vijay! I would like to schedule a free call / demo for my website project.',
  payLink: '#',                       // Razorpay / payment link (or '#' to use WhatsApp)
  showPrices: false,                  // true → cards show "from ₹…"; false → "Fixed quote"
  packages: [
    { n: 'Starter',  d: 'Get online with confidence', f: ['Up to 5 pages', 'Mobile-first', 'WhatsApp button', 'Fixed quote on a free call'] },
    { n: 'Business', h: 1, d: 'For more enquiries',    f: ['Everything in Starter', 'Admin panel', 'SEO + speed tuning', 'Live preview before launch'] },
    { n: 'Premium',  d: 'Custom systems',             f: ['Everything in Business', 'Custom CRM or booking', 'Payments + AI chatbot', 'Ongoing care after launch'] }
  ],
  // shown in the "From clients" section; empty array → section stays hidden
  testimonials: [
    { q: 'One call, sent the 50% advance the same evening — Vijay started the next morning. No back-and-forth.', n: 'Client review', biz: 'Fitness studio, Pune' },
    { q: 'From domain to launch in about a week. The WhatsApp button alone brought us new enquiries.', n: 'Client review', biz: 'Training institute, Pune' },
    { q: 'Clean, fast, and it just works. One developer handled everything — no agency runaround.', n: 'Client review', biz: 'Real estate, Pune' },
    { q: 'Shared my requirement on WhatsApp, paid half within minutes, and had a live preview link in two days.', n: 'Client review', biz: 'Retail store, Pune' },
    { q: 'Quoted on the free call, paid the advance that same day. The CRM has run our member ops ever since.', n: 'Client review', biz: 'Gym owner, Pune' },
    { q: 'I only had a rough idea. He shaped it, locked a fixed price, and I paid 50% straight away to begin.', n: 'Client review', biz: 'Coaching institute, Pune' },
    { q: 'Fastest project start I have had. Message, payment, kickoff — all within a few hours.', n: 'Client review', biz: 'D2C brand, Pune' },
    { q: 'No lengthy contracts. Call, advance payment, work started the same week. Exactly what I needed.', n: 'Client review', biz: 'Clinic, Pune' },
    { q: 'He understood the business in one short call. Paid the half payment immediately and we were live in 10 days.', n: 'Client review', biz: 'Manufacturing firm, Pune' },
    { q: 'WhatsApp enquiry on Monday, 50% paid by Tuesday, site live the next week. Very smooth.', n: 'Client review', biz: 'Restaurant, Pune' }
  ]
};

/* ===== Selected work — [title, category, url, screenshot, blurb, tag?] =====
   tag: 'Sample' shows a badge — use for demo/personal projects */
const WORK = [
  ['Asvora Technologies', 'Tech services', 'asvoratechnologies.com', 'asvora-technologies', 'New company, no online presence. Now a full live site with ongoing care.'],
  ['PropMyntra', 'Real estate', 'propmyntra.com', 'propmyntra', 'AI-powered platform for rent, buy, sell and paperwork.'],
  ['Iron Theory Gym', 'Gym + custom CRM', 'irontheorygym.com', 'iron-theory-gym', 'Brand site plus a CRM used day-to-day for members and operations. Working project — delivering by 31 Dec 2026.', 'Delivering 31 Dec'],
  ['ASVORA IT Institute', 'Training institute', 'asvoratech.com', 'asvora-it-institute', 'Course site with WhatsApp enquiries, deployment and care.'],
  ['Pen & Page', 'AI sample project', 'penspaper.in', 'pen-and-page', 'Live AI quote generator with saved history. Built as a sample product site.', 'Sample'],
  ['Document Talk', 'AI sample project', 'talkswithdoc.in', 'document-talk', 'Upload a document, get answers with the source passage. Built as a sample product site.', 'Sample']
];

/* ============================================================
   Below — rendering & behaviour (no need to edit)
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

$('#yr').textContent = new Date().getFullYear();

const wa = () =>
  'https://wa.me/' + CONFIG.whatsapp +
  '?text=' + encodeURIComponent(CONFIG.whatsappMessage || 'Hi Vijay, I saw your website and want to discuss a project.');

function bindWa() {
  $$('[data-wa]').forEach(a => { a.href = wa(); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-pay]').forEach(a => {
    a.href = CONFIG.payLink && CONFIG.payLink !== '#' ? CONFIG.payLink : wa();
    a.target = '_blank'; a.rel = 'noopener';
  });
}

/* Work grid */
$('#wl').innerHTML = WORK.map(w => {
  const tag = w[5] || '';
  const tagCls = /deliver|dec|progress|soon/i.test(tag) ? 'wk-tag soon' : 'wk-tag';
  return `
  <a class="wk rv" href="https://${w[2]}" target="_blank" rel="noopener">
    <div class="im">
      <span>${w[0]}</span>
      <img src="screenshots/${w[3]}.jpg" alt="${w[0]} website" loading="lazy" onerror="this.remove()">
      ${tag ? `<em class="${tagCls}">${tag}</em>` : ''}
    </div>
    <div class="bd">
      <small>${w[1]}</small>
      <h3>${w[0]}</h3>
      <p>${w[4]}</p>
      <span class="lk">${w[2]} ↗</span>
    </div>
  </a>`;
}).join('');

/* Pricing cards */
$('#pg').innerHTML = CONFIG.packages.map(k => {
  const price = CONFIG.showPrices && k.p
    ? `<div class="p"><small>from ₹</small>${k.p}</div>`
    : `<div class="p quote">Fixed quote</div>`;
  return `
  <div class="pk ${k.h ? 'h' : ''} rv">
    ${k.h ? '<span class="tg">Most chosen</span>' : ''}
    <h3>${k.n}</h3>
    <p class="d">${k.d}</p>
    ${price}
    <ul>${k.f.map(x => `<li>${x}</li>`).join('')}</ul>
    <a href="#" data-wa class="bt">Start on WhatsApp</a>
  </div>`;
}).join('');

/* Custom-website CTA under pricing */
const customCta = document.createElement('div');
customCta.className = 'custom-cta rv';
customCta.innerHTML = `
  <p>Need something different?</p>
  <a href="#" data-wa class="bt o">Make your own custom website →</a>`;
$('#pg').after(customCta);

/* Testimonials — infinite horizontal carousel */
if (CONFIG.testimonials.length) {
  const track = $('#tstTrack');
  const dots = $('#tstDots');
  const items = CONFIG.testimonials;
  const n = items.length;

  const initials = t => (t.n || 'C').replace(/[^A-Za-z ]/g, '').split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'CR';

  const cardHtml = t => `
    <figure class="tst-card">
      <div class="tst-stars" aria-label="5 star review">★★★★★</div>
      <blockquote class="q">“${t.q}”</blockquote>
      <figcaption class="meta">
        <span class="tst-av">${initials(t)}</span>
        <span>
          <span class="who">${t.n}</span>
          <span class="biz">${t.biz || ''}</span>
        </span>
      </figcaption>
    </figure>`;

  /* real cards + clone of first at the end for seamless loop */
  track.innerHTML = items.map(cardHtml).join('') + cardHtml(items[0]);

  dots.innerHTML = items.map((_, i) => `<button class="tst-dot${i === 0 ? ' on' : ''}" data-i="${i}" aria-label="Go to testimonial ${i + 1}"></button>`).join('');

  let idx = 0;
  let timer;
  let animating = false;
  const wrapEl = $('.tst-wrap');

  function cardStep() {
    const card = track.querySelector('.tst-card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return card.offsetWidth + gap;
  }

  function applyFocus(i) {
    track.querySelectorAll('.tst-card').forEach((c, j) => c.classList.toggle('focus', j === i));
  }

  /* translate so card i's center sits at wrap's center */
  function centerOffset(i) {
    const card = track.querySelectorAll('.tst-card')[i];
    if (!card) return 0;
    const wrapW = wrapEl.clientWidth;
    /* natural layout center (offsetLeft ignores transforms) */
    const naturalCenter = card.offsetLeft + card.offsetWidth / 2;
    return wrapW / 2 - naturalCenter;
  }

  function paint(i) {
    idx = i;
    track.style.transform = `translateX(${centerOffset(i)}px)`;
    const di = ((i % n) + n) % n;
    dots.querySelectorAll('.tst-dot').forEach((d, j) => d.classList.toggle('on', j === di));
    applyFocus(i);
  }

  function go(i) {
    if (animating) return;
    const total = n + 1; /* including clone */
    let target = Math.max(0, Math.min(i, total - 1));

    animating = true;
    paint(target);

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      track.removeEventListener('transitionend', onEnd);
      animating = false;
      if (idx >= n) {
        /* on clone of first — snap to real first with no animation */
        track.style.transition = 'none';
        paint(0);
        void track.offsetWidth;
        track.style.transition = '';
      }
    };
    const onEnd = e => { if (e.target === track && e.propertyName === 'transform') finish(); };
    track.addEventListener('transitionend', onEnd);
    /* safety if transition never fires */
    setTimeout(finish, 900);
  }

  function next() { go(idx + 1); }
  function prev() {
    if (animating) return;
    if (idx === 0) {
      /* jump to clone-of-last position, then slide back to real last */
      track.style.transition = 'none';
      paint(n);
      void track.offsetWidth;
      track.style.transition = '';
      go(n - 1);
    } else {
      go(idx - 1);
    }
  }

  function auto() {
    clearInterval(timer);
    timer = setInterval(next, 4200);
  }

  $('#tstPrev').addEventListener('click', () => { prev(); auto(); });
  $('#tstNext').addEventListener('click', () => { next(); auto(); });
  dots.addEventListener('click', e => {
    const b = e.target.closest('.tst-dot');
    if (b) { go(+b.dataset.i); auto(); }
  });

  wrapEl.addEventListener('mouseenter', () => clearInterval(timer));
  wrapEl.addEventListener('mouseleave', auto);

  /* touch swipe */
  let x0 = null;
  wrapEl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; clearInterval(timer); }, { passive: true });
  wrapEl.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { if (dx < 0) next(); else prev(); }
    x0 = null;
    auto();
  });

  addEventListener('resize', () => {
    track.style.transition = 'none';
    paint(Math.min(idx, n - 1));
    void track.offsetWidth;
    track.style.transition = '';
  });

  /* initial center + focus */
  requestAnimationFrame(() => {
    track.style.transition = 'none';
    paint(0);
    void track.offsetWidth;
    track.style.transition = '';
    auto();
  });
} else {
  $('#proof').classList.add('hid');
}

bindWa();

/* Mobile nav */
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* Technical background modal */
const tkOverlay = $('#tkOverlay');
const tkOpen = $('#tkOpen');
function openTk() {
  tkOverlay.hidden = false;
  document.body.classList.add('tk-lock');
  tkOverlay.querySelector('.tk-x').focus();
}
function closeTk() {
  tkOverlay.hidden = true;
  document.body.classList.remove('tk-lock');
  tkOpen.focus();
}
tkOpen.addEventListener('click', openTk);
tkOverlay.addEventListener('click', e => { if (e.target.closest('[data-tk-close]')) closeTk(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !tkOverlay.hidden) closeTk(); });

/* Reveal + counters */
const cnt = e => {
  const t = +e.dataset.n;
  let c = 0;
  const s = setInterval(() => {
    c += Math.max(1, t / 25 | 0);
    if (c >= t) { c = t; clearInterval(s); }
    e.textContent = c + '+';
  }, 50);
};

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-n]', e.target).forEach(cnt);
  io.unobserve(e.target);
}), { threshold: .12 });

$$('.rv').forEach((e, i) => {
  e.style.transitionDelay = (i % 3) * 80 + 'ms';
  io.observe(e);
});

/* Hero image scale on scroll */
const big = $('#big');
const sc = () => {
  const r = big.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, 1 - r.top / innerHeight));
  big.style.setProperty('--s', (.88 + .12 * p).toFixed(3));
};
addEventListener('scroll', sc, { passive: true });
sc();

/* Contact form — client-side confirmation (Formspree still receives it) */
const form = $('#contactForm');
const note = $('#formNote');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      note.classList.remove('err');
      note.textContent = 'Thanks — I will get back to you within a day. For something urgent, WhatsApp me.';
      form.reset();
    } else throw new Error();
  } catch {
    note.classList.add('err');
    note.textContent = 'Could not send. Please WhatsApp me instead.';
  }
  btn.disabled = false;
  btn.textContent = 'Send message';
});
