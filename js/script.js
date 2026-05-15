/* ===== SCOOPS — interaction & animation ===== */

// 1) Opening animation — hide loader after assets/animation finish
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1900);
  // trigger above-the-fold reveals
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in'));
  }, 2000);
});

// 2) Sticky header shadow
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('toTop').classList.toggle('show', window.scrollY > 400);
});

// 3) Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  nav.classList.remove('open');
}));

// 4) Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});

// 5) Scroll-triggered reveal animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal,.reveal-up,.reveal-left,.reveal-right').forEach(el => io.observe(el));

// 6) Flavor tabs (creative reshuffle animation)
const tabs = document.querySelectorAll('.tab');
const grid = document.getElementById('flavorGrid');
tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  // re-trigger card-in animation
  [...grid.children].forEach((c, i) => {
    c.style.animation = 'none';
    c.offsetHeight; // reflow
    c.style.animation = `cardIn .6s cubic-bezier(.6,.05,.2,1) ${i * 0.1}s backwards`;
  });
}));

// 7) Scroll to top
document.getElementById('toTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 8) Page-leave animation for outbound links
const overlay = document.createElement('div');
overlay.className = 'page-leave-overlay';
document.body.appendChild(overlay);

document.querySelectorAll('a[href^="http"], a[target="_blank"]').forEach(a => {
  a.addEventListener('click', (e) => {
    if (a.target === '_blank') return;
    e.preventDefault();
    overlay.classList.add('active');
    setTimeout(() => { window.location.href = a.href; }, 750);
  });
});

window.addEventListener('beforeunload', () => overlay.classList.add('active'));

// 9) Subtle parallax on hero image
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    heroImg.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// 10) Cart bounce on add
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = '#2ecc71';
    const badge = document.querySelector('.fa-bag-shopping').parentElement.querySelector('span');
    if (badge) {
      badge.textContent = parseInt(badge.textContent || '0') + 1;
      badge.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }],
        { duration: 400, easing: 'ease-out' }
      );
    }
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-bag-shopping"></i>';
      btn.style.background = '';
    }, 1400);
  });
});
