/**
 * PRIYANSHI PORTFOLIO — CORE APPLICATION & HYBRID ROUTER
 * Handles SPA transitions on HTTP/HTTPS + seamless native fallback on file://
 */

(function () {
  'use strict';

  const isFileProtocol = window.location.protocol === 'file:';

  const ROUTE_TITLES = {
    '/': 'Priyanshi — Exploring Technology. Creating Possibilities. | B.Tech CSE (AI)',
    '/about': 'About Priyanshi — Curiosity, Journey & Skills | B.Tech CSE (AI)',
    '/hackathons': 'Hackathon Journey — Smart India Hackathon, Scratchathon & Hack-o-Ween',
    '/featured': 'Featured Experiences — Smart India Hackathon & Hack-o-Ween Deep-Dive',
    '/contact': 'Let\'s Connect — Priyanshi | LinkedIn & GitHub'
  };

  class PortfolioApp {
    constructor() {
      this.contentContainer = document.getElementById('app-content');
      this.navLinks = document.querySelectorAll('.nav-link');
      this.mobileToggle = document.getElementById('mobile-toggle');
      this.navMenu = document.getElementById('nav-menu');
      this.isTransitioning = false;

      this.init();
    }

    init() {
      this.bindNavigation();
      this.bindScrollEffects();
      this.bindCopyButtons();
      this.updateDynamicYear();
      this.normalizeRouteLinks();
      this.updateActiveNavLink(window.location.pathname);

      // Listen for browser forward/backward buttons on HTTP
      if (!isFileProtocol) {
        window.addEventListener('popstate', () => {
          this.loadRoute(window.location.pathname, false);
        });
      }
    }

    // Relative hrefs break once pushState changes the URL, so use absolute routes over HTTP
    normalizeRouteLinks() {
      if (isFileProtocol) return;
      document.querySelectorAll('a[data-route]').forEach((link) => {
        link.setAttribute('href', link.getAttribute('data-route'));
      });
    }

    updateDynamicYear() {
      const yearElements = document.querySelectorAll('.current-year');
      const currentYear = new Date().getFullYear();
      yearElements.forEach((el) => {
        el.textContent = currentYear;
      });
    }

    bindNavigation() {
      // Mobile drawer toggle
      if (this.mobileToggle && this.navMenu) {
        this.mobileToggle.addEventListener('click', () => {
          const isOpen = this.navMenu.classList.toggle('mobile-open');
          this.mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
            window.PortfolioSound.playClick();
          }
        });
      }

      // Delegate internal route clicks
      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-route]');
        if (!link) return;

        const targetHref = link.getAttribute('href');
        if (!targetHref || targetHref.startsWith('http') || targetHref.startsWith('mailto:') || targetHref.startsWith('#')) return;

        // If running directly from filesystem (file://), let native navigation handle it
        if (isFileProtocol) {
          if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
            window.PortfolioSound.playClick();
          }
          return;
        }

        e.preventDefault();

        // Close mobile drawer if open
        if (this.navMenu) {
          this.navMenu.classList.remove('mobile-open');
          if (this.mobileToggle) this.mobileToggle.setAttribute('aria-expanded', 'false');
        }

        const currentPath = window.location.pathname;
        const normalizedTarget = targetHref.replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
        const normalizedCurrent = currentPath.replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
        if (normalizedTarget === normalizedCurrent) return;

        if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
          window.PortfolioSound.playClick();
        }

        this.loadRoute(targetHref, true);
      });
    }

    bindScrollEffects() {
      const nav = document.querySelector('.site-nav');
      if (!nav) return;

      window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      }, { passive: true });
    }

    bindCopyButtons() {
      document.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('[data-copy-target]');
        if (!copyBtn) return;

        const textToCopy = copyBtn.getAttribute('data-copy-target');
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<span>Copied!</span>';
          copyBtn.classList.add('copied');

          if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
            window.PortfolioSound.playClick();
          }

          setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
          }, 2000);
        }).catch(err => {
          console.error('Failed to copy', err);
        });
      });
    }

    async loadRoute(path, updateHistory = true) {
      if (this.isTransitioning) return;
      this.isTransitioning = true;

      const currentMain = document.querySelector('main.page-view');

      // 1. Cinematic Exit Animation
      if (currentMain) {
        currentMain.classList.add('page-exit');
        await new Promise(r => setTimeout(r, 220));
      }

      try {
        let fetchUrl = path;
        if (path === '/' || path === '' || path === './') {
          fetchUrl = '/index.html';
        } else if (!path.endsWith('.html')) {
          fetchUrl = path.endsWith('/') ? `${path}index.html` : `${path}/index.html`;
        }

        const response = await fetch(fetchUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const htmlText = await response.text();

        // Parse incoming HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
        const newMain = doc.querySelector('main.page-view');

        if (!newMain) throw new Error('No main.page-view element found');

        // Swap out main content
        if (currentMain) {
          currentMain.replaceWith(newMain);
        } else if (this.contentContainer) {
          this.contentContainer.appendChild(newMain);
        }

        // Dialogs live outside <main>, so swap them in separately
        document.getElementById('cert-modal')?.remove();
        const newModal = doc.getElementById('cert-modal');
        if (newModal) this.contentContainer.appendChild(newModal);
        document.body.style.overflow = '';

        // Update URL & History
        if (updateHistory) {
          window.history.pushState({}, '', path);
        }

        // Update Document Title
        const normalizedPath = path.replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
        document.title = ROUTE_TITLES[normalizedPath] || doc.title || 'Priyanshi Portfolio';

        // Notify 3D WebGL Scene
        if (window.WebGLScene && typeof window.WebGLScene.setRoute === 'function') {
          window.WebGLScene.setRoute(normalizedPath);
        }

        // Update Nav Active State
        this.updateActiveNavLink(path);
        this.updateDynamicYear();
        this.normalizeRouteLinks();

        // Scroll to top instantly
        window.scrollTo({ top: 0, behavior: 'instant' });

        // 2. Cinematic Enter Animation
        newMain.classList.add('page-enter');
        void newMain.offsetWidth;
        newMain.classList.remove('page-enter');

        // Re-initialize page-specific modules
        this.initPageModules(normalizedPath);

      } catch (err) {
        console.warn('SPA transition failed, using standard navigation:', err);
        window.location.href = path;
      } finally {
        this.isTransitioning = false;
      }
    }

    updateActiveNavLink(path) {
      const normalizedPath = path.replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
      this.navLinks.forEach((link) => {
        const linkRoute = link.getAttribute('data-route') || link.getAttribute('href');
        const normalizedLink = (linkRoute || '').replace(/\/$/, '').replace(/\/index\.html$/, '').replace(/^\.\.?/, '') || '/';
        
        if (normalizedLink === normalizedPath || (normalizedPath.includes(normalizedLink) && normalizedLink !== '/')) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }

    initPageModules(route) {
      if (typeof window.initHome3D === 'function') {
        window.initHome3D();
      }
      if (typeof window.initCertificateModal === 'function') {
        window.initCertificateModal();
      }
      if (window.PageInteractions && typeof window.PageInteractions.refresh === 'function') {
        window.PageInteractions.refresh();
      }
      if (window.ScrollAnimations && typeof window.ScrollAnimations.refresh === 'function') {
        window.ScrollAnimations.refresh();
      }
      if (window.PortfolioSound && typeof window.PortfolioSound.updateUI === 'function') {
        window.PortfolioSound.updateUI();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.App = new PortfolioApp();
  });
})();
