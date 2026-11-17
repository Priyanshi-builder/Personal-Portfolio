/**
 * PRIYANSHI PORTFOLIO — PREMIUM SCROLL ANIMATIONS & INTERSECTION ENGINE
 * 
 * Features:
 * - Staggered card reveals with 3D perspective entrances.
 * - Text split/cascade reveal on section titles.
 * - Parallax depth for background elements and floating badges.
 * - Timeline line fill progress.
 * - Performance-optimized with passive listeners & requestAnimationFrame.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class ScrollAnimationManager {
    constructor() {
      this.observer = null;
      this.init();
    }

    init() {
      if (prefersReducedMotion) {
        document.querySelectorAll('.reveal-on-scroll, .stagger-card, .about-card, .hack-card, .featured-experience-block').forEach(el => {
          el.classList.add('is-revealed');
        });
        return;
      }

      this.initObserver();
      this.bindParallax();
    }

    initObserver() {
      const options = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.12
      };

      this.observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');

            // If it's a parent container with staggered children
            const staggerItems = entry.target.querySelectorAll('.stagger-card, .badge-item, .growth-item, .explore-card, .journey-step');
            staggerItems.forEach((item, index) => {
              item.style.transitionDelay = `${index * 60}ms`;
              item.classList.add('is-revealed');
            });

            obs.unobserve(entry.target);
          }
        });
      }, options);

      this.observeElements();
    }

    observeElements() {
      if (!this.observer || prefersReducedMotion) return;

      const targets = document.querySelectorAll(
        '.about-card, .hack-card, .featured-experience-block, .contact-card, .keywords-container, .exp-step-card, .growth-item, .journey-step, .explore-card, .skills-card, .beyond-tech-card, .reveal-on-scroll'
      );

      targets.forEach((el) => {
        el.classList.add('reveal-prep');
        this.observer.observe(el);
      });
    }

    bindParallax() {
      const ambientGrid = document.querySelector('.ambient-grid');
      let ticking = false;

      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            if (ambientGrid) {
              ambientGrid.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }

    // Call after SPA page replacement
    refresh() {
      if (prefersReducedMotion) return;
      this.observeElements();
    }
  }

  window.ScrollAnimations = new ScrollAnimationManager();
})();
