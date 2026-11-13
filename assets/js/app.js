/**
 * PRIYANSHI PORTFOLIO — CORE APPLICATION & HYBRID ROUTER
 * Seamless SPA transitions + persistent 3D canvas + reading progress bar + deep linking.
 */

(function () {
  'use strict';

  const ROUTE_TITLES = {
    '/': 'Priyanshi — Creative 3D Portfolio | B.Tech CSE (AI)',
    '/about': 'About Priyanshi — Background, Traits & Growth',
    '/hackathons': 'Hackathon Journey — Archive & Credentials',
    '/featured': 'Featured Hackathons — SIH & Hack-o-Ween In-Depth',
    '/contact': 'Let\'s Connect — Priyanshi'
  };

  class PortfolioApp {
    constructor() {
      this.contentContainer = document.getElementById('app-content');
      this.navLinks = document.querySelectorAll('.nav-link');
      this.mobileToggle = document.getElementById('mobile-toggle');
      this.navMenu = document.getElementById('nav-menu');
      this.progressBar = document.getElementById('reading-progress');
      this.backToTopBtn = document.getElementById('back-to-top');
      this.isTransitioning = false;

      this.init();
    }

    init() {
      this.bindNavigation();
      this.bindScrollEffects();
      this.bindCopyButtons();
      this.bindBackToTop();
      this.updateActiveNavLink(window.location.pathname);

      window.addEventListener('popstate', () => {
        this.loadRoute(window.location.pathname, false);
      });
    }

    bindNavigation() {
      if (this.mobileToggle && this.navMenu) {
        this.mobileToggle.onclick = () => {
          const isOpen = this.navMenu.classList.toggle('mobile-open');
          this.mobileToggle.setAttribute('aria-expanded', isOpen);
        };
      }

      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-route]');
        if (!link) return;

        const targetHref = link.getAttribute('href');
        if (!targetHref || targetHref.startsWith('http') || targetHref.startsWith('mailto:') || targetHref.startsWith('#')) return;

        e.preventDefault();

        if (this.navMenu) {
          this.navMenu.classList.remove('mobile-open');
          if (this.mobileToggle) this.mobileToggle.setAttribute('aria-expanded', 'false');
        }

        const currentPath = window.location.pathname;
        const normalizedTarget = targetHref.replace(/\/$/, '') || '/';
        const normalizedCurrent = currentPath.replace(/\/$/, '') || '/';
        if (normalizedTarget === normalizedCurrent) return;

        this.loadRoute(targetHref, true);
      });
    }

    bindScrollEffects() {
      const nav = document.querySelector('.site-nav');

      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        // 1. Navbar scrolled class
        if (nav) {
          if (scrollY > 30) {
            nav.classList.add('scrolled');
          } else {
            nav.classList.remove('scrolled');
          }
        }

        // 2. Reading progress bar
        if (this.progressBar && maxScroll > 0) {
          const progress = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
          this.progressBar.style.width = `${progress}%`;
        }

        // 3. Back to top button visibility
        if (this.backToTopBtn) {
          if (scrollY > 350) {
            this.backToTopBtn.classList.add('visible');
          } else {
            this.backToTopBtn.classList.remove('visible');
          }
        }
      }, { passive: true });
    }

    bindBackToTop() {
      if (this.backToTopBtn) {
        this.backToTopBtn.onclick = () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      }
    }

    bindCopyButtons() {
      document.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('[data-copy-target]');
        if (!copyBtn) return;

        const textToCopy = copyBtn.getAttribute('data-copy-target');
        if (!navigator.clipboard) return;

        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          copyBtn.style.borderColor = 'var(--accent-secondary)';
          copyBtn.style.color = 'var(--accent-secondary)';
          setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.borderColor = '';
            copyBtn.style.color = '';
          }, 2000);
        }).catch(err => {
          console.warn('Copy clipboard notice', err);
        });
      });
    }

    async loadRoute(path, updateHistory = true) {
      if (this.isTransitioning) return;
      this.isTransitioning = true;

      // Stop home 3D animation loop if navigating away
      if (typeof window.stopHome3D === 'function') {
        window.stopHome3D();
      }

      const currentMain = document.querySelector('main.page-view');

      if (currentMain) {
        currentMain.classList.add('page-exit');
        await new Promise(r => setTimeout(r, 240));
      }

      try {
        let fetchUrl = path;
        if (path === '/' || path === '') {
          fetchUrl = '/index.html';
        } else if (!path.endsWith('.html')) {
          fetchUrl = path.endsWith('/') ? `${path}index.html` : `${path}/index.html`;
        }

        const response = await fetch(fetchUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const htmlText = await response.text();

        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
        const newMain = doc.querySelector('main.page-view');

        if (!newMain) throw new Error('No main.page-view found');

        if (currentMain) {
          currentMain.replaceWith(newMain);
        } else {
          this.contentContainer.appendChild(newMain);
        }

        if (updateHistory) {
          window.history.pushState({}, '', path);
        }

        const normalizedPath = path.replace(/\/$/, '') || '/';
        document.title = ROUTE_TITLES[normalizedPath] || doc.title || 'Priyanshi Portfolio';

        if (window.WebGLScene && typeof window.WebGLScene.setRoute === 'function') {
          window.WebGLScene.setRoute(normalizedPath);
        }

        this.updateActiveNavLink(path);
        window.scrollTo({ top: 0, behavior: 'instant' });

        newMain.classList.add('page-enter');
        void newMain.offsetWidth;
        newMain.classList.remove('page-enter');

        this.initPageModules(normalizedPath);
      } catch (err) {
        console.warn('Route transition fallback:', err);
        window.location.href = path;
      } finally {
        this.isTransitioning = false;
      }
    }

    updateActiveNavLink(path) {
      const normalizedPath = path.replace(/\/$/, '') || '/';
      this.navLinks.forEach((link) => {
        const linkRoute = link.getAttribute('data-route') || link.getAttribute('href');
        const normalizedLink = (linkRoute || '').replace(/\/$/, '') || '/';
        if (normalizedLink === normalizedPath) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }

    initPageModules(route) {
      if ((route === '/' || route === '/index.html') && typeof window.initHome3D === 'function') {
        window.initHome3D();
      }
      if (typeof window.initCertificateModal === 'function') {
        window.initCertificateModal();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.App = new PortfolioApp();
  });
})();
