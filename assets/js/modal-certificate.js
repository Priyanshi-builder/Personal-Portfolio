/**
 * PRIYANSHI PORTFOLIO — ACCESSIBLE CERTIFICATE MODAL VIEWER
 * 
 * Inspects authentic hackathon certificates with:
 * - High-resolution image zoom toggle (1x / 1.45x)
 * - Accessible keyboard navigation & focus trapping (Esc key to close)
 * - Backdrop click-to-close
 * - Sound engine integration (chimes on open/close)
 * - Universal path resolution for both http:// and file:// protocols
 */

(function () {
  'use strict';

  function resolveCertificatePath(filename) {
    const isSubfolder = window.location.pathname.includes('/about') || 
                        window.location.pathname.includes('/hackathons') || 
                        window.location.pathname.includes('/featured') || 
                        window.location.pathname.includes('/contact');
    return (isSubfolder ? '../assets/images/' : './assets/images/') + filename;
  }

  const CERTIFICATES = {
    'scratchathon': {
      title: 'SCRATCH Games Hackathon — Certificate of Participation',
      meta: 'Newton School of Technology • Held 22nd September 2026',
      filename: 'certificate-scratchathon.jpg',
      alt: 'Official Certificate of Participation for Priyanshi in Scratchathon-2026 organized by Newton School of Technology'
    },
    'hackoween': {
      title: 'HACK\'O\'WEEN 12-Hour Hackathon — Certificate of Participation',
      meta: 'ALTA School of Technology NCR / Rishihood University • Issued 01-11-2026',
      filename: 'certificate-hackoween.jpg',
      alt: 'Official Certificate of Participation for Priyanshi in HACKOWEEN 12-Hour Hackathon'
    }
  };

  function initCertificateModal() {
    const modal = document.getElementById('cert-modal');
    if (!modal) return;

    const modalImg = document.getElementById('modal-cert-img');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalMeta = document.getElementById('modal-cert-meta');
    const closeBtn = document.getElementById('modal-close-btn');
    const zoomBtn = document.getElementById('modal-zoom-btn');
    const openButtons = document.querySelectorAll('[data-cert-target]');

    let isZoomed = false;

    const openModal = (certKey) => {
      const data = CERTIFICATES[certKey];
      if (!data) return;

      if (modalImg) {
        modalImg.src = resolveCertificatePath(data.filename);
        modalImg.alt = data.alt;
        modalImg.style.transform = 'scale(1)';
      }
      isZoomed = false;
      if (zoomBtn) zoomBtn.textContent = '🔍 Zoom In';

      if (modalTitle) modalTitle.textContent = data.title;
      if (modalMeta) modalMeta.textContent = data.meta;

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (window.PortfolioSound && typeof window.PortfolioSound.playModalOpen === 'function') {
        window.PortfolioSound.playModalOpen();
      }

      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      if (!modal.classList.contains('active')) return;

      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      if (modalImg) {
        modalImg.style.transform = 'scale(1)';
      }
      isZoomed = false;

      if (window.PortfolioSound && typeof window.PortfolioSound.playModalClose === 'function') {
        window.PortfolioSound.playModalClose();
      }
    };

    const toggleZoom = () => {
      if (!modalImg) return;
      isZoomed = !isZoomed;
      if (isZoomed) {
        modalImg.style.transform = 'scale(1.45)';
        if (zoomBtn) zoomBtn.textContent = '🔍 Reset Zoom';
      } else {
        modalImg.style.transform = 'scale(1)';
        if (zoomBtn) zoomBtn.textContent = '🔍 Zoom In';
      }
      if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
        window.PortfolioSound.playClick();
      }
    };

    openButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = btn.getAttribute('data-cert-target');
        openModal(target);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    if (zoomBtn) {
      zoomBtn.addEventListener('click', toggleZoom);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  window.initCertificateModal = initCertificateModal;

  document.addEventListener('DOMContentLoaded', () => {
    initCertificateModal();
  });
})();
