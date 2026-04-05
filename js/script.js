// JS interactions and GSAP animations for the landing page
// Ensure we have GSAP and ScrollTrigger available
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const burger = document.getElementById('burger');
const header = document.querySelector('.header');
const navLinks = document.querySelector('.nav-links');

burger?.addEventListener('click', () => {
  const expanded = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!expanded));
  header.classList.toggle('is-open');
});

// Smooth section reveal animations
const introTL = gsap.timeline({ defaults: { duration: 0.75, ease: 'power3.out' } });
introTL
  .from('.brand-wrap', { y: -15, autoAlpha: 0, stagger: 0.05 })
  .from('.nav-links li', { y: -12, autoAlpha: 0, stagger: 0.08 }, '<')
  .from('.btn-primary', { y: -12, autoAlpha: 0, stagger: 0.08 }, '<')
  .from('.hero-left h1', { y: 45, autoAlpha: 0 }, '-=0.1')
  .from('.hero-left .hero-subtitle', { y: 35, autoAlpha: 0 }, '-=0.45')
  .from('.hero-ctas .btn-white, .btn-white', { scale: 0.95, autoAlpha: 0, stagger: 0.1 }, '-=0.45')
  .from('.hero-right img', { scale: 0.97, autoAlpha: 0 }, '-=0.5');

// Scroll-triggered reveals
const sections = document.querySelectorAll('.section');
sections.forEach((section) => {
  gsap.from(section.querySelector('h2'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 30,
    autoAlpha: 0,
    duration: 0.65
  });
  gsap.from(section.querySelectorAll('.feature-card, .spark-item, .install-card, .testimonial-card'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 30,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.12
  });
});

// Hover micro-animations for cards
const cardSelectors = '.feature-card, .spark-item, .install-card, .testimonial-card';
const interactiveCards = document.querySelectorAll(cardSelectors);
interactiveCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, { scale: 1.02, duration: 0.2 });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { scale: 1, duration: 0.2 });
  });
});

// Sticky header shrink effect
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.style.backdropFilter = y > 40 ? 'blur(14px)' : 'blur(8px)';
});

// Accessibility focus handling for keyboard users
const focusableElements = document.querySelectorAll('a, button');
focusableElements.forEach((el) => {
  el.addEventListener('focus', () => el.classList.add('focus-visible'));
  el.addEventListener('blur', () => el.classList.remove('focus-visible'));
});
