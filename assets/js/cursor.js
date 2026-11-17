/**
 * PRIYANSHI PORTFOLIO — PREMIUM CUSTOM INTERACTIVE CURSOR
 * 
 * Features:
 * - Minimalist central dot tracking pointer in real-time.
 * - Smooth outer ring with spring/lerp trailing physics.
 * - Magnetic pull attraction toward interactive buttons, pills, links, cards.
 * - Context-sensitive morphing states & badges: "Explore", "View", "Open", "Copy", "Close", "Audio", "Zoom".
 * - Selective micro-trailing particle trail.
 * - Full accessibility:
 *   - Auto-disabled on mobile & touch devices (pointer: coarse).
 *   - Respects prefers-reduced-motion.
 *   - Zero click-interception (pointer-events: none).
 *   - Optimized 60-120fps with requestAnimationFrame and hardware transforms.
 */

(function () {
  'use strict';

  // Check for touch / coarse pointer
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isTouchDevice) {
    // Graceful exit: retain native cursor on touch
    return;
  }

  class InteractiveCursor {
    constructor() {
      this.cursorEl = document.getElementById('custom-cursor');
      if (!this.cursorEl) {
        this.createCursorDOM();
      }

      this.dot = this.cursorEl.querySelector('.cursor-dot');
      this.ring = this.cursorEl.querySelector('.cursor-ring');
      this.badge = this.cursorEl.querySelector('.cursor-badge');
      this.badgeText = this.cursorEl.querySelector('.cursor-badge-text');

      // Coordinates
      this.pointer = { x: -100, y: -100 };
      this.ringPos = { x: -100, y: -100 };
      this.ringTarget = { x: -100, y: -100 };
      this.ringScale = 1;

      // Magnetic target element & state
      this.magneticEl = null;
      this.magneticStrength = 0.28;
      this.isMagnetic = false;
      this.magneticOffset = { x: 0, y: 0 };

      // State
      this.isVisible = false;
      this.currentState = '';
      this.trailDots = [];
      this.maxTrails = prefersReducedMotion ? 0 : 4;

      this.initTrails();
      this.bindEvents();
      this.startLoop();
    }

    createCursorDOM() {
      const container = document.createElement('div');
      container.id = 'custom-cursor';
      container.className = 'custom-cursor';
      container.setAttribute('aria-hidden', 'true');
      container.innerHTML = `
        <div class="cursor-dot"></div>
        <div class="cursor-ring"></div>
        <div class="cursor-badge"><span class="cursor-badge-text"></span></div>
      `;
      document.body.appendChild(container);
      this.cursorEl = container;
    }

    initTrails() {
      if (this.maxTrails <= 0) return;
      const trailContainer = document.createElement('div');
      trailContainer.className = 'cursor-trail-container';
      trailContainer.setAttribute('aria-hidden', 'true');
      this.cursorEl.appendChild(trailContainer);

      for (let i = 0; i < this.maxTrails; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        trailContainer.appendChild(dot);
        this.trailDots.push({
          el: dot,
          x: -100,
          y: -100,
          alpha: (1 - i / this.maxTrails) * 0.35
        });
      }
    }

    bindEvents() {
      // Track mouse coordinates
      window.addEventListener('mousemove', (e) => {
        this.pointer.x = e.clientX;
        this.pointer.y = e.clientY;

        if (!this.isVisible) {
          this.isVisible = true;
          this.cursorEl.classList.add('visible');
        }

        if (!this.isMagnetic) {
          this.ringTarget.x = this.pointer.x;
          this.ringTarget.y = this.pointer.y;
        } else if (this.magneticEl) {
          const rect = this.magneticEl.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const deltaX = (e.clientX - centerX) * this.magneticStrength;
          const deltaY = (e.clientY - centerY) * this.magneticStrength;

          this.ringTarget.x = centerX + deltaX;
          this.ringTarget.y = centerY + deltaY;

          if (!prefersReducedMotion) {
            this.magneticEl.style.transform = `translate3d(${deltaX * 0.45}px, ${deltaY * 0.45}px, 0)`;
          }
        }
      }, { passive: true });

      // Window blur/leave handling
      document.addEventListener('mouseleave', () => {
        this.isVisible = false;
        this.cursorEl.classList.remove('visible');
        this.resetMagnetic();
      });

      document.addEventListener('mouseenter', () => {
        this.isVisible = true;
        this.cursorEl.classList.add('visible');
      });

      // Interactive Elements Delegation
      document.addEventListener('mouseover', (e) => {
        const target = e.target;
        if (!target) return;

        // 1. Context Badges & States
        const certBtn = target.closest('[data-cert-target], .btn-certificate');
        const copyBtn = target.closest('[data-copy-target], .copy-btn');
        const keywordPill = target.closest('.keyword-pill, .orbit-keyword-node');
        const primaryBtn = target.closest('.btn-primary, .nav-cta');
        const secondaryBtn = target.closest('.btn-secondary');
        const navLink = target.closest('.nav-link, .brand-link');
        const soundBtn = target.closest('#sound-toggle');
        const modalClose = target.closest('#modal-close-btn, .keyword-reveal-close');
        const cardInteractive = target.closest('.about-card, .hack-card, .featured-experience-block, .social-item');

        if (certBtn) {
          this.setState('view', 'View');
          this.setMagnetic(certBtn);
        } else if (copyBtn) {
          this.setState('copy', 'Copy');
          this.setMagnetic(copyBtn);
        } else if (soundBtn) {
          this.setState('audio', 'Audio');
          this.setMagnetic(soundBtn);
        } else if (modalClose) {
          this.setState('close', 'Close');
          this.setMagnetic(modalClose);
        } else if (keywordPill) {
          this.setState('explore', 'Explore');
          this.setMagnetic(keywordPill);
        } else if (primaryBtn || secondaryBtn) {
          this.setState('explore', 'Explore');
          this.setMagnetic(primaryBtn || secondaryBtn);
        } else if (navLink) {
          this.setState('hover');
          this.setMagnetic(navLink);
        } else if (cardInteractive) {
          this.setState('card');
        } else if (target.closest('a, button, [role="button"]')) {
          this.setState('hover');
        }
      });

      document.addEventListener('mouseout', (e) => {
        const related = e.relatedTarget;
        if (!related || (!related.closest('a, button, [role="button"], .about-card, .hack-card, .keyword-pill, .orbit-keyword-node'))) {
          this.resetState();
          this.resetMagnetic();
        }
      });

      // Click pulse
      document.addEventListener('mousedown', () => {
        this.cursorEl.classList.add('active-click');
      });

      document.addEventListener('mouseup', () => {
        this.cursorEl.classList.remove('active-click');
      });
    }

    setState(state, labelText = '') {
      this.currentState = state;
      this.cursorEl.className = `custom-cursor visible state-${state}`;

      if (labelText) {
        this.badgeText.textContent = labelText;
        this.badge.style.display = 'flex';
      } else {
        this.badge.style.display = 'none';
        this.badgeText.textContent = '';
      }
    }

    resetState() {
      this.cursorEl.className = 'custom-cursor visible';
      this.currentState = '';
      this.badge.style.display = 'none';
      this.badgeText.textContent = '';
    }

    setMagnetic(el) {
      if (prefersReducedMotion) return;
      this.magneticEl = el;
      this.isMagnetic = true;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      this.ringTarget.x = centerX;
      this.ringTarget.y = centerY;
    }

    resetMagnetic() {
      if (this.magneticEl) {
        this.magneticEl.style.transform = '';
        this.magneticEl = null;
      }
      this.isMagnetic = false;
      this.magneticOffset.x = 0;
      this.magneticOffset.y = 0;
    }

    startLoop() {
      const render = () => {
        if (this.isVisible) {
          // Instant dot positioning
          this.dot.style.transform = `translate3d(${this.pointer.x}px, ${this.pointer.y}px, 0)`;

          // Lerp trailing ring
          const lerpFactor = this.isMagnetic ? 0.32 : 0.18;
          this.ringPos.x += (this.ringTarget.x - this.ringPos.x) * lerpFactor;
          this.ringPos.y += (this.ringTarget.y - this.ringPos.y) * lerpFactor;

          this.ring.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0)`;
          this.badge.style.transform = `translate3d(${this.ringPos.x}px, ${this.ringPos.y}px, 0)`;

          // Update motion trail dots
          if (this.trailDots.length > 0 && !prefersReducedMotion) {
            let prevX = this.pointer.x;
            let prevY = this.pointer.y;

            for (let i = 0; i < this.trailDots.length; i++) {
              const dot = this.trailDots[i];
              dot.x += (prevX - dot.x) * 0.45;
              dot.y += (prevY - dot.y) * 0.45;
              dot.el.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
              prevX = dot.x;
              prevY = dot.y;
            }
          }
        }

        requestAnimationFrame(render);
      };

      requestAnimationFrame(render);
    }
  }

  // Initialize cursor on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.PortfolioCursor = new InteractiveCursor();
    });
  } else {
    window.PortfolioCursor = new InteractiveCursor();
  }
})();
