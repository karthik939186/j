/* =========================================================
   KARTHIK — PORTFOLIO SCRIPT
   Handles: mobile nav, active-link tracking, typing effect,
   scroll reveals, animated skill bars, contact form validation,
   back-to-top button, and current year in the footer.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar: shrink/blur on scroll ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 12);
    toggleBackToTop();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinksWrap = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu after a link is clicked
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksWrap.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active nav link on scroll (IntersectionObserver) ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));

  /* ---------- Typing effect in hero ---------- */
  const typingTarget = document.getElementById('typingText');
  const phrases = [
    'Computer Science & Engineering Student',
    'Aspiring Software Engineer',
    'Python Developer',
    'Computer Vision Enthusiast',
    'Machine Learning Explorer'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typingTarget.textContent = currentPhrase.substring(0, charIndex);

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1400; // pause at full phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400; // pause before next phrase
    }

    setTimeout(typeLoop, delay);
  }

  if (typingTarget) typeLoop();

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.glass-card, .section-tag, .section-title, .timeline-item, .about-fact'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  /* ---------- Animated skill progress bars ---------- */
  const skillItems = document.querySelectorAll('.skill-bar-item');

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const fill = item.querySelector('.skill-bar-fill');
          const level = item.getAttribute('data-level') || '0';
          // slight delay so the fill transition is visible
          requestAnimationFrame(() => {
            fill.style.width = `${level}%`;
          });
          observer.unobserve(item);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillItems.forEach((item) => skillObserver.observe(item));

  /* ---------- Back to top button ---------- */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (!backToTopBtn) return;
    backToTopBtn.classList.toggle('visible', window.scrollY > 480);
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Contact form validation (client-side only) ---------- */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (value) => value.trim().length >= 2,
      message: 'Please enter your name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: 'Please enter a valid email address.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => value.trim().length >= 10,
      message: 'Message should be at least 10 characters long.'
    }
  };

  function validateField(field) {
    const value = field.input.value;
    const valid = field.validate(value);
    field.input.classList.toggle('invalid', !valid);
    field.error.textContent = valid ? '' : field.message;
    return valid;
  }

  Object.values(fields).forEach((field) => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const allValid = Object.values(fields)
      .map((field) => validateField(field))
      .every(Boolean);

    if (!allValid) {
      statusEl.textContent = 'Please fix the errors above and try again.';
      statusEl.classList.add('error');
      return;
    }

    // No backend is connected — this simulates a successful send.
    // To wire this up for real, send `form` data to your own API,
    // or a service like Formspree / EmailJS, from right here.
    statusEl.classList.remove('error');
    statusEl.textContent = `Thanks, ${fields.name.input.value.trim()}! Your message has been noted.`;

    form.reset();
    Object.values(fields).forEach((field) => field.input.classList.remove('invalid'));
  });

});
