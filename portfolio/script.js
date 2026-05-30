/* ================================================
   SCRIPT.JS — Maximum Animation Edition
   ================================================ */

// ===========================
// CUSTOM CURSOR
// ===========================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursor() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .project-card, .highlight-card, .contact-link, .skill-bubble').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; cursorFollower.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; cursorFollower.style.opacity = '1'; });

// ===========================
// CLICK RIPPLE ON BODY
// ===========================
document.addEventListener('click', (e) => {
  const ripple = document.createElement('div');
  ripple.style.cssText = `
    position:fixed; left:${e.clientX}px; top:${e.clientY}px;
    width:6px; height:6px; border-radius:50%;
    background: rgba(229,62,62,0.6);
    transform:translate(-50%,-50%) scale(1);
    animation: ripple-out 0.6s ease-out forwards;
    pointer-events:none; z-index:9998;
  `;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple-out {
    to { transform: translate(-50%,-50%) scale(18); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ===========================
// PROGRESS BAR
// ===========================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position:fixed; top:0; left:0; height:2px; width:0%;
  background: linear-gradient(90deg, #e53e3e, #ff6b6b, #ff8e53);
  z-index:10001; transition: width 0.1s; box-shadow: 0 0 10px rgba(229,62,62,0.6);
`;
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / total * 100) + '%';
});

// ===========================
// NAV SCROLL
// ===========================
const nav = document.getElementById('nav');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ===========================
// MOBILE MENU
// ===========================
const hamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ===========================
// TYPED TEXT
// ===========================
const typedEl = document.getElementById('typedText');
const phrases = ['Machine Learning Engineer','DevOps & Cloud Architect','Full Stack Developer','Deep Learning Researcher','Problem Solver'];
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typeLoop() {
  const phrase = phrases[phraseIdx];
  if (!isDeleting) {
    typedEl.textContent = phrase.substring(0, ++charIdx);
    if (charIdx === phrase.length) { isDeleting = true; setTimeout(typeLoop, 2200); return; }
    setTimeout(typeLoop, 75);
  } else {
    typedEl.textContent = phrase.substring(0, --charIdx);
    if (charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; setTimeout(typeLoop, 350); return; }
    setTimeout(typeLoop, 35);
  }
}
typeLoop();

// ===========================
// HERO PARTICLES (Crimson)
// ===========================
const canvas = document.getElementById('heroParticles');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: -999, y: -999 };

document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }

function createParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 14000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.55 + 0.1
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(229, 62, 62, ${(1 - dist / 130) * 0.18})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  particles.forEach(p => {
    // Mouse repulsion — particles flee from cursor
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 100) {
      const force = (100 - dist) / 100;
      p.vx += (dx / dist) * force * 0.8;
      p.vy += (dy / dist) * force * 0.8;
    }

    // Speed cap
    const speed = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
    if (speed > 2) { p.vx = (p.vx/speed)*2; p.vy = (p.vy/speed)*2; }

    // Dampen
    p.vx *= 0.99; p.vy *= 0.99;

    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    // Draw with glow
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.shadowBlur = 6;
    ctx.shadowColor = `rgba(229,62,62,0.8)`;
    ctx.fillStyle = `rgba(229, 62, 62, ${p.opacity})`;
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas(); createParticles(); drawParticles();
window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

// ===========================
// HERO MOUSE PARALLAX (deep)
// ===========================
const heroContent = document.querySelector('.hero-content');
const heroPhoto = document.querySelector('.hero-photo-wrap');
const orbs = document.querySelectorAll('.hero-orb');

document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  // Content moves gently opposite direction
  if (heroContent) {
    heroContent.style.transform = `translate(${dx * -10}px, ${dy * -6}px)`;
  }
  // Photo moves more — creates depth
  if (heroPhoto) {
    heroPhoto.style.transform = `translate(${dx * 16}px, ${dy * 10}px)`;
  }
  // Orbs each move at different speeds
  orbs.forEach((orb, i) => {
    const f = (i + 1) * 18;
    orb.style.transform = `translate(${dx * f}px, ${dy * f * 0.7}px)`;
  });
});

// ===========================
// MAGNETIC BUTTONS
// ===========================
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px) translateY(-3px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s';
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform 0.1s, box-shadow 0.1s';
  });
});

// ===========================
// PROJECT CARD 3D TILT
// ===========================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -10;
    const rotY = ((x - cx) / cx) * 10;
    card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'transform 0.08s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
  });
});

// ===========================
// COUNTER ANIMATION
// ===========================
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const isDecimal = target % 1 !== 0;
  const duration = 2200;
  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    // Elastic ease out
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = target * ease;
    el.textContent = (isDecimal ? current.toFixed(2) : Math.round(current)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = (isDecimal ? target.toFixed(2) : target) + suffix;
  }
  requestAnimationFrame(step);
}

// ===========================
// SCROLL REVEAL — Spring
// ===========================
const revealEls = document.querySelectorAll('.section-header, .about-grid, .timeline-item, .project-card, .skill-category, .edu-card, .contact-layout, .cert-card, .highlight-card');

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  const siblings = [...el.parentElement.querySelectorAll('.reveal')];
  const idx = siblings.indexOf(el);
  if (idx > 0 && idx < 4) el.classList.add(`reveal-delay-${idx}`);
});

const skillFills = document.querySelectorAll('.skill-fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => observer.observe(el));

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('animated'); skillObserver.unobserve(entry.target); }
  });
}, { threshold: 0.3 });
skillFills.forEach(el => skillObserver.observe(el));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.hero-stat-num').forEach(el => counterObserver.observe(el));

// ===========================
// SMOOTH NAV SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ===========================
// EDUCATION SCORE ANIMATION
// ===========================
const scoreObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.strokeDashoffset = entry.target.style.strokeDashoffset;
      scoreObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.score-fill').forEach(el => scoreObserver.observe(el));

// ===========================
// SECTION TITLE CHAR SPLIT
// ===========================
document.querySelectorAll('.section-title').forEach(title => {
  const text = title.textContent;
  title.innerHTML = text.split('').map((char, i) =>
    `<span style="display:inline-block;opacity:0;transform:translateY(20px);transition:opacity 0.4s ${i*0.03}s ease,transform 0.4s ${i*0.03}s cubic-bezier(0.16,1,0.3,1)">${char === ' ' ? '&nbsp;' : char}</span>`
  ).join('');

  const titleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('span').forEach(span => {
          span.style.opacity = '1';
          span.style.transform = 'translateY(0)';
        });
        titleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  titleObserver.observe(title);
});
