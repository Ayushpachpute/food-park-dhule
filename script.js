<<<<<<< HEAD
/* ====================================
   THE FOOD PARK DHULE — script.js
==================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ============ THEME TOGGLE ============
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  // Load saved preference
  const savedTheme = localStorage.getItem('fp-theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('fp-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }

  // ============ NAVBAR SCROLL ============
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
    handleScrollTop();
  }, { passive: true });

  // ============ MOBILE HAMBURGER ============
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navBackdrop = document.getElementById('navBackdrop');

  function openNav() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scroll behind
  }

  function closeNav() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeNav() : openNav();
  });

  // Close nav when clicking the backdrop
  navBackdrop.addEventListener('click', closeNav);

  // Close nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // ============ ACTIVE NAV LINK ============
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinkEls.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }

  // ============ MENU TABS ============
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panels.forEach(p => {
        p.classList.remove('active');
        if (p.id === `tab-${targetTab}`) {
          p.classList.add('active');
          // Animate panel items
          p.querySelectorAll('.menu-item').forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(12px)';
            setTimeout(() => {
              item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
              item.style.opacity = '1';
              item.style.transform = 'none';
            }, i * 40);
          });
        }
      });
    });
  });

  // ============ SCROLL TO TOP ============
  const scrollTopBtn = document.getElementById('scrollTop');

  function handleScrollTop() {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ============ AOS SCROLL ANIMATIONS ============
  const aosElements = document.querySelectorAll('[data-aos]');

  function checkAOS() {
    const viewportBottom = window.scrollY + window.innerHeight;
    aosElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top + window.scrollY;
      const delay = parseInt(el.dataset.aosDelay || 0);
      if (viewportBottom > elTop + 60 && !el.classList.contains('aos-animate')) {
        setTimeout(() => el.classList.add('aos-animate'), delay);
      }
    });
  }

  // Run on load
  checkAOS();
  window.addEventListener('scroll', checkAOS, { passive: true });
  window.addEventListener('resize', checkAOS, { passive: true });

  // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============ GALLERY TILT ============
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      item.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'none';
      item.style.transition = 'transform 0.4s ease';
    });
  });

  // ============ STALL CARD HOVER GLOW ============
  const stallCards = document.querySelectorAll('.stall-card');
  stallCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
    });
  });

  // ============ HERO NUMBER COUNT-UP ============
  function countUp(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start) + '+';
    }, 16);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statTargets = [11, 20, 100];
  let counted = false;

  function triggerCountUp() {
    if (counted) return;
    const heroSection = document.getElementById('home');
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    if (heroBottom > window.innerHeight * 0.5) {
      counted = true;
      statNums.forEach((el, i) => {
        countUp(el, statTargets[i], 1200);
      });
    }
  }

  window.addEventListener('scroll', triggerCountUp, { passive: true });
  // Trigger immediately on load
  setTimeout(triggerCountUp, 600);

});
=======
/* ====================================
   THE FOOD PARK DHULE — script.js
==================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ============ THEME TOGGLE ============
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  // Load saved preference
  const savedTheme = localStorage.getItem('fp-theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('fp-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }

  // ============ NAVBAR SCROLL ============
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
    handleScrollTop();
  }, { passive: true });

  // ============ MOBILE HAMBURGER ============
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navBackdrop = document.getElementById('navBackdrop');

  function openNav() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scroll behind
  }

  function closeNav() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeNav() : openNav();
  });

  // Close nav when clicking the backdrop
  navBackdrop.addEventListener('click', closeNav);

  // Close nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // ============ ACTIVE NAV LINK ============
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinkEls.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }

  // ============ MENU TABS ============
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panels.forEach(p => {
        p.classList.remove('active');
        if (p.id === `tab-${targetTab}`) {
          p.classList.add('active');
          // Animate panel items
          p.querySelectorAll('.menu-item').forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(12px)';
            setTimeout(() => {
              item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
              item.style.opacity = '1';
              item.style.transform = 'none';
            }, i * 40);
          });
        }
      });
    });
  });

  // ============ SCROLL TO TOP ============
  const scrollTopBtn = document.getElementById('scrollTop');

  function handleScrollTop() {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ============ AOS SCROLL ANIMATIONS ============
  const aosElements = document.querySelectorAll('[data-aos]');

  function checkAOS() {
    const viewportBottom = window.scrollY + window.innerHeight;
    aosElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top + window.scrollY;
      const delay = parseInt(el.dataset.aosDelay || 0);
      if (viewportBottom > elTop + 60 && !el.classList.contains('aos-animate')) {
        setTimeout(() => el.classList.add('aos-animate'), delay);
      }
    });
  }

  // Run on load
  checkAOS();
  window.addEventListener('scroll', checkAOS, { passive: true });
  window.addEventListener('resize', checkAOS, { passive: true });

  // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============ GALLERY TILT ============
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      item.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'none';
      item.style.transition = 'transform 0.4s ease';
    });
  });

  // ============ STALL CARD HOVER GLOW ============
  const stallCards = document.querySelectorAll('.stall-card');
  stallCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
    });
  });

  // ============ HERO NUMBER COUNT-UP ============
  function countUp(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start) + '+';
    }, 16);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statTargets = [11, 20, 100];
  let counted = false;

  function triggerCountUp() {
    if (counted) return;
    const heroSection = document.getElementById('home');
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    if (heroBottom > window.innerHeight * 0.5) {
      counted = true;
      statNums.forEach((el, i) => {
        countUp(el, statTargets[i], 1200);
      });
    }
  }

  window.addEventListener('scroll', triggerCountUp, { passive: true });
  // Trigger immediately on load
  setTimeout(triggerCountUp, 600);

});
>>>>>>> cca801b (Updated homepage and added menu page)
