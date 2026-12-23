const figures = [...document.querySelectorAll('.grid figure')];
const filterButtons = [...document.querySelectorAll('.filters button')];
function applyFilter(f) {
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
  figures.forEach(fig => { fig.hidden = !(f === 'all' || fig.dataset.cat === f); });
}
filterButtons.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.f)));
const wanted = new URLSearchParams(location.search).get('show');
if (wanted && filterButtons.some(b => b.dataset.f === wanted)) applyFilter(wanted);

const viewer = document.querySelector('.viewer');
const vImg = viewer.querySelector('img');
const vCap = viewer.querySelector('p');
let current = 0;
const visible = () => figures.filter(f => !f.hidden);
function open(fig) {
  const list = visible();
  current = list.indexOf(fig);
  const btn = fig.querySelector('button');
  vImg.src = btn.dataset.full;
  vImg.alt = btn.querySelector('img').alt;
  vCap.textContent = fig.querySelector('figcaption').textContent;
  if (!viewer.open) viewer.showModal();
}
figures.forEach(fig => fig.querySelector('button').addEventListener('click', () => open(fig)));
function move(d) { const list = visible(); open(list[(current + d + list.length) % list.length]); }
viewer.querySelector('.prev').addEventListener('click', () => move(-1));
viewer.querySelector('.next').addEventListener('click', () => move(1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
