/* ========================================
   MyBindle – GSAP Animations & Interactions
   ======================================== */

(function () {
  'use strict';

  // Guard: ensure GSAP is loaded
  if (typeof gsap === 'undefined') return;

  // Register ScrollTrigger
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (typeof ScrollToPlugin !== 'undefined') {
    gsap.registerPlugin(ScrollToPlugin);
  }

  // ──────────────────────────────────────
  // DEFAULTS
  // ──────────────────────────────────────
  gsap.defaults({ ease: 'power3.out', duration: 0.8 });

  // ──────────────────────────────────────
  // MOBILE NAV TOGGLE
  // ──────────────────────────────────────
  const burger = document.getElementById('burger');
  const header = document.querySelector('.header');

  if (burger) {
    burger.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      header.classList.toggle('is-open');
    });
  }

  // ──────────────────────────────────────
  // STICKY HEADER
  // ──────────────────────────────────────
  if (header) {
    ScrollTrigger.create({
      start: 60,
      onUpdate: function (self) {
        header.classList.toggle('scrolled', self.direction === 1 && self.scroll() > 60);
        if (self.scroll() <= 60) header.classList.remove('scrolled');
      }
    });
    // Simpler: just watch scroll position
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ──────────────────────────────────────
  // HERO ENTRANCE TIMELINE
  // ──────────────────────────────────────
  var heroTL = gsap.timeline({ delay: 0.2 });

  heroTL
    .from('.brand-wrap', { y: -20, autoAlpha: 0, duration: 0.6 })
    .from('.nav-links li', { y: -15, autoAlpha: 0, stagger: 0.06, duration: 0.5 }, '-=0.3')
    .from('.hero-title .line', { y: 60, autoAlpha: 0, stagger: 0.15, duration: 0.9, ease: 'power4.out' }, '-=0.2')
    .from('.hero-subtitle', { y: 30, autoAlpha: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-ctas .btn', { y: 20, autoAlpha: 0, scale: 0.95, duration: 0.5 }, '-=0.4')
    .from('.hero-right > img', { scale: 0.9, autoAlpha: 0, duration: 1, ease: 'power2.out' }, '-=0.6')
    .from('.badge-card.top', { x: -40, autoAlpha: 0, duration: 0.6 }, '-=0.4')
    .from('.badge-card.bottom', { x: 40, autoAlpha: 0, duration: 0.6 }, '-=0.4');

  // ──────────────────────────────────────
  // FLOATING BADGE CARDS (continuous)
  // ──────────────────────────────────────
  gsap.to('.badge-card.top', {
    y: -12,
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });
  gsap.to('.badge-card.bottom', {
    y: 10,
    duration: 3,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.8
  });

  // ──────────────────────────────────────
  // SCROLL-TRIGGERED SECTION HEADINGS
  // ──────────────────────────────────────
  gsap.utils.toArray('.section-heading, .spark-content .section-heading').forEach(function (heading) {
    gsap.from(heading, {
      scrollTrigger: {
        trigger: heading,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      y: 40,
      autoAlpha: 0,
      duration: 0.7
    });
  });

  // ──────────────────────────────────────
  // SCROLL-TRIGGERED SECTION TEXT
  // ──────────────────────────────────────
  gsap.utils.toArray('.section-text, .spark-desc').forEach(function (el) {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      y: 25,
      autoAlpha: 0,
      duration: 0.6,
      delay: 0.15
    });
  });

  // ──────────────────────────────────────
  // FEATURE CARDS – staggered reveal
  // ──────────────────────────────────────
  gsap.from('.feature-card', {
    scrollTrigger: {
      trigger: '.feature-grid',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    autoAlpha: 0,
    duration: 0.6,
    stagger: { amount: 0.6, from: 'start' }
  });

  // ──────────────────────────────────────
  // SPARK SECTION
  // ──────────────────────────────────────
  gsap.from('.spark-visual img', {
    scrollTrigger: {
      trigger: '.spark-grid',
      start: 'top 78%',
      toggleActions: 'play none none reverse'
    },
    x: -60,
    autoAlpha: 0,
    duration: 0.9,
    ease: 'power2.out'
  });

  gsap.from('.spark-item', {
    scrollTrigger: {
      trigger: '.spark-cards',
      start: 'top 82%',
      toggleActions: 'play none none reverse'
    },
    x: 40,
    autoAlpha: 0,
    duration: 0.6,
    stagger: 0.15
  });

  // ──────────────────────────────────────
  // INSTALL STEPS
  // ──────────────────────────────────────
  gsap.from('.step-line', {
    scrollTrigger: {
      trigger: '.step-line',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    scaleX: 0,
    autoAlpha: 0,
    duration: 0.8,
    ease: 'power2.inOut'
  });

  gsap.from('.install-card', {
    scrollTrigger: {
      trigger: '.install-grid',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 40,
    autoAlpha: 0,
    duration: 0.6,
    stagger: 0.2
  });

  // ──────────────────────────────────────
  // DONATE CTA
  // ──────────────────────────────────────
  var ctaTL = gsap.timeline({
    scrollTrigger: {
      trigger: '.cta-rounded',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  });
  ctaTL
    .from('.cta-left h2', { y: 35, autoAlpha: 0, duration: 0.6 })
    .from('.cta-left p', { y: 25, autoAlpha: 0, duration: 0.5 }, '-=0.3')
    .from('.cta-left .btn', { y: 20, autoAlpha: 0, scale: 0.95, duration: 0.5 }, '-=0.3')
    .from('.cta-right img', { x: 50, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
    .from('.cta-bottom img', { y: 30, autoAlpha: 0, duration: 0.6 }, '-=0.3');

  // ──────────────────────────────────────
  // TESTIMONIAL CARDS – staggered
  // ──────────────────────────────────────
  gsap.from('.testimonial-card', {
    scrollTrigger: {
      trigger: '.testimonial-grid',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 40,
    autoAlpha: 0,
    duration: 0.6,
    stagger: { amount: 0.8, from: 'start' }
  });

  gsap.from('.testimonial-text-card', {
    scrollTrigger: {
      trigger: '.testimonial-subgrid',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    y: 30,
    autoAlpha: 0,
    duration: 0.6,
    stagger: 0.15
  });

  gsap.from('.see-more', {
    scrollTrigger: {
      trigger: '.see-more',
      start: 'top 90%',
      toggleActions: 'play none none reverse'
    },
    y: 20,
    autoAlpha: 0,
    duration: 0.5
  });

  // ──────────────────────────────────────
  // FINAL CTA
  // ──────────────────────────────────────
  var finalTL = gsap.timeline({
    scrollTrigger: {
      trigger: '.final-cta',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    }
  });
  finalTL
    .from('.final-copy h2', { y: 35, autoAlpha: 0, duration: 0.6 })
    .from('.final-copy p', { y: 25, autoAlpha: 0, duration: 0.5 }, '-=0.3')
    .from('.store-btn', { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.5 }, '-=0.3')
    .from('.final-media', { x: 50, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5');

  // ──────────────────────────────────────
  // FOOTER
  // ──────────────────────────────────────
  gsap.from('.footer-grid', {
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 95%',
      toggleActions: 'play none none none'
    },
    y: 20,
    autoAlpha: 0,
    duration: 0.5
  });

  // ──────────────────────────────────────
  // HOVER MICRO-ANIMATIONS (GSAP)
  // ──────────────────────────────────────
  var hoverSelectors = '.feature-card, .spark-item, .install-card, .testimonial-card, .testimonial-text-card';
  var cards = document.querySelectorAll(hoverSelectors);

  cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      gsap.to(card, { scale: 1.03, duration: 0.25, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function () {
      gsap.to(card, { scale: 1, duration: 0.25, ease: 'power2.out' });
    });
  });

  // Button press effect
  var buttons = document.querySelectorAll('.btn, .store-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('mouseenter', function () {
      gsap.to(btn, { scale: 1.05, duration: 0.2 });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { scale: 1, duration: 0.2 });
    });
  });

  // ──────────────────────────────────────
  // PARALLAX EFFECTS (subtle)
  // ──────────────────────────────────────
  // Hero phone subtle parallax
  var heroPhone = document.querySelector('.hero-right > img');
  if (heroPhone) {
    gsap.to(heroPhone, {
      y: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // Spark phone parallax
  var sparkPhone = document.querySelector('.spark-visual img');
  if (sparkPhone) {
    gsap.to(sparkPhone, {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.spark',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2
      }
    });
  }

  // ──────────────────────────────────────
  // SMOOTH SCROLL for nav links
  // ──────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      // Close mobile menu if open
      if (header && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
      }

      gsap.to(window, {
        scrollTo: { y: target, offsetY: 70 },
        duration: 0.8,
        ease: 'power2.inOut'
      });
    });
  });

  // ──────────────────────────────────────
  // ACCESSIBILITY: focus styles for keyboard
  // ──────────────────────────────────────
  document.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('focus', function () { el.classList.add('focus-visible'); });
    el.addEventListener('blur', function () { el.classList.remove('focus-visible'); });
  });

})();
