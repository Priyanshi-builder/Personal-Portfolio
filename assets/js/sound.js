/**
 * PRIYANSHI PORTFOLIO — INTERACTIVE SOUND SYNTHESIZER
 * Built using the native Web Audio API (zero external audio files).
 * Strict adherence to creative guidelines:
 * - Muted by default.
 * - Entirely user-controlled via the navbar toggle button.
 * - Gentle, harmonic, low-volume micro-interaction frequencies.
 */

(function () {
  'use strict';

  class SoundEngine {
    constructor() {
      this.audioCtx = null;
      this.isMuted = true; // MUST be muted by default
      this.isInitialized = false;
      this.masterGain = null;

      this.init();
    }

    init() {
      // Check saved preference; default to muted
      const savedPref = localStorage.getItem('priyanshi_portfolio_sound');
      if (savedPref === 'unmuted') {
        // Prepare to enable on first user interaction
        this.pendingUnmute = true;
      }

      this.bindToggle();
      this.updateUI();
    }

    ensureContext() {
      if (!this.audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return false;
        this.audioCtx = new AudioContext();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.08, this.audioCtx.currentTime);
        this.masterGain.connect(this.audioCtx.destination);
        this.isInitialized = true;
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      return true;
    }

    bindToggle() {
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('#sound-toggle');
        if (!btn) return;

        e.preventDefault();
        this.toggle();
      });
    }

    toggle() {
      this.ensureContext();

      this.isMuted = !this.isMuted;
      localStorage.setItem('priyanshi_portfolio_sound', this.isMuted ? 'muted' : 'unmuted');

      if (this.masterGain && this.audioCtx) {
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.08, this.audioCtx.currentTime);
      }

      this.updateUI();

      if (!this.isMuted) {
        this.playWelcome();
      }
    }

    updateUI() {
      const btns = document.querySelectorAll('#sound-toggle');
      btns.forEach((btn) => {
        const label = btn.querySelector('.sound-label');
        const iconMuted = btn.querySelector('.icon-muted');
        const iconActive = btn.querySelector('.icon-active');

        if (this.isMuted) {
          btn.classList.remove('sound-on');
          btn.classList.add('sound-off');
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('title', 'Sound is muted (click to enable micro-audio)');
          if (label) label.textContent = 'Audio: Off';
          if (iconMuted) iconMuted.style.display = 'block';
          if (iconActive) iconActive.style.display = 'none';
        } else {
          btn.classList.remove('sound-off');
          btn.classList.add('sound-on');
          btn.setAttribute('aria-pressed', 'true');
          btn.setAttribute('title', 'Sound is enabled (click to mute)');
          if (label) label.textContent = 'Audio: On';
          if (iconMuted) iconMuted.style.display = 'none';
          if (iconActive) iconActive.style.display = 'block';
        }
      });
    }

    // Micro-interaction: Subtle click
    playClick() {
      if (this.isMuted || !this.ensureContext()) return;

      try {
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.05); // A5

        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.05);
      } catch (err) {}
    }

    // Micro-interaction: Hover blip
    playHover() {
      if (this.isMuted || !this.ensureContext()) return;

      try {
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now); // A4
        osc.frequency.linearRampToValueAtTime(493.88, now + 0.035); // B4

        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.035);
      } catch (err) {}
    }

    // Micro-interaction: Keyword Select
    playKeyword() {
      if (this.isMuted || !this.ensureContext()) return;

      try {
        const now = this.audioCtx.currentTime;
        const osc1 = this.audioCtx.createOscillator();
        const osc2 = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc1.type = 'sine';
        osc2.type = 'sine';

        osc1.frequency.setValueAtTime(523.25, now); // C5
        osc2.frequency.setValueAtTime(659.25, now); // E5

        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.12);
        osc2.stop(now + 0.12);
      } catch (err) {}
    }

    // Micro-interaction: Modal Open
    playModalOpen() {
      if (this.isMuted || !this.ensureContext()) return;

      try {
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(392, now); // G4
        osc.frequency.exponentialRampToValueAtTime(784, now + 0.16); // G5

        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.18);
      } catch (err) {}
    }

    // Micro-interaction: Modal Close
    playModalClose() {
      if (this.isMuted || !this.ensureContext()) return;

      try {
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(659.25, now); // E5
        osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.14); // E4

        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.16);
      } catch (err) {}
    }

    // Welcome Chime when user unmutes
    playWelcome() {
      try {
        const now = this.audioCtx.currentTime;
        const chords = [440, 554.37, 659.25, 880]; // A major

        chords.forEach((freq, idx) => {
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          const startTime = now + idx * 0.06;

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, startTime);

          gain.gain.setValueAtTime(0.03, startTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);

          osc.connect(gain);
          gain.connect(this.masterGain);

          osc.start(startTime);
          osc.stop(startTime + 0.35);
        });
      } catch (err) {}
    }
  }

  // Global instance
  window.PortfolioSound = new SoundEngine();
})();
