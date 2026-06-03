/* ============================================================
   COPA DO MUNDO 2026 — Animations & Visual Effects
   ============================================================ */

// All animations run after DOMContentLoaded so app.js has
// already rendered the dynamic cards into the DOM.
document.addEventListener('DOMContentLoaded', () => {
  injectKeyframes();
  initScrollReveal();
  initGroupReveal();
  initTeamCardReveal();
  initTimelineReveal();
  initHeroCounters();
  initSectionTags();
  initSmoothScroll();
});

// ---------- KEYFRAMES INJECTION ----------
function injectKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    .card-appear { animation: cardFadeUp .5s ease forwards; }
    @keyframes cardFadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

// ---------- SCROLL REVEAL (.reveal-up / left / right) ----------
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => obs.observe(el));
}

// ---------- GROUP CARDS: stagger ----------
function initGroupReveal() {
  const cards = document.querySelectorAll('.group-card');
  if (!cards.length) return;

  cards.forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(24px)';
    card.dataset.idx = i;
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.idx || 0) * 60;
        entry.target.style.animationDelay = `${delay}ms`;
        entry.target.classList.add('card-appear');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  cards.forEach(card => obs.observe(card));
}

// ---------- TEAM CARDS: stagger ----------
function initTeamCardReveal() {
  const cards = document.querySelectorAll('.team-card');
  if (!cards.length) return;

  cards.forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(20px)';
    card.dataset.revealIdx = i;
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = Math.min(parseInt(entry.target.dataset.revealIdx || 0) * 30, 600);
        setTimeout(() => {
          entry.target.style.transition = 'opacity .4s ease, transform .4s ease, box-shadow .25s ease, border-color .25s ease';
          entry.target.style.opacity    = '1';
          entry.target.style.transform  = 'none';
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04 });

  cards.forEach(card => obs.observe(card));
}

// ---------- TIMELINE ITEMS ----------
function initTimelineReveal() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  items.forEach(item => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'none';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(item => obs.observe(item));
}

// ---------- HERO COUNTERS ----------
function initHeroCounters() {
  const nums    = document.querySelectorAll('.hero-stat-num[data-count]');
  const section = document.getElementById('hero');
  if (!nums.length || !section) return;

  let done = false;

  function animateAll() {
    if (done) return;
    done = true;
    nums.forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const steps  = 75;
      const inc    = target / steps;
      let cur      = 0;
      const t = setInterval(() => {
        cur += inc;
        if (cur >= target) { el.textContent = target; clearInterval(t); }
        else el.textContent = Math.floor(cur);
      }, 16);
    });
  }

  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { animateAll(); obs.disconnect(); }
  }, { threshold: 0.3 });

  obs.observe(section);
  setTimeout(animateAll, 1800); // fallback
}

// ---------- SECTION TAGS ----------
function initSectionTags() {
  const tags = document.querySelectorAll('.section-tag');
  tags.forEach(tag => {
    tag.style.opacity   = '0';
    tag.style.transform = 'translateY(8px)';
    tag.style.transition = 'opacity .4s ease .1s, transform .4s ease .1s';
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'none';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  tags.forEach(tag => obs.observe(tag));
}

// ---------- SMOOTH SCROLL ----------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href   = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH   = document.getElementById('main-nav')?.offsetHeight || 62;
      const top    = target.getBoundingClientRect().top + window.scrollY - (href === '#hero' ? 0 : navH);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
