/**
 * PRIYANSHI PORTFOLIO — HOMEPAGE 3D & KINETIC INTERACTIONS
 * Features:
 * 1. 3D Mouse & Touch Parallax with Specular Glare Sheen
 * 2. Multi-layer Z-Depth Floating Badges
 * 3. 9 Interactive Kinetic Keywords with contextual micro-reveals
 * 4. Safe lifecycle management (auto-cancels RAF loops on route change)
 */

(function () {
  'use strict';

  const KEYWORD_DATA = {
    'Technology': {
      title: 'Technology as a Canvas',
      tag: 'Foundation & Tools',
      quote: '"Not just lines of code, but the architecture through which human intent becomes tangible."',
      body: 'Understanding the core mechanisms of computing, Python scripting, and web technologies. To me, technology is the medium through which creative and analytical ideas become tangible solutions.'
    },
    'AI': {
      title: 'Artificial Intelligence & Exploration',
      tag: 'B.Tech Specialisation',
      quote: '"Augmenting human cognition rather than replacing human creativity."',
      body: 'Studying AI fundamentals at Newton School of Technology. I am particularly fascinated by how AI-assisted workflows and intelligent systems can augment human problem-solving and decision-making.'
    },
    'Creativity': {
      title: 'Visual Thinking & Aesthetic Sense',
      tag: 'Design & Expression',
      quote: '"Design is the silent ambassador of clarity and credibility."',
      body: 'Bringing visual structure, presentation craft, and UI/UX clarity to technical projects. Clean design turns complex ideas into something people can easily understand, trust, and connect with.'
    },
    'Business': {
      title: 'Real-World Value & Viability',
      tag: 'Strategic Perspective',
      quote: '"Brilliant ideas matter when they solve problems people actually feel."',
      body: 'A great product needs more than clean code—it needs real-world relevance. I explore market needs, user pain points, and how technical prototypes solve genuine business problems.'
    },
    'Curiosity': {
      title: 'Relentless Questioning',
      tag: 'Core Driver',
      quote: '"Asking why things fail is the fastest shortcut to knowing how to build them."',
      body: 'I thrive on asking "Why?" and "How does this actually work?" Diving into unfamiliar topics, testing assumptions, and seeking deeper clarity beyond surface-level answers.'
    },
    'Exploration': {
      title: 'Venturing Beyond the Familiar',
      tag: 'Mindset',
      quote: '"Growth only happens outside comfortable boundaries."',
      body: 'From participating in three hackathons to experimenting with new software workflows, I believe real growth happens when you step out of passive theory into active discovery.'
    },
    'Learning': {
      title: 'The Continuous Growth Loop',
      tag: 'Philosophy',
      quote: '"Learn → Apply → Experiment → Grow."',
      body: 'My guiding model: Learn → Apply → Experiment → Grow. Combining university coursework with collaborative hackathon sprints and hands-on portfolio building.'
    },
    'Building': {
      title: 'Crafting Practical Artifacts',
      tag: 'Execution',
      quote: '"Momentum is built through shipping, not wishing."',
      body: 'Transforming ideas from whiteboard sketches and pitch decks into working implementations. Focused on building strong consistency, execution habits, and technical confidence.'
    },
    'Problem-Solving': {
      title: 'Structured Logical Thinking',
      tag: 'Analytical Approach',
      quote: '"Deconstruct the ambiguity before proposing the solution."',
      body: 'Breaking down large, ambiguous challenges into clear problem statements, evaluating constraints, exploring creative alternatives, and pitching well-reasoned solutions.'
    }
  };

  let homeRafId = null;

  function stopHome3D() {
    if (homeRafId) {
      cancelAnimationFrame(homeRafId);
      homeRafId = null;
    }
  }

  function initHome3D() {
    stopHome3D();

    const stage = document.querySelector('.hero-stage');
    const portrait = document.querySelector('.portrait-3d-wrapper');
    const img = document.querySelector('.portrait-img');
    const glare = document.querySelector('.portrait-glare');
    const floatingTag = document.querySelector('.portrait-floating-tag');
    const floatingBadges = document.querySelectorAll('.portrait-orbit-badge');

    if (stage && portrait) {
      let bounds = portrait.getBoundingClientRect();
      const updateBounds = () => {
        if (portrait.isConnected) {
          bounds = portrait.getBoundingClientRect();
        }
      };
      window.addEventListener('resize', updateBounds, { passive: true });

      let currentTiltX = 0;
      let currentTiltY = 0;
      let targetTiltX = 0;
      let targetTiltY = 0;
      let glareX = 50;
      let glareY = 50;

      const handleMouseMove = (e) => {
        if (!portrait.isConnected) return;
        const mouseX = e.clientX - bounds.left;
        const mouseY = e.clientY - bounds.top;

        const pctX = mouseX / bounds.width - 0.5;
        const pctY = mouseY / bounds.height - 0.5;

        targetTiltX = -pctY * 16;
        targetTiltY = pctX * 16;

        glareX = (mouseX / bounds.width) * 100;
        glareY = (mouseY / bounds.height) * 100;
      };

      const handleMouseLeave = () => {
        targetTiltX = 0;
        targetTiltY = 0;
      };

      stage.addEventListener('mousemove', handleMouseMove, { passive: true });
      stage.addEventListener('mouseleave', handleMouseLeave, { passive: true });

      const animatePortrait = () => {
        if (!portrait.isConnected) {
          stopHome3D();
          return;
        }

        currentTiltX += (targetTiltX - currentTiltX) * 0.1;
        currentTiltY += (targetTiltY - currentTiltY) * 0.1;

        portrait.style.transform = `perspective(1100px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;

        if (img) {
          img.style.transform = `scale(1.05) translate(${(-currentTiltY * 0.5).toFixed(1)}px, ${(currentTiltX * 0.5).toFixed(1)}px)`;
        }

        if (glare) {
          glare.style.background = `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255, 255, 255, 0.22) 0%, rgba(108, 99, 255, 0.08) 45%, transparent 70%)`;
        }

        if (floatingTag) {
          floatingTag.style.transform = `translateZ(40px) translate(${(currentTiltY * 0.7).toFixed(1)}px, ${(-currentTiltX * 0.7).toFixed(1)}px)`;
        }

        floatingBadges.forEach((badge, idx) => {
          const factor = (idx + 1) * 0.45;
          badge.style.transform = `translateZ(${25 + idx * 15}px) translate(${(-currentTiltY * factor).toFixed(1)}px, ${(currentTiltX * factor).toFixed(1)}px)`;
        });

        homeRafId = requestAnimationFrame(animatePortrait);
      };

      homeRafId = requestAnimationFrame(animatePortrait);
    }

    // KINETIC KEYWORD INTERACTION
    const keywordPills = document.querySelectorAll('.keyword-pill');
    const revealBox = document.getElementById('keyword-reveal');
    const revealTitle = document.getElementById('reveal-title');
    const revealTag = document.getElementById('reveal-tag');
    const revealQuote = document.getElementById('reveal-quote');
    const revealBody = document.getElementById('reveal-body');
    const revealClose = document.getElementById('reveal-close');

    if (keywordPills.length && revealBox) {
      keywordPills.forEach((pill) => {
        const trigger = () => {
          const keyword = pill.getAttribute('data-keyword');
          const data = KEYWORD_DATA[keyword];
          if (!data) return;

          keywordPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');

          if (revealTitle) revealTitle.textContent = data.title;
          if (revealTag) revealTag.textContent = data.tag;
          if (revealQuote) revealQuote.textContent = data.quote;
          if (revealBody) revealBody.textContent = data.body;

          revealBox.classList.add('active');
          revealBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };

        pill.onclick = trigger;
        pill.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        };
      });

      if (revealClose) {
        revealClose.onclick = () => {
          revealBox.classList.remove('active');
          keywordPills.forEach(p => p.classList.remove('active'));
        };
      }
    }
  }

  window.initHome3D = initHome3D;
  window.stopHome3D = stopHome3D;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome3D);
  } else {
    initHome3D();
  }
})();
