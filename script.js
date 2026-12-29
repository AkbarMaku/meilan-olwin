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

// 1. Ambil Nama Tamu dari URL (?to=Nama+Tamu)
const params = new URLSearchParams(window.location.search);
const guestParam = params.get('to');
if (guestParam) {
  document.getElementById('guest-name').textContent = guestParam;
}

// 2. Buka Undangan (Slide-Up Cover) + Putar Musik + Jalankan Scroll Reveal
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
  setTimeout(() => {
    cover.style.display = 'none';
  }, 750);

  initScrollReveal();
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
    musicIcon.classList.add('spin-slow');
  } else {
    bgMusic.pause();
    musicIcon.classList.remove('spin-slow');
  }
}

// 3. Countdown menuju 23 Januari 2027 pukul 10:00 WIB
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

// 4. Salin Nomor Rekening
function copyText(elementId, btn) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.textContent;
    btn.textContent = 'Tersalin!';
    setTimeout(() => (btn.textContent = original), 2000);
  });
}

// 5. Lightbox Galeri
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// 6. RSVP & Ucapan (Simpan sementara di LocalStorage)
const wishListEl = document.getElementById('wish-list');
let wishes = JSON.parse(localStorage.getItem('meilan_olwin_wishes')) || [
  {
    name: 'Rina & Keluarga',
    status: 'Hadir',
    message: 'Selamat menempuh hidup baru Meilan & Olwin, semoga langgeng selalu!',
  },
];

function renderWishes() {
  wishListEl.innerHTML = wishes
    .map(
      (w) => `
      <div class="bg-ivory border border-rose/15 rounded-xl p-4">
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