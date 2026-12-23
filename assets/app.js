// Mobile menu
const menu = document.querySelector('.menu');
const links = document.getElementById('links');
menu?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Home hero: photos rotate inside the logo-style ring. Dots or a tap on the photo change it.
// Rotation waits while someone is pointing at it or using it by keyboard.
const seal = document.querySelector('.seal');
if (seal) {
  const photos = [...seal.querySelectorAll('.photo img')];
  const caption = seal.querySelector('figcaption');
  const dots = photos.map((p, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', p.dataset.cap);
    b.addEventListener('click', () => { show(n); run(); });
    seal.querySelector('.dots').append(b);
    return b;
  });
  let i = 0, timer = null;
  function show(n) {
    photos[i].classList.remove('on');
    i = (n + photos.length) % photos.length;
    photos[i].classList.add('on');
    caption.textContent = photos[i].dataset.cap;
    dots.forEach((d, k) => d.setAttribute('aria-pressed', String(k === i)));
  }
  const stop = () => clearInterval(timer);
  function run() { stop(); if (!calm) timer = setInterval(() => show(i + 1), 5000); }
  seal.querySelector('.photo').addEventListener('click', () => { show(i + 1); run(); });
  seal.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') stop(); });
  seal.addEventListener('pointerleave', run);
  seal.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) stop(); });
  seal.addEventListener('focusout', run);
  show(0);
  run();
}

// Photos on the home and academics pages open larger (the gallery page has its own viewer)
const shots = [...document.querySelectorAll('.mosaic img, .jumps img, .podiums img, .tours img')];
if (shots.length) {
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', 'Enlarged photo');
  box.innerHTML = '<img alt=""><p></p><button class="ctl prev" type="button" aria-label="Previous photo">&lsaquo;</button><button class="ctl next" type="button" aria-label="Next photo">&rsaquo;</button><button class="close" type="button">Close</button>';
  document.body.append(box);
  let at = 0;
  const open = n => {
    at = (n + shots.length) % shots.length;
    const s = shots[at], img = box.querySelector('img');
    img.src = s.getAttribute('src').replace('-sm.webp', '.webp');
    img.alt = s.alt;
    box.querySelector('p').textContent = s.alt;
    if (!box.open) box.showModal();
  };
  shots.forEach((s, n) => {
    s.classList.add('zoomable');
    s.tabIndex = 0;
    s.setAttribute('role', 'button');
    s.setAttribute('aria-label', 'Enlarge photo: ' + s.alt);
    s.addEventListener('click', () => open(n));
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(n); } });
  });
  box.querySelector('.prev').addEventListener('click', () => open(at - 1));
  box.querySelector('.next').addEventListener('click', () => open(at + 1));
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') open(at - 1);
    if (e.key === 'ArrowRight') open(at + 1);
  });
}

// Home: colour tabs for what the school offers (without JavaScript all four panels show)
const known = document.querySelector('.known');
if (known) {
  const tabs = [...known.querySelectorAll('[role=tab]')];
  const panels = [...known.querySelectorAll('.kp')];
  const pick = n => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === n)); t.tabIndex = k === n ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== n; });
  };
  tabs.forEach((t, n) => {
    t.addEventListener('click', () => { known.classList.add('live'); pick(n); });
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const to = (n + step + tabs.length) % tabs.length;
      tabs[to].click();
      tabs[to].focus();
    });
  });
  known.querySelector('.known-tabs').hidden = false;
  known.classList.add('live-tabs');
  pick(0);
  // Light up the current month; the session starts in April
  known.querySelectorAll('.months li')[(new Date().getMonth() + 9) % 12].classList.add('now');
  // Full years since the school opened, counted up once when seen
  const y = known.querySelector('[data-since]');
  const total = new Date().getFullYear() - y.dataset.since;
  y.textContent = total;
  if (!calm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = t => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1200));
        y.textContent = Math.round(total * (1 - (1 - k) ** 3));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .6 });
    io.observe(y);
  }
}

// Tours strip: arrow buttons, shown only when there is more to scroll
const tours = document.querySelector('.tours');
if (tours) {
  const bar = document.querySelector('.tour-nav');
  const [back, next] = bar.querySelectorAll('button');
  const sync = () => {
    const max = tours.scrollWidth - tours.clientWidth;
    bar.hidden = max < 4;
    back.disabled = tours.scrollLeft < 4;
    next.disabled = tours.scrollLeft > max - 4;
  };
  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) tours.scrollBy({ left: b.dataset.d * tours.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' });
  });
  tours.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();
}

// Academics: choosing a class highlights its stage and links to a pre-filled enquiry
const picker = document.querySelector('.picker');
if (picker) {
  picker.hidden = false;
  const list = document.querySelector('.stages');
  const picked = document.querySelector('.picked');
  const chips = [...picker.querySelectorAll('button')];
  chips.forEach(b => b.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === b)));
    list.classList.add('choosing');
    [...list.children].forEach((li, n) => li.classList.toggle('on', n === +b.dataset.stage));
    const name = b.dataset.class;
    picked.hidden = false;
    picked.querySelector('p').textContent = name + ' is part of ' + list.children[b.dataset.stage].querySelector('h3').textContent.toLowerCase() + '.';
    const go = picked.querySelector('a');
    go.textContent = 'Enquire for ' + name;
    go.href = 'admissions.html?class=' + encodeURIComponent(name) + '#enquire';
  }));
}

// Admissions: fill in the class chosen on the academics page
const classField = document.querySelector('select[name=class_applying_for]');
const chosen = new URLSearchParams(location.search).get('class');
if (classField && [...classField.options].some(o => chosen && o.value === chosen)) classField.value = chosen;

// Admissions: document checklist
const docs = [...document.querySelectorAll('.doc input')];
docs.forEach(d => d.addEventListener('change', () => {
  const n = docs.filter(x => x.checked).length;
  document.querySelector('.doc-count').textContent =
    n === docs.length ? 'All set. Your documents are ready.' : n + ' of ' + docs.length + ' ready.';
}));

// Sections ease in once as they are scrolled to
if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('section .head, .mosaic, .jumps, .podiums, .tours, .cols, .framed, .director-photo').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); seen.observe(el); }
  });
}
