// Konfigurasi Tailwind CSS
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        sand: '#F2E8DF',
        blush: '#EBD9D3',
        rose: '#8E625B',
        charcoal: '#2E2A28',
        muted: '#6F6662',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
};

// 0. Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden-loader'), 800);
  }
});

// 1. Nama Tamu dari URL (?to=Nama+Tamu)
const params = new URLSearchParams(window.location.search);
const guestParam = params.get('to');
if (guestParam) document.getElementById('guest-name').textContent = guestParam;

// 2. Buka Undangan
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');

function openInvitation() {
  const cover = document.getElementById('cover');
  const mainContent = document.getElementById('main-content');

  mainContent.classList.remove('hidden');
  musicBtn.classList.remove('hidden');
  bgMusic.play().catch(() => {});

  cover.classList.add('slide-up');
  setTimeout(() => { cover.style.display = 'none'; }, 750);

  initScrollReveal();
  initHeroSlideshow();
  initGallerySlideshow();
}

// 3. Scroll Reveal
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    },
    { threshold: 0.1 }
  );
  elements.forEach((el) => observer.observe(el));
}

// 4. Hero Slideshow
let heroIndex = 0, heroTimer;
function initHeroSlideshow() {
  const slides = document.querySelectorAll('#hero-slider .hero-slide');
  if (slides.length <= 1) return;
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    slides[heroIndex].classList.remove('active');
    heroIndex = (heroIndex + 1) % slides.length;
    slides[heroIndex].classList.add('active');
  }, 3200);
}

// 5. Galeri Slideshow + Thumbnail Strip
let galleryIndex = 0, galleryTimer;
function initGallerySlideshow() {
  const slides = document.querySelectorAll('#gallery-main .gallery-main-slide');
  const thumbs = document.querySelectorAll('#gallery-thumbs .gallery-thumb');
  if (!slides.length) return;

  clearInterval(galleryTimer);
  galleryTimer = setInterval(() => {
    setGallerySlide((galleryIndex + 1) % slides.length);
  }, 2600);

  thumbs.forEach((thumb, idx) => {
    thumb.onclick = () => {
      setGallerySlide(idx);
      clearInterval(galleryTimer);
      galleryTimer = setInterval(() => {
        setGallerySlide((galleryIndex + 1) % slides.length);
      }, 2600);
    };
  });
}

function setGallerySlide(index) {
  const slides = document.querySelectorAll('#gallery-main .gallery-main-slide');
  const thumbs = document.querySelectorAll('#gallery-thumbs .gallery-thumb');
  const thumbWrap = document.getElementById('gallery-thumbs');
  if (!slides.length) return;

  slides[galleryIndex].classList.remove('active');
  if (thumbs[galleryIndex]) thumbs[galleryIndex].classList.remove('active');

  galleryIndex = index;

  slides[galleryIndex].classList.add('active');
  if (thumbs[galleryIndex]) {
    thumbs[galleryIndex].classList.add('active');
    if (thumbWrap) {
      const targetLeft = thumbs[galleryIndex].offsetLeft - thumbWrap.clientWidth / 2 + thumbs[galleryIndex].clientWidth / 2;
      thumbWrap.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  }
}

// 6. Musik
function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
    musicIcon.classList.add('spin-slow');
  } else {
    bgMusic.pause();
    musicIcon.classList.remove('spin-slow');
  }
}

// 7. Countdown
const targetDate = new Date('2027-01-23T10:00:00+07:00').getTime();
function updateCountdown() {
  const distance = targetDate - new Date().getTime();
  if (distance <= 0) {
    document.getElementById('countdown').innerHTML =
      '<p class="col-span-4 font-serif text-xl text-rose">Acara telah berlangsung</p>';
    return;
  }
  document.getElementById('days').textContent = String(Math.floor(distance / 86400000)).padStart(2, '0');
  document.getElementById('hours').textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, '0');
  document.getElementById('minutes').textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, '0');
  document.getElementById('seconds').textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// 8. Salin Nomor
function copyText(elementId, btn) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.textContent;
    btn.textContent = 'Tersalin!';
    setTimeout(() => (btn.textContent = original), 2000);
  });
}

// 9. Lightbox
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.remove('hidden');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// 10. RSVP
const wishListEl = document.getElementById('wish-list');
let wishes = JSON.parse(localStorage.getItem('meilan_olwin_wishes')) || [];

function renderWishes() {
  wishListEl.innerHTML = wishes
    .map(
      (w) => `
      <div class="glass-card rounded-xl p-4">
        <div class="flex items-center justify-between mb-1">
          <p class="text-xs font-semibold text-charcoal">${w.name}</p>
          <span class="text-[10px] px-2.5 py-0.5 rounded-full bg-blush text-rose">${w.status}</span>
        </div>
        <p class="text-xs text-muted leading-relaxed">${w.message}</p>
      </div>
    `
    )
    .join('');
}
function submitWish(e) {
  e.preventDefault();
  const name = document.getElementById('wish-name').value.trim();
  const status = document.getElementById('wish-status').value;
  const message = document.getElementById('wish-message').value.trim();
  wishes.unshift({ name, status, message });
  localStorage.setItem('meilan_olwin_wishes', JSON.stringify(wishes));
  renderWishes();
  e.target.reset();
}
renderWishes();