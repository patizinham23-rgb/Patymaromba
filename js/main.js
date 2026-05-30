/* =============================================
   MANSÃO MAROMBA — main.js
   All interactions & microanimations
   ============================================= */

'use strict';

// ── NAVBAR SCROLL ─────────────────────────────
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
};
window.addEventListener('scroll', onScroll, { passive: true });

// ── MOBILE MENU ───────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');
hamburger?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('navbar__nav--open');
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on link click
navMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('navbar__nav--open');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// ── SMOOTH SCROLL ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight + 16 : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── INTERSECTION OBSERVER (reveal animations) ─
const revealEls = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.2,0.9,0.2,1)';
  revealObserver.observe(el);
});

// ── COUNT-UP ANIMATION ─────────────────────────
const countEls = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.dataset.suffix || (target >= 1000 ? '+' : '');
    const duration = 1600;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
      if (current >= target) clearInterval(timer);
    }, step);
    countObserver.unobserve(el);
  });
}, { threshold: 0.4 });

countEls.forEach(el => {
  if (parseInt(el.dataset.count) >= 1000) el.dataset.suffix = '+';
  countObserver.observe(el);
});

// ── BUTTON RIPPLE ─────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('pointerdown', function (e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.2);
      width:120px;height:120px;
      margin:-60px 0 0 -60px;
      left:${e.offsetX}px;top:${e.offsetY}px;
      animation:rippleAnim 0.6s linear forwards;
      pointer-events:none;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Inject ripple keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleAnim {
    from { transform:scale(0); opacity:0.5; }
    to   { transform:scale(4); opacity:0; }
  }
`;
document.head.appendChild(style);

// ── FORM SUBMIT ───────────────────────────────
const form    = document.getElementById('subscribeForm');
const formMsg = document.getElementById('formMsg');
const submitBtn = document.getElementById('subscribeBtn');

form?.addEventListener('submit', function (e) {
  e.preventDefault();
  const name  = document.getElementById('fieldName')?.value.trim();
  const email = document.getElementById('fieldEmail')?.value.trim();
  const plan  = document.getElementById('fieldPlan')?.value;

  if (!name) {
    showFormMsg('Por favor, informe seu nome.', 'error');
    return;
  }
  if (!email || !email.includes('@')) {
    showFormMsg('Digite um e-mail válido.', 'error');
    return;
  }
  if (!plan) {
    showFormMsg('Escolha um plano para continuar.', 'error');
    return;
  }

  // Simulate async submit
  submitBtn.textContent = 'Enviando…';
  submitBtn.disabled = true;
  setTimeout(() => {
    showFormMsg(`🎉 Incrível, ${name}! Você receberá os detalhes do plano em breve.`, 'success');
    form.reset();
    submitBtn.textContent = 'Quero assinar agora →';
    submitBtn.disabled = false;
  }, 1200);
});

function showFormMsg(msg, type) {
  formMsg.textContent = msg;
  formMsg.className = `form__message form__message--${type}`;
}

// ── HERO CAN TILT ON MOUSE MOVE ────────────────
const heroCan = document.getElementById('heroCan');
const heroSection = document.getElementById('hero');

heroSection?.addEventListener('mousemove', (e) => {
  if (!heroCan || window.innerWidth < 960) return;
  const rect = heroSection.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / (rect.width / 2);
  const dy = (e.clientY - cy) / (rect.height / 2);
  heroCan.style.transform = `
    translateY(${-dy * 8}px)
    rotateY(${dx * 8}deg)
    rotateX(${-dy * 4}deg)
    rotate(${dx * 2}deg)
  `;
});

heroSection?.addEventListener('mouseleave', () => {
  if (heroCan) {
    heroCan.style.transform = 'translateY(0) rotate(-1deg)';
    heroCan.style.transition = 'transform 0.6s ease';
  }
});
