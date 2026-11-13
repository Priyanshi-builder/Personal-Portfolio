/**
 * PRIYANSHI PORTFOLIO — PERSISTENT 3D SPATIAL SCENE MANAGER
 * High-performance 3D projection engine with floating faceted crystal polyhedra,
 * dynamic caustic lighting, and route-aware camera navigation.
 * Zero external dependencies — runs offline at 60-120 FPS.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 3D Math Utilities
  function rotateX(p, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: p.x, y: p.y * cos - p.z * sin, z: p.y * sin + p.z * cos };
  }

  function rotateY(p, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: p.x * cos + p.z * sin, y: p.y, z: -p.x * sin + p.z * cos };
  }

  function rotateZ(p, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: p.x * cos - p.y * sin, y: p.x * sin + p.y * cos, z: p.z };
  }

  // Octahedron 3D Geometry Definition
  const OCTAHEDRON_VERTICES = [
    { x: 0, y: -1, z: 0 },
    { x: 1, y: 0, z: 0 },
    { x: 0, y: 0, z: 1 },
    { x: -1, y: 0, z: 0 },
    { x: 0, y: 0, z: -1 },
    { x: 0, y: 1, z: 0 }
  ];

  const OCTAHEDRON_FACES = [
    [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
    [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
  ];

  class WebGLBackground {
    constructor() {
      this.container = document.getElementById('webgl-canvas-container');
      this.canvas = document.getElementById('webgl-canvas');
      if (!this.container || !this.canvas) return;

      this.isLowPower = prefersReducedMotion || /Mobi|Android/i.test(navigator.userAgent);
      this.isActive = true;
      this.animationFrameId = null;

      // Mouse & Camera interpolation
      this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      this.camera = { x: 0, y: 0, z: 400, targetX: 0, targetY: 0, targetZ: 400 };

      // Route targets
      this.routeTargets = {
        '/': { x: 0, y: 0, z: 400 },
        '/about': { x: -40, y: 20, z: 460 },
        '/hackathons': { x: 45, y: -25, z: 380 },
        '/featured': { x: 0, y: 50, z: 440 },
        '/contact': { x: 0, y: -35, z: 360 }
      };

      this.init();
    }

    init() {
      try {
        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) throw new Error('2D Context unavailable');

        this.initParticles();
        this.init3DCrystals();
        this.bindEvents();
        this.resize();
        this.startLoop();
      } catch (err) {
        console.warn('WebGLScene fallback active', err);
        if (this.container) this.container.style.display = 'none';
      }
    }

    initParticles() {
      const count = this.isLowPower ? 30 : 65;
      this.particles = [];
      const colors = ['#6C63FF', '#00D4B1', '#8E87FF', '#44F0D3'];

      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          z: Math.random() * 2 + 0.5,
          radius: Math.random() * 2.0 + 0.7,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.4 + 0.15
        });
      }
    }

    init3DCrystals() {
      // Create floating 3D polyhedral crystals scattered spatially
      this.crystals = [
        { x: -window.innerWidth * 0.28, y: -window.innerHeight * 0.2, z: 50, scale: 38, rx: 0.01, ry: 0.015, rz: 0.008, color: '#6C63FF', alpha: 0.25 },
        { x: window.innerWidth * 0.35, y: window.innerHeight * 0.15, z: -30, scale: 52, rx: -0.012, ry: 0.008, rz: 0.01, color: '#00D4B1', alpha: 0.22 },
        { x: window.innerWidth * 0.22, y: -window.innerHeight * 0.32, z: 80, scale: 28, rx: 0.015, ry: -0.012, rz: 0.005, color: '#8E87FF', alpha: 0.2 },
        { x: -window.innerWidth * 0.32, y: window.innerHeight * 0.28, z: -10, scale: 34, rx: 0.009, ry: 0.014, rz: -0.01, color: '#00D4B1', alpha: 0.18 }
      ];
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize(), { passive: true });

      if (!prefersReducedMotion) {
        window.addEventListener('mousemove', (e) => {
          this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 45;
          this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 45;
        }, { passive: true });
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.isActive = false;
          if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
        } else {
          this.isActive = true;
          this.startLoop();
        }
      });
    }

    resize() {
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
      this.fov = Math.min(this.width, this.height) * 0.85;
    }

    setRoute(route) {
      const normalizedRoute = route.endsWith('/') && route.length > 1 ? route.slice(0, -1) : route;
      const target = this.routeTargets[normalizedRoute] || this.routeTargets['/'];
      this.camera.targetX = target.x;
      this.camera.targetY = target.y;
      this.camera.targetZ = target.z;
    }

    startLoop() {
      if (!this.isActive) return;

      const render = () => {
        // Interpolate camera & mouse
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.06;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.06;
        this.camera.x += (this.camera.targetX - this.camera.x) * 0.05;
        this.camera.y += (this.camera.targetY - this.camera.y) * 0.05;
        this.camera.z += (this.camera.targetZ - this.camera.z) * 0.05;

        this.ctx.clearRect(0, 0, this.width, this.height);

        // 1. Dynamic Caustic Gradients
        const grad1 = this.ctx.createRadialGradient(
          this.width * 0.35 + this.mouse.x * 2.5,
          this.height * 0.32 + this.mouse.y * 2.5,
          10,
          this.width * 0.35,
          this.height * 0.32,
          this.width * 0.48
        );
        grad1.addColorStop(0, 'rgba(108, 99, 255, 0.09)');
        grad1.addColorStop(1, 'rgba(13, 15, 20, 0)');
        this.ctx.fillStyle = grad1;
        this.ctx.fillRect(0, 0, this.width, this.height);

        const grad2 = this.ctx.createRadialGradient(
          this.width * 0.72 - this.mouse.x * 2.0,
          this.height * 0.68 - this.mouse.y * 2.0,
          10,
          this.width * 0.72,
          this.height * 0.68,
          this.width * 0.42
        );
        grad2.addColorStop(0, 'rgba(0, 212, 177, 0.06)');
        grad2.addColorStop(1, 'rgba(13, 15, 20, 0)');
        this.ctx.fillStyle = grad2;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // 2. Draw 3D Floating Polyhedral Crystals
        const centerX = this.width / 2;
        const centerY = this.height / 2;

        for (let i = 0; i < this.crystals.length; i++) {
          const c = this.crystals[i];
          if (!prefersReducedMotion) {
            c.rx += 0.006;
            c.ry += 0.009;
            c.rz += 0.004;
          }

          // Transform vertices in 3D
          const transformed = OCTAHEDRON_VERTICES.map(v => {
            let p = { x: v.x * c.scale, y: v.y * c.scale, z: v.z * c.scale };
            p = rotateX(p, c.rx);
            p = rotateY(p, c.ry);
            p = rotateZ(p, c.rz);

            // Translate into world space with mouse parallax
            p.x += c.x + this.mouse.x * 0.8 + this.camera.x;
            p.y += c.y + this.mouse.y * 0.8 + this.camera.y;
            p.z += c.z + (this.camera.z - 400);

            // Perspective project to screen
            const distance = 550;
            const factor = distance / (distance + p.z);
            return {
              x: centerX + p.x * factor,
              y: centerY + p.y * factor,
              z: p.z
            };
          });

          // Draw wireframe faces with subtle translucent fills
          this.ctx.strokeStyle = c.color;
          this.ctx.lineWidth = 1;
          this.ctx.fillStyle = c.color;

          OCTAHEDRON_FACES.forEach(face => {
            const v0 = transformed[face[0]];
            const v1 = transformed[face[1]];
            const v2 = transformed[face[2]];

            // Basic backface culling
            const cross = (v1.x - v0.x) * (v2.y - v0.y) - (v1.y - v0.y) * (v2.x - v0.x);
            if (cross > 0) {
              this.ctx.beginPath();
              this.ctx.moveTo(v0.x, v0.y);
              this.ctx.lineTo(v1.x, v1.y);
              this.ctx.lineTo(v2.x, v2.y);
              this.ctx.closePath();
              this.ctx.globalAlpha = c.alpha * 0.35;
              this.ctx.fill();
              this.ctx.globalAlpha = c.alpha;
              this.ctx.stroke();
            }
          });
        }

        // 3. Draw Ambient 3D Particle Field
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = this.width;
          if (p.x > this.width) p.x = 0;
          if (p.y < 0) p.y = this.height;
          if (p.y > this.height) p.y = 0;

          const screenX = p.x + this.mouse.x * (p.z * 0.6) + this.camera.x * 0.35;
          const screenY = p.y + this.mouse.y * (p.z * 0.6) + this.camera.y * 0.35;

          this.ctx.beginPath();
          this.ctx.arc(screenX, screenY, p.radius * p.z, 0, Math.PI * 2);
          this.ctx.fillStyle = p.color;
          this.ctx.globalAlpha = p.alpha;
          this.ctx.fill();
        }

        // Connector lines between close particles
        if (!this.isLowPower) {
          this.ctx.lineWidth = 0.5;
          for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
              const dx = this.particles[i].x - this.particles[j].x;
              const dy = this.particles[i].y - this.particles[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < 115) {
                const alpha = (1 - dist / 115) * 0.14;
                this.ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
                this.ctx.beginPath();
                this.ctx.moveTo(
                  this.particles[i].x + this.mouse.x * 0.4,
                  this.particles[i].y + this.mouse.y * 0.4
                );
                this.ctx.lineTo(
                  this.particles[j].x + this.mouse.x * 0.4,
                  this.particles[j].y + this.mouse.y * 0.4
                );
                this.ctx.stroke();
              }
            }
          }
        }

        this.ctx.globalAlpha = 1.0;
        this.animationFrameId = requestAnimationFrame(render);
      };

      this.animationFrameId = requestAnimationFrame(render);
    }
  }

  window.WebGLScene = new WebGLBackground();
})();
