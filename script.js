/* ===== Ariel & Mana Barbershop — Interactions ===== */

// ---------- Preloader ----------
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('done');
  }, 1800);
});

// ---------- Year ----------
document.getElementById('yr').textContent = new Date().getFullYear();

// ---------- Nav scroll state ----------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ---------- Mobile menu ----------
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// ---------- Language toggle ----------
const html = document.documentElement;
const langToggle = document.getElementById('langToggle');

function applyLang(lang) {
  html.setAttribute('data-lang', lang);
  html.setAttribute('lang', lang);
  document.querySelectorAll('[data-en][data-es]').forEach((el) => {
    const txt = el.getAttribute('data-' + lang);
    if (txt !== null) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        const ph = el.getAttribute('data-ph-' + lang);
        if (ph) el.placeholder = ph;
      } else {
        el.textContent = txt;
      }
    }
  });
}

langToggle.addEventListener('click', (e) => {
  const currentLang = html.getAttribute('data-lang') || 'en';
  const target = e.target.closest('.lang-toggle__opt');
  if (target) {
    applyLang(target.dataset.lang);
  } else {
    applyLang(currentLang === 'en' ? 'es' : 'en');
  }
});

applyLang('es');

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Count-up stats ----------
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = performance.now();
      const format = (n) => target >= 1000 ? n.toLocaleString() + '+' : n.toString();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(Math.floor(eased * target));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = format(target);
      }
      requestAnimationFrame(tick);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat__num').forEach(el => statsObserver.observe(el));

// ---------- Hero parallax ----------
const heroVideo = document.querySelector('.hero__video');
const heroContent = document.querySelector('.hero__content');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    if (heroVideo) heroVideo.style.transform = `scale(1.08) translateY(${y * 0.25}px)`;
    if (heroContent) {
      heroContent.style.transform = `translateY(${y * 0.2}px)`;
      heroContent.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.8));
    }
  }
});

// ---------- Magnetic buttons ----------
document.querySelectorAll('.btn--gold').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ---------- Tilt effect on service cards ----------
document.querySelectorAll('.svc, .review').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rotX = ((y / r.height) - 0.5) * -6;
    const rotY = ((x / r.width) - 0.5) * 6;
    card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---------- Smooth anchor scroll (for browsers without CSS smooth) ----------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ---------- Gallery video mute toggle ----------
const galleryVideo = document.getElementById('galleryVideo');
const galleryMuteBtn = document.getElementById('galleryMuteBtn');
if (galleryVideo && galleryMuteBtn) {
  galleryMuteBtn.addEventListener('click', () => {
    galleryVideo.muted = !galleryVideo.muted;
    galleryMuteBtn.textContent = galleryVideo.muted ? '🔇' : '🔊';
    galleryMuteBtn.setAttribute('aria-label', galleryVideo.muted ? 'Activar sonido' : 'Silenciar');
  });
}
