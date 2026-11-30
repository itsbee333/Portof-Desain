/* ============ Data karya (urutan = urutan gambar di lightbox) ============ */
const IMG = k => `assets/${k}.jpg`;
const WORKS = {
  sm: [...Array(12)].map((_, i) => ({ src: IMG('sm' + (i + 1)), alt: 'Desain social media ' + (i + 1) })),
  pm: [
    { src: IMG('pm_books'), alt: 'Buku Pedoman Standar Harga dan Persidangan' },
    { src: IMG('pm_bench'), alt: 'Benchmarking DPM FPSI UMS x DPM FIA UB' },
    { src: IMG('pm_card'),  alt: 'Yanuar Auliya Rahman, Koordinator Medstrad' },
    { src: IMG('pm_id'),    alt: 'ID Card of Member DPM F Psikologi UMS' },
  ],
  ot: [
    { src: IMG('ot_logo'),   alt: 'Logo' },
    { src: IMG('ot_shirt'),  alt: 'Shirt & Jacket' },
    { src: IMG('ot_visual'), alt: 'Visual Elements' },
    { src: IMG('ot_gform'),  alt: 'GForm' },
  ],
};
// Setiap slide: gambar halaman PDF + area klik [x1,y1,x2,y2] (piksel pada slide), urut sesuai WORKS
const X = [146, 409, 672, 935];
const CATEGORY_SLIDES = {
  sm: [
    { img: 's6', alt: 'Social Media', from: 0, boxes: [...X.map(x => [x, 305, x + 216, 575]), ...X.map(x => [x, 588, x + 216, 817])] },
    { img: 's7', alt: 'Social Media', from: 8, boxes: [[70, 337, 348, 750], [367, 337, 645, 750], [663, 337, 942, 750], [960, 337, 1238, 750]] },
  ],
  pm: [{ img: 's8', alt: 'Print Media', from: 0, boxes: [[62, 405, 505, 815], [556, 314, 1006, 567], [556, 590, 705, 800], [722, 590, 871, 800]] }],
  ot: [{ img: 's9', alt: 'Others: Logo, Visual Elements, Shirt & Jacket, GForm', from: 0, boxes: [[30, 362, 634, 562], [658, 302, 1262, 500], [43, 622, 648, 758], [682, 530, 1212, 720]] }],
};

/* ============ Posisi area klik: koordinat slide -> persen ============ */
const pos = ([a, b, c, d]) => `left:${(a - 23) / 12.62}%;top:${(b - 107) / 7.1}%;width:${(c - a) / 12.62}%;height:${(d - b) / 7.1}%;`;
const place = root => root.querySelectorAll('[data-b]').forEach(el => {
  el.setAttribute('style', (el.getAttribute('style') || '') + pos(el.dataset.b.split(',').map(Number)));
});
place(document);

/* ============ Scroll reveal ============ */
const revealer = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

/* ============ Navbar: indikator aktif + menu mobile ============ */
const links = [...document.querySelectorAll('[data-nav]')];
const navObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.dataset.nav === e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => navObs.observe(document.getElementById(a.dataset.nav)));
const menu = document.getElementById('menu'), burger = document.getElementById('burger');
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? '✕' : '☰'; };
menu.onclick = e => { if (e.target.closest('a')) { menu.classList.remove('open'); burger.textContent = '☰'; } };

/* ============ Kursor ============ */
const cursor = document.querySelector('.cursor');
addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  cursor.classList.toggle('on', !!e.target.closest('a,button,[data-hover],.hot'));
});

/* ============ Parallax ringan pada hero ============ */
const frame = document.querySelector('.hero-frame');
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => { frame.style.transform = `translateY(${Math.min(scrollY, 900) * .09}px)`; tick = false; });
}, { passive: true });

/* ============ Musik + piringan hitam ============ */
const music = document.getElementById('music'), disc = document.getElementById('disc');
const musicBtn = document.getElementById('musicBtn'), musicTxt = document.getElementById('musicTxt');
music.volume = .6;
const sync = () => {
  const on = !music.paused;
  disc.classList.toggle('paused', !on);
  musicBtn.classList.toggle('on', on);
  musicBtn.setAttribute('aria-pressed', on);
  musicBtn.setAttribute('aria-label', on ? 'Jeda musik' : 'Putar musik');
  musicTxt.textContent = on ? 'Pause' : 'Musik';
};
music.addEventListener('play', sync);
music.addEventListener('pause', sync);
const playMusic = () => music.play().catch(() => {});   // browser hanya mengizinkan setelah klik
document.getElementById('play').onclick = playMusic;
document.getElementById('stop').onclick = () => { music.pause(); music.currentTime = 0; };
musicBtn.onclick = () => (music.paused ? playMusic() : music.pause());

/* ============ Lightbox ============ */
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
let list = [], idx = 0;
const show = () => { lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = ''; lbImg.src = list[idx].src; lbImg.alt = list[idx].alt; };
const openLb = (l, i) => { list = l; idx = i; lb.classList.toggle('single', l.length < 2); lb.hidden = false; show(); };
const closeLb = () => { lb.hidden = true; };
const step = d => { idx = (idx + list.length + d) % list.length; show(); };
lb.querySelector('.lb-close').onclick = closeLb;
lb.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); step(-1); };
lb.querySelector('.lb-next').onclick = e => { e.stopPropagation(); step(1); };
lb.onclick = e => { if (e.target === lb) closeLb(); };
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* ============ Folder -> galeri kategori ============ */
const gallery = document.getElementById('gallery');
function openCategory(cat) {
  const pane = document.createElement('div');
  pane.className = 'pane';
  pane.innerHTML = CATEGORY_SLIDES[cat].map(s => `
    <div class="slide"><img src="assets/${s.img}.jpg" alt="${s.alt}">
      ${s.boxes.map((b, i) => `<button class="hot" data-b="${b}" data-i="${s.from + i}" aria-label="${WORKS[cat][s.from + i].alt}"></button>`).join('')}
    </div>`).join('');
  place(pane);
  pane.onclick = e => { const h = e.target.closest('[data-i]'); if (h) openLb(WORKS[cat], +h.dataset.i); };
  gallery.replaceChildren(pane);
  setTimeout(() => gallery.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
}
document.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => openCategory(b.dataset.cat));
gallery.style.scrollMarginTop = '5rem';
