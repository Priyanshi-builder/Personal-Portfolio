/**
 * PRIYANSHI PORTFOLIO — PAGE-SPECIFIC INTERACTIVE MODULES
 * 
 * Distinct interaction architectures per page:
 * - About: Interactive 4-Stage Learning Loop & Exploration Card Highlighting
 * - Hackathons: Category Filter (All / Completed / Upcoming), Scroll-linked Glowing Timeline & 3D Tilt
 * - Featured: Interactive Sprint Phase Navigator & Effort Distribution Meters for SIH & Hack-o-Ween
 * - Contact: Interactive 3D Quantum Gyroscope with Physics & Magnetic Social Cards
 */

(function () {
  'use strict';

  const PHILOSOPHY_DATA = {
    '1': {
      title: 'Stage 01: Learn',
      subtitle: 'Absorbing Core Computing Principles',
      text: 'Deeply internalizing computing principles, Python programming, and AI foundations at Newton School of Technology, while continuously studying real-world system designs.'
    },
    '2': {
      title: 'Stage 02: Apply',
      subtitle: 'Building Hands-On Artifacts',
      text: 'Transforming abstract theory into working code, structured presentation decks, and practical interfaces rather than passive consumption.'
    },
    '3': {
      title: 'Stage 03: Experiment',
      subtitle: 'Venturing into High-Velocity Sprints',
      text: 'Entering overnight hackathons like Hack-o-Ween and national arenas like SIH to test ideas under tournament pressure, strict deadlines, and live jury evaluation.'
    },
    '4': {
      title: 'Stage 04: Grow',
      subtitle: 'Self-Reflection & Evolution',
      text: 'Conducting honest self-evaluations after every challenge, acknowledging beginner gaps, refining technical stamina, and feeding insights directly into the next learning cycle.'
    }
  };

  const SPRINT_PHASES = {
    'sih': {
      '1': { name: 'The Challenge & Understanding', effort: '25%', deliverable: 'Problem space deconstruction, user persona mapping & viability analysis' },
      '2': { name: 'Research & Exploration', effort: '25%', deliverable: 'Benchmarking existing solutions, gathering domain data & constraint evaluation' },
      '3': { name: 'Ideation & Concept Convergence', effort: '20%', deliverable: 'Collaborative team brainstorming, architectural trade-offs, solution formulation' },
      '4': { name: 'PPT Design & Stage Pitching', effort: '30%', deliverable: 'High-impact visual slide deck, narrative structure & stage defense before university panel' }
    },
    'hackoween': {
      '1': { name: 'Midnight Brainstorming & Scoping', effort: '25%', deliverable: 'Sprint scoping, rapid theme breakdown & user journey formulation under 12-hour clock' },
      '2': { name: 'Idea Exploration & Filtering', effort: '20%', deliverable: 'Evaluating feasibility, weeding out complex roadblocks & converging on target build' },
      '3': { name: 'All-Night PPT Design', effort: '35%', deliverable: 'Constructing narrative slide deck through the night, typography & visual hierarchy' },
      '4': { name: 'Dawn Stage Pitching', effort: '20%', deliverable: 'Live morning presentation, product defense & answering jury queries under sleep deprivation' }
    }
  };

  class PageInteractions {
    constructor() {
      this.init();
    }

    init() {
      this.refresh();
    }

    refresh() {
      const path = window.location.pathname.replace(/\/$/, '') || '/';

      if (path === '/about') {
        this.initAboutPage();
      } else if (path === '/hackathons') {
        this.initHackathonsPage();
      } else if (path === '/featured') {
        this.initFeaturedPage();
      } else if (path === '/contact') {
        this.initContactPage();
      }
    }

    /* =========================================================================
       1. ABOUT PAGE INTERACTIONS
       ========================================================================= */
    initAboutPage() {
      // 4-Stage Learning Loop
      const steps = document.querySelectorAll('.philo-step');
      const detailTitle = document.getElementById('philo-detail-title');
      const detailSubtitle = document.getElementById('philo-detail-sub');
      const detailText = document.getElementById('philo-detail-text');

      if (steps.length) {
        steps.forEach((step) => {
          step.addEventListener('click', () => {
            const stage = step.getAttribute('data-stage') || '1';
            const data = PHILOSOPHY_DATA[stage];
            if (!data) return;

            steps.forEach(s => s.classList.remove('active-step'));
            step.classList.add('active-step');

            if (detailTitle) detailTitle.textContent = data.title;
            if (detailSubtitle) detailSubtitle.textContent = data.subtitle;
            if (detailText) detailText.textContent = data.text;

            if (window.PortfolioSound && typeof window.PortfolioSound.playHover === 'function') {
              window.PortfolioSound.playHover();
            }
          });
        });
      }

      // Interactive Exploration Cards
      const exploreCards = document.querySelectorAll('.explore-card');
      exploreCards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          exploreCards.forEach(c => c.classList.remove('focused'));
          card.classList.add('focused');
        });
        card.addEventListener('mouseleave', () => {
          card.classList.remove('focused');
        });
      });
    }

    /* =========================================================================
       2. HACKATHONS PAGE INTERACTIONS
       ========================================================================= */
    initHackathonsPage() {
      // Category Filter (All / Completed / Upcoming)
      const filterPills = document.querySelectorAll('.filter-pill');
      const completedSection = document.getElementById('completed-hackathons-section');
      const upcomingSection = document.getElementById('upcoming-hackathons-section');
      const hackCards = document.querySelectorAll('.hack-card');

      if (filterPills.length) {
        filterPills.forEach((pill) => {
          pill.addEventListener('click', () => {
            const filter = pill.getAttribute('data-filter');

            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
              window.PortfolioSound.playClick();
            }

            if (filter === 'all') {
              if (completedSection) completedSection.style.display = 'block';
              if (upcomingSection) upcomingSection.style.display = 'block';
              hackCards.forEach(card => card.style.display = 'flex');
            } else if (filter === 'completed') {
              if (completedSection) completedSection.style.display = 'block';
              if (upcomingSection) upcomingSection.style.display = 'none';
              hackCards.forEach((card) => {
                card.style.display = card.classList.contains('upcoming') ? 'none' : 'flex';
              });
            } else if (filter === 'upcoming') {
              if (completedSection) completedSection.style.display = 'none';
              if (upcomingSection) upcomingSection.style.display = 'block';
              hackCards.forEach((card) => {
                card.style.display = card.classList.contains('upcoming') ? 'flex' : 'none';
              });
            }
          });
        });
      }

      // 3D Card Tilt
      hackCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    /* =========================================================================
       3. FEATURED PAGE INTERACTIONS
       ========================================================================= */
    initFeaturedPage() {
      ['sih', 'hackoween'].forEach((prefix) => {
        const stepCards = document.querySelectorAll(`.exp-step-card[data-exp="${prefix}"]`);
        const meter = document.querySelector(`.effort-meter-fill[data-exp="${prefix}"]`);
        const label = document.querySelector(`.effort-meter-label[data-exp="${prefix}"]`);
        const deliverable = document.querySelector(`.phase-deliverable-text[data-exp="${prefix}"]`);

        if (stepCards.length) {
          stepCards.forEach((card) => {
            card.addEventListener('click', () => {
              const phase = card.getAttribute('data-phase') || '1';
              const info = SPRINT_PHASES[prefix][phase];
              if (!info) return;

              stepCards.forEach(c => c.classList.remove('active-step-card'));
              card.classList.add('active-step-card');

              if (meter) meter.style.width = info.effort;
              if (label) label.textContent = `${info.name} • ${info.effort} Focus`;
              if (deliverable) deliverable.textContent = `Deliverable: ${info.deliverable}`;

              if (window.PortfolioSound && typeof window.PortfolioSound.playHover === 'function') {
                window.PortfolioSound.playHover();
              }
            });
          });
        }
      });
    }

    /* =========================================================================
       4. CONTACT PAGE INTERACTIONS
       ========================================================================= */
    initContactPage() {
      const visualWrapper = document.querySelector('.contact-cube-wrapper');
      const rings = document.querySelectorAll('.spatial-ring, .spatial-ring-2, .spatial-core');

      if (visualWrapper && rings.length) {
        visualWrapper.addEventListener('mousemove', (e) => {
          const rect = visualWrapper.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;

          rings[0].style.transform = `rotateX(${y * 120}deg) rotateY(${x * 120}deg) scale(1.08)`;
          if (rings[1]) rings[1].style.transform = `rotateY(${y * 140}deg) rotateX(${x * 140}deg) scale(1.12)`;
        });

        visualWrapper.addEventListener('mouseenter', () => {
          visualWrapper.classList.add('quantum-hyperdrive');
          if (window.PortfolioSound && typeof window.PortfolioSound.playHover === 'function') {
            window.PortfolioSound.playHover();
          }
        });

        visualWrapper.addEventListener('mouseleave', () => {
          visualWrapper.classList.remove('quantum-hyperdrive');
          rings.forEach(r => r.style.transform = '');
        });
      }
    }
  }

  // Global exposure
  window.PageInteractions = new PageInteractions();
})();
