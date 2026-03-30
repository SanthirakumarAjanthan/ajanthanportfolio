/* ============================================================
   Ajanthan Santhirakumar – Portfolio
   Main JavaScript
   ============================================================ */

'use strict';

/* ---------- Typed Text Effect ---------- */
const typedEl = document.getElementById('typedText');
const titles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'Backend Developer',
  'LMS Developer',
  'Problem Solver'
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer = null;

function type() {
  const current = titles[titleIndex];

  if (isDeleting) {
    charIndex--;
    typedEl.textContent = current.substring(0, charIndex);
  } else {
    charIndex++;
    typedEl.textContent = current.substring(0, charIndex);
  }

  let speed = isDeleting ? 55 : 95;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    speed = 400;
  }

  typingTimer = setTimeout(type, speed);
}

// Start after hero animation
setTimeout(type, 1000);


/* ---------- Navbar Scroll Effects ---------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const backToTop = document.getElementById('backToTop');

function onScroll() {
  const scrollY = window.scrollY;

  // Navbar style
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  if (scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }

  // Active nav link
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });

  // Scroll reveal
  revealElements();
}

window.addEventListener('scroll', onScroll, { passive: true });


/* ---------- Scroll Reveal ---------- */
function revealElements() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');
  const windowHeight = window.innerHeight;

  reveals.forEach((el, index) => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      // Stagger siblings
      const parent = el.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.reveal'));
      const sibIdx = siblings.indexOf(el);
      setTimeout(() => {
        el.classList.add('visible');
      }, sibIdx * 100);
    }
  });
}

// Initial check
window.addEventListener('load', () => {
  revealElements();
  onScroll();
});


/* ---------- Mobile Hamburger Menu ---------- */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const isOpen = navMenu.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  // Animate hamburger to X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu on nav link click (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});


/* ---------- Back to Top ---------- */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---------- Particle Background ---------- */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(${Math.random() > 0.5 ? '99,102,241' : '6,182,212'}, ${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: floatParticle ${Math.random() * 15 + 10}s linear infinite;
      animation-delay: -${Math.random() * 15}s;
    `;
    container.appendChild(particle);
  }

  // Inject keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%   { transform: translate(0, 0) scale(1); opacity: 0; }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.round(Math.random()*100)}px, -${Math.round(Math.random()*200 + 100)}px) scale(0.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

createParticles();


/* ---------- Smooth anchor hover effect on skill pills ---------- */
document.querySelectorAll('.skill-pill').forEach(pill => {
  pill.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.2s cubic-bezier(.34,1.56,.64,1)';
  });
});


/* ---------- Timeline card tilt effect (subtle) ---------- */
document.querySelectorAll('.timeline-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    card.style.transform = `translateX(4px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});


/* ---------- Highlight Cards hover glow ---------- */
document.querySelectorAll('.highlight-card').forEach((card, idx) => {
  const colors = [
    'rgba(99,102,241,0.15)',
    'rgba(245,158,11,0.15)',
    'rgba(16,185,129,0.15)'
  ];

  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = `0 20px 60px ${colors[idx % colors.length]}, 0 10px 30px rgba(0,0,0,0.4)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});


/* ---------- Section entrance counter (for stats if added later) ---------- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

// Observe counter elements
const counterEls = document.querySelectorAll('[data-target]');
if (counterEls.length) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => counterObserver.observe(el));
}


/* ---------- Copy email on click ---------- */
const emailLinks = document.querySelectorAll('[href^="mailto"]');
emailLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Optional: visual feedback
    const original = link.textContent;
    if (link.classList.contains('contact-value')) {
      link.style.color = 'var(--success)';
      setTimeout(() => { link.style.color = ''; }, 1500);
    }
  });
});


/* ---------- Keyboard Navigation ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});


/* ---------- Performance: Preload visible images ---------- */
window.addEventListener('load', () => {
  // Slight scroll to trigger initial reveal check
  setTimeout(revealElements, 200);
});
