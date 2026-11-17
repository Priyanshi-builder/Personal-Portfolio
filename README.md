# Priyanshi — Premium 3D Personal Portfolio

An extraordinary, high-performance personal portfolio website for **Priyanshi**, first-year B.Tech Computer Science & Engineering (AI) student at **Newton School of Technology, Rishihood University** (2026 Batch).

Combining minimal typography, futuristic aesthetics, interactive Three.js & WebGL 3D spatial environments, custom interactive cursor, Web Audio API synthesizer, kinetic typography, and authentic verified hackathon credentials.

---

## 🎨 Visual Design System & Identity

- **Design Philosophy:** Modern Editorial Hybrid — Minimalist + Futuristic + Creative + Immersive 3D
- **Color Palette:**
  - `Background`: `#0D0F14` (Deep obsidian void)
  - `Surface`: `#171A21` (Refined frosted slate)
  - `Primary Text`: `#E8EAF0` (High contrast platinum white)
  - `Secondary Text`: `#9DA3B4` (Subtle balanced slate)
  - `Primary Accent`: `#6C63FF` (Electric Violet — representing intelligence, ambition & innovation)
  - `Secondary Accent`: `#00D4B1` (Luminous Teal — representing vitality, growth, clarity & precision)
- **Typography:**
  - Headings: `Space Grotesk` (Geometric, contemporary, bold display)
  - Body & UI: `Plus Jakarta Sans` (Clean, highly readable, modern human-centric)
  - Monospace / Micro-labels: `JetBrains Mono`
- **Lighting & Depth:** Three.js point lights in violet and teal that track the pointer, 3D perspective tilt on the portrait, layered depth translation, and particle starfield.

---

## 🏛️ Website Architecture (5 Distinct Pages)

| Page | URL Path | Description & Interactions |
|---|---|---|
| **01. Home** | `/` (`index.html`) | 3D perspective hero portrait with mouse parallax, 10 interactive floating keywords (`AI`, `Technology`, `Creativity`, `Innovation`, `Business`, `Curiosity`, `Design`, `Learning`, `Problem Solving`, `Building`), instant insight drawer, and scroll indicator. |
| **02. About Me** | `/about` (`about/index.html`) | Structured into 5 exact sections: Section A (Introduction & personal brand), Section B (Journey timeline), Section C (6 exploration cards: AI, Software Dev, Business, Finance, UI/UX, Problem Solving), Section D (Honest baseline skills), Section E (Beyond technology). |
| **03. Hackathon Journey** | `/hackathons` (`hackathons/index.html`) | Interactive filter (All 6 / Completed 3 / Upcoming 3), completed events (SIH College Finalist with Team Outliers, Scratchathon, Hack-o-Ween with Team Odyssey 2.0), interactive certificate viewer modal with zoom, and upcoming registered events (Prasunex Innovathon 2026, CodeZen India 2026, VOYAGEHACK 4.0). |
| **04. Featured Experiences** | `/featured` (`featured/index.html`) | Editorial deep-dives into **Smart India Hackathon** and **Hack-o-Ween 12-hour overnight sprint**, complete with 7-chapter storytelling, interactive phase navigators, effort allocation meters, and deliverables. |
| **05. Contact / Let's Connect** | `/contact` (`contact/index.html`) | Verified channels: direct links & 1-click clipboard copy buttons for LinkedIn (`in/priyanshi-7822a9423`) and GitHub (`github.com/Priyanshi-builder`), interactive 3D quantum gyroscope, and closing manifesto. |

---

## 🚀 Advanced Interaction System

1. **Custom Interactive Cursor (`cursor.js`)**:
   - Minimal dot + trailing lerp ring.
   - Magnetic pull toward buttons, pills, links, cards.
   - Context badges: "Explore", "View", "Open", "Copy", "Audio", "Zoom".
   - Auto-disabled on touch devices (`pointer: coarse`).
   - Respects `prefers-reduced-motion`.

2. **3D WebGL Spatial Background (`webgl-scene.js`)**:
   - Three.js 3D scene with 300+ depth particles, rotating geometric crystals (octahedrons, icosahedrons, tori), and mouse-following violet & teal point lights.
   - Camera position smoothly glides when navigating between pages.
   - Resilient standalone 2D/3D perspective fallback if Three.js is unavailable or offline.

3. **Web Audio Sound Synthesizer (`sound.js`)**:
   - Native Web Audio API synthesizer (zero external audio files).
   - Muted by default. User-controlled toggle button in navbar.
   - Gentle, low-volume harmonic frequencies for clicks, hovers, modal open/close, and unmuting welcome chord.

4. **Cinematic SPA Transitions (`app.js`)**:
   - Smooth exit/enter transitions between routes without page reloads.
   - Updates document title and browser history.
   - Works seamlessly with direct URL visits.

5. **Certificate Inspection Modal (`modal-certificate.js`)**:
   - High-definition image inspection of authentic Scratchathon and Hack-o-Ween certificates.
   - Zoom toggle (1x / 1.45x) and keyboard accessibility (Esc to close).

---

## 📁 Project Directory Structure

```text
priyanshi-portfolio/
│
├── public/                               # Static distribution assets
│   ├── assets/
│   │   ├── images/                       # Portrait and media assets
│   │   │   ├── priyanshi-portrait.jpg
│   │   │   ├── certificate-scratchathon.jpg
│   │   │   └── certificate-hackoween.jpg
│   └── favicon.svg                       # High-res SVG monogram icon
│
├── about/
│   └── index.html                        # Page 02: About Me
│
├── hackathons/
│   └── index.html                        # Page 03: Hackathon Journey & Credentials
│
├── featured/
│   └── index.html                        # Page 04: Featured Hackathon Experiences
│
├── contact/
│   └── index.html                        # Page 05: Contact / Let's Connect
│
├── assets/
│   ├── css/
│   │   └── main.css                      # Unified design system & responsive styling
│   ├── js/
│   │   ├── app.js                        # Client-side router, scroll effects & clipboard
│   │   ├── cursor.js                     # Custom interactive magnetic cursor
│   │   ├── home-3d.js                    # 3D portrait tilt & floating orbiting keywords
│   │   ├── modal-certificate.js          # Accessible certificate viewer with zoom
│   │   ├── page-interactions.js          # Distinct page-specific interactive engines
│   │   ├── scroll-animations.js          # IntersectionObserver scroll reveal engine
│   │   ├── sound.js                      # Web Audio API sound synthesizer (muted by default)
│   │   └── webgl-scene.js                # Three.js 3D scene & spatial perspective fallback
│   └── images/
│       ├── priyanshi-portrait.jpg        # Authentic photograph
│       ├── certificate-scratchathon.jpg  # Official Scratchathon certificate
│       └── certificate-hackoween.jpg     # Official Hack-o-Ween certificate
│
├── index.html                            # Page 01: Home
├── package.json                          # Standard scripts and metadata
├── vercel.json                           # Clean URLs & static headers
├── .gitignore                            # Clean Git repository configuration
├── favicon.svg                           # Root favicon
└── README.md                             # Documentation & Deployment Guide
```

---

## ⚡ Local Preview

This website is built with clean standards requiring **zero heavy build tools or npm dependencies**.

### Option A: Using Python
1. Open terminal inside the project directory:
   ```bash
   cd /Users/priyanshi/.gemini/antigravity/scratch/priyanshi-portfolio
   ```
2. Start the local server:
   ```bash
   python3 -m http.server 3000
   ```
3. Open `http://localhost:3000` in your browser.

### Option B: Direct File Inspection
You can also open `index.html`, `about/index.html`, `hackathons/index.html`, `featured/index.html`, and `contact/index.html` directly in any modern browser.
