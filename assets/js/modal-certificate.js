/**
 * PRIYANSHI PORTFOLIO — ACCESSIBLE CERTIFICATE MODAL VIEWER
 * Features:
 * - Dynamic injection fallback (ensures modal is ALWAYS available even across SPA routes)
 * - Zero-distortion high-resolution inspection
 * - Zoom toggle (1.0x / 1.5x) with direct click-to-zoom on image
 * - Accessible keyboard navigation & Escape key handling
 * - Clean focus management and background scroll lock
 */

(function () {
  'use strict';

  const CERTIFICATES = {
    'scratchathon': {
      title: 'SCRATCH Games Hackathon — Certificate of Participation',
      meta: 'Newton School of Technology • Held 22nd September 2026',
      authority: 'Issued by Mr. Sahil Agarwal (Dir. Academics) & Mr. Abhishek Rathi (Dir. Operations)',
      src: '/assets/images/certificate-scratchathon.jpg',
      alt: 'Official Certificate of Participation for Priyanshi in Scratchathon-2026 by Newton School of Technology'
    },
    'hackoween': {
      title: 'HACK\'O\'WEEN 12-Hour Hackathon — Certificate of Participation',
      meta: 'ALTA School of Technology NCR / Rishihood University • Issued 01-11-2026',
      authority: 'Issued by Ashish Munjal (Founder) • Powered by Unstop',
      src: '/assets/images/certificate-hackoween.jpg',
      alt: 'Official Certificate of Participation for Priyanshi in HACKOWEEN 12-Hour Hackathon'
    }
  };

  let modalElement = null;
  let isZoomed = false;

  function ensureModalDOM() {
    let modal = document.getElementById('cert-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cert-modal';
      modal.className = 'certificate-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('aria-labelledby', 'modal-cert-title');
      modal.innerHTML = `
        <div class="modal-content-box">
          <div class="modal-header">
            <div class="modal-title-group">
              <h3 id="modal-cert-title" class="modal-cert-title">Certificate</h3>
              <span id="modal-cert-meta" class="modal-cert-meta">Verified Credential</span>
              <span id="modal-cert-authority" class="modal-cert-authority"></span>
            </div>
            <div class="modal-controls">
              <button id="modal-zoom-btn" class="modal-zoom-btn" type="button" aria-label="Toggle zoom">Zoom 1.5x</button>
              <button id="modal-close-btn" class="modal-close-btn" aria-label="Close certificate viewer">✕</button>
            </div>
          </div>
          <div class="modal-img-container">
            <img id="modal-cert-img" src="" alt="Hackathon Certificate preview">
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    modalElement = modal;
    bindModalInternalEvents(modal);
    return modal;
  }

  function setZoom(zoomed) {
    isZoomed = zoomed;
    const modalImg = document.getElementById('modal-cert-img');
    const zoomBtn = document.getElementById('modal-zoom-btn');
    if (modalImg) {
      modalImg.style.transform = isZoomed ? 'scale(1.45)' : 'scale(1)';
      modalImg.style.cursor = isZoomed ? 'zoom-out' : 'zoom-in';
    }
    if (zoomBtn) {
      zoomBtn.textContent = isZoomed ? 'Zoom 1.0x' : 'Zoom 1.5x';
    }
  }

  function openCertificateModal(certKey) {
    const data = CERTIFICATES[certKey];
    if (!data) return;

    const modal = ensureModalDOM();
    const modalImg = document.getElementById('modal-cert-img');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalMeta = document.getElementById('modal-cert-meta');
    const modalAuthority = document.getElementById('modal-cert-authority');
    const closeBtn = document.getElementById('modal-close-btn');

    if (modalImg) {
      modalImg.src = data.src;
      modalImg.alt = data.alt;
    }
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalMeta) modalMeta.textContent = data.meta;
    if (modalAuthority) modalAuthority.textContent = data.authority || '';

    setZoom(false);
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) closeBtn.focus();
  }

  function closeCertificateModal() {
    const modal = document.getElementById('cert-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    setZoom(false);
  }

  function bindModalInternalEvents(modal) {
    const closeBtn = modal.querySelector('#modal-close-btn');
    const zoomBtn = modal.querySelector('#modal-zoom-btn');
    const modalImg = modal.querySelector('#modal-cert-img');

    if (closeBtn) closeBtn.onclick = closeCertificateModal;
    if (zoomBtn) zoomBtn.onclick = () => setZoom(!isZoomed);
    if (modalImg) modalImg.onclick = () => setZoom(!isZoomed);

    modal.onclick = (e) => {
      if (e.target === modal) {
        closeCertificateModal();
      }
    };
  }

  // Global Delegated Handler for all certificate buttons
  document.addEventListener('click', (e) => {
    const certBtn = e.target.closest('[data-cert-target]');
    if (certBtn) {
      e.preventDefault();
      const target = certBtn.getAttribute('data-cert-target');
      openCertificateModal(target);
    }
  });

  // Global Escape key listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('cert-modal');
      if (modal && modal.classList.contains('active')) {
        closeCertificateModal();
      }
    }
  });

  function initCertificateModal() {
    ensureModalDOM();
  }

  window.initCertificateModal = initCertificateModal;
  window.openCertificateModal = openCertificateModal;
  window.closeCertificateModal = closeCertificateModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertificateModal);
  } else {
    initCertificateModal();
  }
})();
