document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Gallery data ---------- */
const GALLERY = [
  { src: 'assets/img/cerimonia-1.jpg', cat: 'cerimonia', label: 'Cerimônia', w: 1350, h: 1800 },
  { src: 'assets/img/detalhe-buque.jpg', cat: 'detalhes', label: 'Detalhes', w: 1500, h: 2000 },
  { src: 'assets/img/doces-2.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/ambientado-1.jpg', cat: 'ambientado', label: 'Ambientação', w: 1799, h: 1800 },
  { src: 'assets/img/festa-2.jpg', cat: 'festa', label: 'Festa', w: 1321, h: 1800 },
  { src: 'assets/img/detalhe-bolo.jpg', cat: 'detalhes', label: 'Detalhes', w: 1500, h: 2000 },
  { src: 'assets/img/convidados-1.jpg', cat: 'convidados', label: 'Convidados', w: 1350, h: 1800 },
  { src: 'assets/img/bar-3.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/lembrancinhas-1.jpg', cat: 'detalhes', label: 'Detalhes', w: 1398, h: 1800 },
  { src: 'assets/img/cerimonia-2.jpg', cat: 'cerimonia', label: 'Cerimônia', w: 1350, h: 1800 },
  { src: 'assets/img/festa-1.jpg', cat: 'festa', label: 'Festa', w: 1350, h: 1800 },
  { src: 'assets/img/externo-1.jpg', cat: 'ambientado', label: 'Ambientação', w: 1350, h: 1800 },
  { src: 'assets/img/quitutes-1.jpg', cat: 'detalhes', label: 'Detalhes', w: 1438, h: 1438 },
  { src: 'assets/img/convidados-2.jpg', cat: 'convidados', label: 'Convidados', w: 1800, h: 1800 },
  { src: 'assets/img/doces-1.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/bar-2.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/ambientado-3.jpg', cat: 'ambientado', label: 'Ambientação', w: 1502, h: 1800 },
  { src: 'assets/img/festa-3.jpg', cat: 'festa', label: 'Festa', w: 1350, h: 1800 },
  { src: 'assets/img/cerimonia-4.jpg', cat: 'cerimonia', label: 'Cerimônia', w: 1350, h: 1800 },
  { src: 'assets/img/externo-3.jpg', cat: 'ambientado', label: 'Ambientação', w: 1350, h: 1800 },
  { src: 'assets/img/lembrancinhas-2.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/convidados-3.jpg', cat: 'convidados', label: 'Convidados', w: 1350, h: 1800 },
  { src: 'assets/img/doces-3.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/quitutes-2.jpg', cat: 'detalhes', label: 'Detalhes', w: 1350, h: 1800 },
  { src: 'assets/img/festa-4b.jpg', cat: 'festa', label: 'Festa', w: 1188, h: 1584 },
];

const galleryEl = document.getElementById('gallery');
GALLERY.forEach((item, i) => {
  const fig = document.createElement('div');
  fig.className = 'gallery-item';
  fig.dataset.cat = item.cat;
  fig.innerHTML = `<img src="${item.src}" alt="${item.label}, casamento" width="${item.w}" height="${item.h}" loading="lazy"><span class="tag">${item.label}</span>`;
  fig.addEventListener('click', () => openLightbox(i));
  galleryEl.appendChild(fig);
});

/* ---------- Filters ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = () => Array.from(galleryEl.querySelectorAll('.gallery-item'));

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    galleryItems().forEach(el => {
      const show = f === 'all' || el.dataset.cat === f;
      el.classList.toggle('hidden-item', !show);
    });
    requestAnimationFrame(revealVisible);
    fillGrids();
  });
});

/* ---------- Reveal on scroll ---------- */
const revealables = document.querySelectorAll('.reveal, .gallery-item');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealables.forEach(el => io.observe(el));

function revealVisible() {
  galleryItems().forEach(el => {
    if (!el.classList.contains('hidden-item')) io.observe(el);
  });
}

/* ---------- Header scroll state ---------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
let currentIndex = 0;

function visibleIndices() {
  const activeCat = document.querySelector('.filter-btn.active').dataset.filter;
  return GALLERY.map((item, i) => i).filter(i => activeCat === 'all' || GALLERY[i].cat === activeCat);
}

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = GALLERY[index].src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function stepLightbox(dir) {
  const idxs = visibleIndices();
  let pos = idxs.indexOf(currentIndex);
  pos = (pos + dir + idxs.length) % idxs.length;
  currentIndex = idxs[pos];
  lightboxImg.src = GALLERY[currentIndex].src;
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

/* ---------- Video hover play + modal ---------- */
document.querySelectorAll('.video-card').forEach(card => {
  const vid = card.querySelector('video');
  card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
  card.addEventListener('click', () => openVideoModal(card.dataset.video));
});

const videoModal = document.getElementById('videoModal');
const videoModalPlayer = document.getElementById('videoModalPlayer');
function openVideoModal(src) {
  videoModalPlayer.src = src;
  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  videoModalPlayer.play().catch(() => {});
}
function closeVideoModal() {
  videoModal.classList.remove('open');
  videoModalPlayer.pause();
  videoModalPlayer.removeAttribute('src');
  videoModalPlayer.load();
  document.body.style.overflow = '';
}
document.getElementById('videoModalClose').addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('open')) closeVideoModal();
});

/* ---------- Fotos recolhidas ("ver todas") ---------- */
document.querySelectorAll('.more-btn').forEach(btn => {
  const wrap = btn.parentElement.previousElementSibling;
  const openLabel = btn.textContent;
  btn.addEventListener('click', () => {
    const collapsed = wrap.classList.toggle('collapsed');
    btn.textContent = collapsed ? openLabel : 'Mostrar menos';
    btn.setAttribute('aria-expanded', String(!collapsed));
    if (collapsed) btn.closest('.niche-block').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ---------- Capítulo ativo no índice ---------- */
const chapterLinks = document.querySelectorAll('.chapter-nav a');
const chapterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    chapterLinks.forEach(a => {
      const on = a.getAttribute('href') === '#' + entry.target.id;
      a.classList.toggle('active', on);
      if (on) a.parentElement.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('.niche-block[id]').forEach(el => chapterIO.observe(el));

/* ---------- Grades sem buraco ---------- */
function fillGrid(grid, sel) {
  const items = Array.from(grid.querySelectorAll(sel)).filter(el => !el.classList.contains('hidden-item'));
  grid.querySelectorAll(sel).forEach(el => el.classList.remove('wide', 'big'));
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const colW = (grid.clientWidth - (cols - 1) * parseFloat(getComputedStyle(grid).columnGap)) / cols;
  grid.style.setProperty('--row', Math.round(colW * 1.25) + 'px');
  // no celular (2 colunas) a foto destacada ocupa 2x2 e continua vertical, sem cortar demais
  const big = cols === 2;
  let extra = (cols - items.length % cols) % cols;
  if (big && extra) extra = 1;
  // fotos de detalhe e ambientação aguentam melhor o formato largo; pessoas ficam por último
  const pref = el => (['detalhes', 'ambientado'].includes(el.dataset.cat) || el.dataset.wideOk) ? 0 : 1;
  const order = items.map((el, i) => [pref(el), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const picked = [];
  for (const [, i] of order) {
    if (extra === 0) break;
    if (picked.some(p => Math.abs(p - i) < 3)) continue;
    picked.push(i); extra--;
  }
  for (const [, i] of order) { if (extra === 0) break; if (!picked.includes(i)) { picked.push(i); extra--; } }
  picked.forEach(i => items[i].classList.add('wide', ...(big ? ['big'] : [])));
}
function fillGrids() {
  fillGrid(galleryEl, '.gallery-item');
  const og = document.getElementById('outrosGrid');
  if (og) fillGrid(og, '.outros-item');
}
document.querySelectorAll('.video-grid').forEach(g => g.style.setProperty('--n', g.querySelectorAll('.video-card').length));
fillGrids();
window.addEventListener('resize', fillGrids);
