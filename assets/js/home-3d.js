/**
 * PRIYANSHI PORTFOLIO — HOMEPAGE 3D & FLOATING ORBITING KEYWORDS ENGINE
 * 
 * Features:
 * 1. 3D Portrait Parallax & Depth Lighting:
 *    - Mouse-driven 3D card tilt with smooth lerp physics
 *    - Layered depth translation (frame, image, specular glare, floating info tag)
 * 2. 10 Floating Orbiting Interactive Keywords:
 *    - AI, Technology, Creativity, Innovation, Business, Curiosity, Design, Learning, Problem Solving, Building
 *    - Dynamic sinusoidal floating orbits with 3D depth parallax
 *    - Hover magnetic attraction & glow
 *    - Click-to-reveal detailed insight panel with sound integration
 */

(function () {
  'use strict';

  const KEYWORD_DATA = {
    'AI': {
      title: 'Artificial Intelligence & Exploration',
      tag: 'B.Tech Specialisation • Curiosity',
      body: 'Studying core AI concepts and intelligent systems at Newton School of Technology. I am particularly fascinated by how AI-assisted workflows and neural models can augment human problem-solving, automate tedious patterns, and unlock new creative frontiers.'
    },
    'Technology': {
      title: 'Technology as a Creative Canvas',
      tag: 'Computing Foundations • Tools',
      body: 'Understanding the underlying architecture of modern computing, Python scripting, and web systems. To me, technology is the ultimate medium where analytical logic and creative vision merge to build tangible, functional solutions.'
    },
    'Creativity': {
      title: 'Visual Thinking & Aesthetic Craft',
      tag: 'Design & Expression',
      body: 'Bringing visual structure, typography harmony, and storytelling clarity to technical concepts. Whether designing presentations or crafting interfaces, thoughtful aesthetics make complex ideas intuitive, credible, and memorable.'
    },
    'Innovation': {
      title: 'Challenging Assumptions & Ideating',
      tag: 'Mindset & Discovery',
      body: 'Exploring fresh angles on familiar challenges. In competitions like the Smart India Hackathon and Hack-o-Ween, innovation began with deeply questioning problem constraints and developing differentiated, feasible approaches.'
    },
    'Business': {
      title: 'Real-World Viability & Utility',
      tag: 'Strategic Perspective',
      body: 'A technological prototype only matters if it solves a real problem for real people. I am driven to understand business dynamics, customer pain points, sustainable unit economics, and how practical ventures take root.'
    },
    'Curiosity': {
      title: 'Relentless Exploration & Questioning',
      tag: 'Core Driver',
      body: 'I thrive on asking "Why?" and "How does this actually operate?" Diving into unfamiliar fields, testing hypotheses, and seeking deeper first-principles understanding beyond surface-level answers.'
    },
    'Design': {
      title: 'Human-Centered UI/UX & Flow',
      tag: 'Empathy & Interaction',
      body: 'Designing experiences that prioritize clarity, ease of use, and visual delight. Believing that technology should feel natural, accessible, and respectful of the user\'s attention.'
    },
    'Learning': {
      title: 'The Continuous Growth Loop',
      tag: 'Philosophy & Discipline',
      body: 'My guiding framework: Learn core principles → Apply in working projects → Experiment in high-velocity hackathons → Reflect, refine, and grow. Every challenge is feedback for the next cycle.'
    },
    'Problem Solving': {
      title: 'Structured Logical Framing',
      tag: 'Analytical Approach',
      body: 'Breaking down large, ambiguous problem statements into clear constraints, root causes, and verifiable milestones. Formulating well-reasoned arguments and defending them during live pitching.'
    },
    'Building': {
      title: 'Translating Concepts into Reality',
      tag: 'Execution & Craft',
      body: 'Moving beyond passive theory to create working artifacts, clean presentation decks, and structured code repositories. Focused on building strong consistency, follow-through, and technical stamina.'
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHome3D() {
    const stage = document.querySelector('.hero-stage');
    const portrait = document.getElementById('hero-portrait');
    const img = document.querySelector('.portrait-img');
    const floatingTag = document.querySelector('.portrait-floating-tag');
    const glare = document.querySelector('.portrait-glare');

    /* =========================================================================
       1. 3D PORTRAIT TILT WITH PHYSICS SMOOTHING
       ========================================================================= */
    if (stage && portrait && !prefersReducedMotion) {
      let bounds = portrait.getBoundingClientRect();
      const updateBounds = () => { bounds = portrait.getBoundingClientRect(); };
      window.addEventListener('resize', updateBounds, { passive: true });

      let currentTiltX = 0;
      let currentTiltY = 0;
      let targetTiltX = 0;
      let targetTiltY = 0;

      const handleMouseMove = (e) => {
        const mouseX = e.clientX - bounds.left;
        const mouseY = e.clientY - bounds.top;

        const pctX = mouseX / bounds.width - 0.5;
        const pctY = mouseY / bounds.height - 0.5;

        // Max tilt degrees: +/- 15deg
        targetTiltX = -pctY * 16;
        targetTiltY = pctX * 16;

        if (glare) {
          glare.style.opacity = '0.35';
          glare.style.transform = `translate(${pctX * 60}px, ${pctY * 60}px)`;
        }
      };

      const handleMouseLeave = () => {
        targetTiltX = 0;
        targetTiltY = 0;
        if (glare) glare.style.opacity = '0';
      };

      stage.addEventListener('mousemove', handleMouseMove, { passive: true });
      stage.addEventListener('mouseleave', handleMouseLeave, { passive: true });

      let isLoopRunning = true;
      const animateTilt = () => {
        if (!isLoopRunning) return;

        currentTiltX += (targetTiltX - currentTiltX) * 0.1;
        currentTiltY += (targetTiltY - currentTiltY) * 0.1;

        portrait.style.transform = `perspective(1000px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;

        if (img) {
          img.style.transform = `scale(1.05) translate(${(-currentTiltY * 0.5).toFixed(1)}px, ${(currentTiltX * 0.5).toFixed(1)}px)`;
        }
        if (floatingTag) {
          floatingTag.style.transform = `translateZ(38px) translate(${(currentTiltY * 0.7).toFixed(1)}px, ${(-currentTiltX * 0.7).toFixed(1)}px)`;
        }

        requestAnimationFrame(animateTilt);
      };

      requestAnimationFrame(animateTilt);
    }

    /* =========================================================================
       2. FLOATING ORBITING KEYWORDS INTERACTION
       ========================================================================= */
    const keywordNodes = document.querySelectorAll('.orbit-keyword-node, .keyword-pill');
    const revealBox = document.getElementById('keyword-reveal');
    const revealTitle = document.getElementById('reveal-title');
    const revealTag = document.getElementById('reveal-tag');
    const revealBody = document.getElementById('reveal-body');
    const revealClose = document.getElementById('reveal-close');

    if (keywordNodes.length && revealBox) {
      keywordNodes.forEach((node) => {
        node.addEventListener('click', () => {
          const key = node.getAttribute('data-keyword');
          const data = KEYWORD_DATA[key];
          if (!data) return;

          // Update active state
          keywordNodes.forEach(n => n.classList.remove('active'));
          node.classList.add('active');

          // Sound trigger
          if (window.PortfolioSound && typeof window.PortfolioSound.playKeyword === 'function') {
            window.PortfolioSound.playKeyword();
          }

          // Populate reveal drawer
          if (revealTitle) revealTitle.textContent = data.title;
          if (revealTag) revealTag.textContent = data.tag;
          if (revealBody) revealBody.textContent = data.body;

          revealBox.classList.add('active');
          revealBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      if (revealClose) {
        revealClose.addEventListener('click', () => {
          revealBox.classList.remove('active');
          keywordNodes.forEach(n => n.classList.remove('active'));
          if (window.PortfolioSound && typeof window.PortfolioSound.playClick === 'function') {
            window.PortfolioSound.playClick();
          }
        });
      }
    }

    /* =========================================================================
       3. SUBTLE SINUSOIDAL FLOATING KEYWORDS PHYSICS
       ========================================================================= */
    const orbitingNodes = document.querySelectorAll('.orbit-keyword-node');
    if (orbitingNodes.length && !prefersReducedMotion) {
      let floatTime = 0;
      const floatLoop = () => {
        floatTime += 0.02;
        orbitingNodes.forEach((node, index) => {
          const speed = 0.8 + (index % 3) * 0.3;
          const offset = index * 0.9;
          const dy = Math.sin(floatTime * speed + offset) * 8;
          const dx = Math.cos(floatTime * (speed * 0.7) + offset) * 5;
          node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        requestAnimationFrame(floatLoop);
      };
      requestAnimationFrame(floatLoop);
    }
  }

  // Expose to window for SPA transitions
  window.initHome3D = initHome3D;

  document.addEventListener('DOMContentLoaded', () => {
    initHome3D();
  });
})();
