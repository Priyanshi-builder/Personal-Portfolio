# Priyanshi — Premium 3D Personal Portfolio

An extraordinary, high-performance personal portfolio website for **Priyanshi**, first-year B.Tech Computer Science & Engineering (AI) student at **Newton School of Technology, Rishihood University** (2026 Batch).

Combining minimal typography, futuristic aesthetics, interactive WebGL 3D spatial environments, kinetic typography, and authentic verified hackathon credentials.

---

## 🎨 Visual Design System & Identity

- **Design Philosophy:** Modern Hybrid — Minimal + Futuristic + Creative + Immersive 3D
- **Color Palette:**
  - `Background`: `#0D0F14` (Deep obsidian void)
  - `Surface`: `#171A21` (Refined frosted slate)
  - `Primary Text`: `#E8EAF0` (High contrast crisp white)
  - `Secondary Text`: `#A5ACC0` (Subtle balanced slate)
  - `Primary Accent`: `#6C63FF` (Electric Violet — representing intelligence & ambition)
  - `Secondary Accent`: `#00D4B1` (Luminous Teal — representing vitality, growth & clarity)
- **Typography:**
  - Headings: `Space Grotesk` (Geometric, contemporary)
  - Body & UI: `Plus Jakarta Sans` (Clean, legible, modern human-centric)
  - Monospace / Micro-labels: `JetBrains Mono`
- **Lighting & Depth:** Specular glare sheen, CSS 3D perspective tilts, multi-layer Z-axis orbital tags, and custom 3D octahedra canvas projections.

---

## 🏛️ Website Architecture (5 Main Pages)

| Page | URL Path | Description & Interactions |
|---|---|---|
| **01. Home** | `/` (`index.html`) | 3D perspective hero portrait with mouse parallax, 9 interactive kinetic keywords (Technology, AI, Creativity, Business, Curiosity, Exploration, Learning, Building, Problem-Solving), and intro statement. |
| **02. About Me** | `/about` (`about/index.html`) | Academic background at Newton School of Technology, 7 core personality traits, 6 active growth areas, full honest technical baseline, creative interests, extracurriculars, and the 4-stage Learning Philosophy Loop (`Learn → Apply → Experiment → Grow`). |
| **03. Hackathon Journey** | `/hackathons` (`hackathons/index.html`) | Interactive dual archive: (A) 3 Completed hackathons (SIH College Finalist, Scratchathon, Hack-o-Ween) with accessible high-resolution certificate inspection modal + zoom; (B) 3 Upcoming registered hackathons; and breakdown of contributions across research, deck design, and pitching. |
| **04. Featured Experiences** | `/featured` (`featured/index.html`) | Deep-dive case studies into **Smart India Hackathon** (Team Outliers) and **Hack-o-Ween** (Team Odyssey 2.0 12-hour overnight sprint), complete with effort allocation meters and 4-phase sprint timelines. |
| **05. Contact / Let's Connect** | `/contact` (`contact/index.html`) | Verified connection channels: direct links & 1-click clipboard copy buttons for LinkedIn (`in/priyanshi-7822a9423`) and GitHub (`github.com/Priyanshi-builder`), closing manifesto, and rotating 3D spatial geometry widget. |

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
│   │   └── certificates/                 # Certificate duplicates for direct linking
│   │       ├── certificate-scratchathon.jpg
│   │       └── certificate-hackoween.jpg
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
│   │   ├── webgl-scene.js                # Persistent 3D polyhedra & particle background
│   │   ├── home-3d.js                    # 3D portrait tilt & kinetic keyword interactions
│   │   └── modal-certificate.js          # Accessible certificate viewer with zoom & Escape key
│   └── images/
│       ├── priyanshi-portrait.jpg        # Authentic photograph
│       ├── certificate-scratchathon.jpg  # Official Scratchathon certificate
│       └── certificate-hackoween.jpg     # Official Hack-o-Ween certificate
│
├── index.html                            # Page 01: Home
├── package.json                          # Standard scripts and metadata
├── vercel.json                           # Vercel routing, clean URLs & cache headers
├── .gitignore                            # Clean Git repository configuration
├── favicon.svg                           # Root favicon
└── README.md                             # Documentation & Deployment Guide
```

---

## ⚡ Local Development & Preview

This project is built using modern standards (HTML5 semantic markup, CSS3 custom properties, ES6+ JavaScript, Canvas 2D/3D math) requiring **zero heavy build tools or npm dependencies**.

### Option A: Using Python (Recommended)
1. Open terminal inside the project directory:
   ```bash
   cd /Users/priyanshi/.gemini/antigravity/scratch/priyanshi-portfolio
   ```
2. Start the local server:
   ```bash
   python3 -m http.server 3000
   ```
3. Open your browser at:
   ```
   http://localhost:3000
   ```

### Option B: Using VS Code Live Server
1. Open this folder in VS Code (`File > Open Folder...`).
2. Right-click on `index.html` and click **"Open with Live Server"**.

---

## 🚀 Step-by-Step Deployment Guide (GitHub → Vercel)

Follow these exact steps to take your portfolio live on the web:

### STEP 1: Open the Project in VS Code
Open VS Code, go to `File > Open Folder...`, and select:
`/Users/priyanshi/.gemini/antigravity/scratch/priyanshi-portfolio`

### STEP 2: Open the Integrated Terminal
In VS Code, press ``Ctrl + ` `` (or `Terminal > New Terminal`).

### STEP 3: Stage and Commit the Files
The Git repository is already initialized. Run:
```bash
git add .
git commit -m "feat: complete premium 3D personal portfolio"
```

### STEP 4: Create a New Repository on GitHub
1. Go to [GitHub.com/new](https://github.com/new).
2. Set **Repository name** to `portfolio` (or `priyanshi-portfolio`).
3. Keep it **Public**.
4. Leave "Add a README file" **unchecked** (we already have one).
5. Click **Create repository**.

### STEP 5: Push Your Code to GitHub
Copy the commands shown on GitHub (replacing with your repository URL):
```bash
git remote add origin https://github.com/Priyanshi-builder/portfolio.git
git branch -M main
git push -u origin main
```

### STEP 6: Import into Vercel
1. Go to [Vercel.com](https://vercel.com) and log in (or sign in with your GitHub account).
2. Click **"Add New..." > "Project"**.
3. Select your GitHub repository: `portfolio` (or `priyanshi-portfolio`).
4. In the Project Configuration:
   - **Framework Preset:** `Other` (Static HTML)
   - **Root Directory:** `./`
   - **Build Command:** Leave blank (or `npm run build`)
   - **Output Directory:** Leave blank (root serves directly)
5. Click **Deploy**.

### STEP 7: Verify Live Website
In less than 30 seconds, Vercel will provide your live URL (e.g., `https://portfolio-priyanshi.vercel.app`).
Visit the link on your laptop and phone to enjoy your new 3D portfolio!

---

## ♿ Accessibility & Performance Highlights

- **Reduced Motion:** Fully honors `prefers-reduced-motion: reduce`. Disables 3D tilt, camera interpolation, and particle movements automatically.
- **Battery & CPU conscious:** WebGL background dynamically throttles when tab is unfocused (`document.visibilitychange`).
- **Keyboard Navigation:** Full focus outlines, `Escape` key closes modals, and `Enter`/`Space` activates kinetic keywords.
- **Responsive:** Designed for mobile (<480px), tablet (<768px), laptop (<1200px), and ultrawide desktop monitors.
