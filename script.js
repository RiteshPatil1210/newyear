/* ============================================================
   MIDNIGHT MEMORIES — PERSONAL CUSTOMIZATION
   Change the values in this section to make the site yours.
   Add photos to assets/photos/ and use their filenames below.
   ============================================================ */
const CUSTOM = {
  herName: "My Favourite Person- Sam ",
  myName: "With love from - Ritesh",
  greeting: "Happy New Year 2027",
  letter: "Another year is beginning, and I don't know everything that the future holds. But I hope we continue creating beautiful memories, sharing laughter, supporting each other and appreciating the little moments. Thank you for being a special part of my life. Here's to another year of unforgettable memories.",
  secret: "No matter how many pages the year has, I hope we find a thousand little reasons to smile. ❤️",
  videoFile: "memories.mp4",
  musicFile: "background.mp3",
  photos: [
    { file: "photo01.jpg", caption: "The day I asked you again", date: "A moment close to my heart", alt: "A proposal moment with a rose" },
    { file: "photo02.jpg", caption: "A beautiful day together", date: "Dressed up, smiling, remembering", alt: "The couple together in traditional outfits" },
    { file: "photo03.jpg", caption: "Our little selfie moment", date: "Just us", alt: "A close-up selfie of the couple" },
    { file: "photo04.jpg", caption: "college-time memories", date: "A frame from our younger days", alt: "The couple together in school uniforms" },
    { file: "photo05.jpg", caption: "A quiet moment with you", date: "One to keep forever", alt: "The couple sitting close together" }
  ],
  timeline: [
    { title: "The beginning", date: "CHAPTER 01", text: "Our story began with that first meeting at the library. What started as a simple moment slowly became a memory I hold close. Even when misunderstandings came between us, we found our way back through honest conversations, patience and the willingness to understand each other. We cleared the confusion, listened to what was left unsaid, and gave our connection the chance to be understood. That beginning will always mean something special to me.", photo: "photos01.jpg" },
    { title: "The day I proposed to you again", date: "CHAPTER 02", text: "One moment I will always remember is the day I proposed to you again. It was my way of saying that, even after everything, my feelings still mattered and I wanted you to know how special you are to me. Some moments are not just remembered — they stay quietly close to the heart.", photo: "photos02.jpg" },
    { title: "The funniest moments", date: "CHAPTER 03", text: "The silly conversations, inside jokes and laughter that only we understand.", photo: "photos03.jpg" },
    { title: "Our favourite photographs", date: "CHAPTER 04", text: "A frame can hold a place, a feeling and a whole little world.", photo: "photos04.jpg" },
    { title: "The unforgettable days", date: "CHAPTER 05", text: "Some days stay with us long after they pass. These photographs hold a few of those moments — the smiles, the closeness and the memories I would happily relive.", photo: "photos05.jpg" }
  ],
  littleThings: [
    { title: "Your smile", icon: "✧", message: "The kind of smile that can make an ordinary day feel a little brighter." },
    { title: "Silly conversations", icon: "☾", message: "The random talks, unexpected laughs and things that make sense only to us." },
    { title: "The little things", icon: "♡", message: "The details you may not even notice, but that make a moment special." },
    { title: "Our memories", icon: "✦", message: "Every photograph holds a feeling I never want to lose." },
    { title: "You, being you", icon: "∞", message: "Thank you for making ordinary days feel like something worth remembering." }
  ]
};
/* ====================== END CUSTOMIZATION ====================== */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 650));
document.body.classList.add('locked');
$('#openSurprise').addEventListener('click', () => {
  $('#intro').classList.add('leaving');
  document.body.classList.remove('locked');
  setTimeout(() => $('#home').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }), 250);
  $('#intro').style.transition = 'opacity .9s, transform .9s';
  $('#intro').style.opacity = '0';
  setTimeout(() => { $('#intro').style.display = 'none'; }, 950);
});

const grid = $('#photoGrid');
CUSTOM.photos.forEach((photo, index) => {
  const card = document.createElement('article');
  card.className = 'photo-card';
  card.style.setProperty('--tilt', `${[-2.2, 1.8, -1.2, 2.1, -1.7, 1.1][index % 6]}deg`);
  const img = document.createElement('img');
  img.src = `assets/photos/${photo.file}`; img.alt = photo.alt; img.loading = 'lazy';
  img.onerror = () => { img.replaceWith(makePlaceholder(photo.caption, photo.file)); };
  const title = document.createElement('strong'); title.textContent = photo.caption;
  const date = document.createElement('small'); date.textContent = photo.date;
  card.append(img, title, date);
  card.addEventListener('click', () => openLightbox(index));
  grid.append(card);
});
function makePlaceholder(caption, file) {
  const el = document.createElement('div'); el.className = 'photo-placeholder';
  el.innerHTML = `<span>${escapeHTML(caption)}<br><small style="font:9px var(--sans);letter-spacing:1px">${escapeHTML(file)}</small></span>`;
  return el;
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

const timeline = $('#timeline');
CUSTOM.timeline.forEach((item, i) => {
  const article = document.createElement('article'); article.className = 'memory-item';
  const num = document.createElement('span'); num.className = 'memory-number'; num.textContent = item.date;
  const h = document.createElement('h3'); h.textContent = item.title;
  const p = document.createElement('p'); p.textContent = item.text;
  const img = document.createElement('img'); img.className = 'memory-image'; img.src = `assets/photos/${item.photo}`; img.alt = item.title; img.loading = 'lazy';
  img.onerror = () => { img.replaceWith(makePlaceholder(item.title, item.photo)); };
  article.append(num, h, p, img); timeline.append(article);
});
const things = $('#thingsGrid');
CUSTOM.littleThings.forEach(item => {
  const card = document.createElement('button'); card.className = 'thing-card'; card.type = 'button';
  const icon = document.createElement('span'); icon.className = 'thing-icon'; icon.textContent = item.icon;
  const title = document.createElement('strong'); title.textContent = item.title;
  const msg = document.createElement('p'); msg.textContent = item.message;
  card.append(icon, title, msg); card.addEventListener('click', () => card.classList.toggle('active')); things.append(card);
});

const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), { threshold: .16 });
$$('.memory-item').forEach(el => observer.observe(el));

let currentPhoto = 0;
function openLightbox(index) {
  currentPhoto = index; updateLightbox(); $('#lightbox').classList.add('open'); $('#lightbox').setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked'); heartBurst(window.innerWidth / 2, window.innerHeight / 2);
}
function updateLightbox() {
  const p = CUSTOM.photos[currentPhoto], img = $('#lightboxImage');
  img.src = `assets/photos/${p.file}`; img.alt = p.alt;
  img.onerror = () => { img.removeAttribute('src'); img.alt = `Add ${p.file} to assets/photos`; };
  $('#lightboxTitle').textContent = p.caption; $('#lightboxDate').textContent = p.date;
}
function closeLightbox() { $('#lightbox').classList.remove('open'); $('#lightbox').setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); }
$('#lightboxClose').onclick = closeLightbox;
$('#lightbox').addEventListener('click', e => { if (e.target === $('#lightbox')) closeLightbox(); });
$('#lightboxPrev').onclick = () => { currentPhoto = (currentPhoto - 1 + CUSTOM.photos.length) % CUSTOM.photos.length; updateLightbox(); };
$('#lightboxNext').onclick = () => { currentPhoto = (currentPhoto + 1) % CUSTOM.photos.length; updateLightbox(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); if ($('#lightbox').classList.contains('open') && e.key === 'ArrowRight') $('#lightboxNext').click(); if ($('#lightbox').classList.contains('open') && e.key === 'ArrowLeft') $('#lightboxPrev').click(); });

const envelope = $('#envelope');
let letterOpened = false;
envelope.addEventListener('click', () => {
  if (letterOpened) return; letterOpened = true; envelope.classList.add('opened'); $('#envelopeCaption').textContent = 'A LITTLE NOTE FROM ME';
  const target = $('#typedLetter'), message = CUSTOM.letter; let i = 0;
  const type = () => { if (i < message.length) { target.textContent += message.charAt(i++); setTimeout(type, reducedMotion ? 0 : 24); } };
  setTimeout(type, reducedMotion ? 0 : 700);
});

const video = $('#memoryVideo');
$('#videoSource').src = `assets/videos/${CUSTOM.videoFile}`;
video.load();
const cover = $('#videoCover'), play = $('#videoPlay');
function toggleVideo() { if (video.paused) { video.play().then(() => { cover.classList.add('hidden'); play.textContent = 'Ⅱ'; }).catch(() => { cover.classList.remove('hidden'); }); } else { video.pause(); play.textContent = '▶'; cover.classList.remove('hidden'); } }
play.onclick = toggleVideo; cover.onclick = toggleVideo;
video.addEventListener('play', () => { cover.classList.add('hidden'); play.textContent = 'Ⅱ'; });
video.addEventListener('pause', () => { play.textContent = '▶'; });
video.addEventListener('ended', () => { cover.classList.remove('hidden'); });
video.addEventListener('timeupdate', () => { $('#videoStatus').textContent = `OUR MOVIE · ${formatTime(video.currentTime)} / ${formatTime(video.duration || 0)}`; });
function formatTime(t) { return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`; }
$('#videoFullscreen').onclick = () => { if (video.requestFullscreen) video.requestFullscreen(); else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen(); };

const audio = $('#backgroundMusic'); $('#musicSource').src = `assets/music/${CUSTOM.musicFile}`; audio.load();
$('#musicToggle').addEventListener('click', async () => {
  if (audio.paused) { try { await audio.play(); $('#musicToggle').querySelector('.music-label').textContent = 'Sound on'; $('#musicToggle').setAttribute('aria-label', 'Pause background music'); } catch (e) { $('#musicToggle').querySelector('.music-label').textContent = 'Add music'; } }
  else { audio.pause(); $('#musicToggle').querySelector('.music-label').textContent = 'Sound off'; $('#musicToggle').setAttribute('aria-label', 'Play background music'); }
});

$('#secretButton').onclick = () => { $('#secretMessage').classList.toggle('show'); if ($('#secretMessage').classList.contains('show')) $('#secretMessage').textContent = CUSTOM.secret; fireworkBurst(); };
$('#wish').textContent = 'It would be to make another 365 beautiful memories with you.';
const fireworks = $('#fireworks');
function fireworkBurst() {
  if (reducedMotion) return;
  for (let burst = 0; burst < 4; burst++) {
    const x = 15 + Math.random() * 70, y = 15 + Math.random() * 55;
    for (let i = 0; i < 22; i++) { const s = document.createElement('i'); s.className = 'spark'; s.style.left = x + '%'; s.style.top = y + '%'; const a = Math.PI * 2 * i / 22, r = 35 + Math.random() * 65; s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px'); fireworks.append(s); setTimeout(() => s.remove(), 1900); }
  }
}
let fireworkTimer; const finalObserver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fireworkBurst(); fireworkTimer = setInterval(fireworkBurst, 2600); finalObserver.disconnect(); } }), { threshold: .4 }); finalObserver.observe($('#final'));

function heartBurst(x, y) {
  if (reducedMotion) return;
  for (let i = 0; i < 7; i++) { const h = document.createElement('span'); h.textContent = '♥'; h.style.cssText = `position:fixed;z-index:250;left:${x}px;top:${y}px;color:#d9a0a8;pointer-events:none;font-size:${12 + Math.random() * 13}px;transition:transform 1s,opacity 1s;`; document.body.append(h); requestAnimationFrame(() => { h.style.transform = `translate(${(Math.random() - .5) * 130}px,${-50 - Math.random() * 100}px) rotate(${Math.random() * 50 - 25}deg)`; h.style.opacity = '0'; }); setTimeout(() => h.remove(), 1100); }
}
document.addEventListener('click', e => { if (e.target.closest('.photo-card')) heartBurst(e.clientX, e.clientY); });

const nav = $('#nav'), navLinks = $('#navLinks'), menuToggle = $('#menuToggle'), backTop = $('#backTop');
menuToggle.onclick = () => { const open = navLinks.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); };
$$('.nav-links a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  nav.classList.toggle('scrolled', scrollY > 40); backTop.classList.toggle('show', scrollY > 650);
}, { passive: true });
backTop.onclick = () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });

const cursor = $('#cursorDot');
if (matchMedia('(hover:hover) and (pointer:fine)').matches) { window.addEventListener('mousemove', e => { cursor.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 3}px)`; }, { passive: true }); }

function initStars() {
  const canvas = $('#starCanvas'), ctx = canvas.getContext('2d'); let w, h, stars = [];
  function resize() { w = canvas.width = innerWidth * devicePixelRatio; h = canvas.height = innerHeight * devicePixelRatio; canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px'; stars = Array.from({ length: Math.min(150, Math.floor(innerWidth / 7)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.5 + .25, a: Math.random(), v: Math.random() * .008 + .002 })); }
  function draw() { ctx.clearRect(0, 0, w, h); stars.forEach(s => { s.a += s.v; if (s.a > 1 || s.a < .15) s.v *= -1; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * devicePixelRatio, 0, Math.PI * 2); ctx.fillStyle = `rgba(232,211,202,${s.a})`; ctx.fill(); }); if (!reducedMotion) requestAnimationFrame(draw); }
  resize(); draw(); window.addEventListener('resize', resize);
}
initStars();
