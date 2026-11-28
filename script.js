// Theme toggle (dark / light)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project category filtering
const filterRow = document.getElementById('filterRow');
const projectGrid = document.getElementById('projectGrid');
if (filterRow && projectGrid) {
  const pills = filterRow.querySelectorAll('.filter-pill');
  const cards = projectGrid.querySelectorAll('.project-card');

  filterRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;

    pills.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !match);
    });
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Active nav link highlighting (scroll-position based, works for sections of any height)
const sections = document.querySelectorAll('main section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

if (sections.length && navAnchors.length) {
  const navHeight = document.querySelector('.nav')?.offsetHeight || 70;

  function updateActiveNav() {
    const probe = window.scrollY + navHeight + 24; // point just below the fixed nav
    let currentId = sections[0].id;

    sections.forEach(sec => {
      if (sec.offsetTop <= probe) {
        currentId = sec.id;
      }
    });

    // Near the bottom of the page, always highlight the last section
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) currentId = sections[sections.length - 1].id;

    navAnchors.forEach(a => {
      const match = a.getAttribute('href') === `#${currentId}`;
      a.classList.toggle('active', match);
      a.style.color = '';
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateActiveNav);
  updateActiveNav();
}
