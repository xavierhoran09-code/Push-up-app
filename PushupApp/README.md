# Daily Push-Up Challenge

A production-ready, beautiful, and fully responsive Progressive Web App (PWA) designed to build daily physical consistency. Built from scratch with vanilla HTML5, CSS3, and modern ES6+ Javascript.

## Features

- **Seeded Daily Challenge**: Generates one random target challenge dynamically per day that stays consistent for the entire calendar date.
- **Progress Tracking & Streak System**: Features interactive target rings, modification helpers (`+1`, `+5`, `+10`, undo, reset today's target), and logs total completions, streaks, and historical metrics.
- **Interactive Calendar & Custom Dialogue Details**: Displays past completions in a color-coded grid structure (Green for completed, red for missed, and gray for future/today).
- **Achievements & Badges**: Milestone-based logic checking total rep metrics and streak durations.
- **100 Motivational Quotes**: Dynamic seed quotes rotating daily to encourage daily workout check-ins.
- **Interactive Data Backups**: Export JSON data locally or import previous backups seamlessly.
- **Custom Visual Themes**: Interactive switching between Light Mode, Dark Mode, and AMOLED Black.
- **PWA Ready**: Offline caching service worker caching static shells and assets. High fidelity install prompt banners for direct device installations.

---

## Installation & Deployment

### 1. Enable GitHub Pages

To launch this application directly on GitHub Pages:

1. Create a repository on GitHub (e.g. `daily-pushup-challenge`).
2. Push all the workspace folder contents (including files `index.html`, `style.css`, `script.js`, `manifest.json`, `sw.js`, and folder `assets/`) to the repository branch `main`.
3. Open your GitHub Repository **Settings** page.
4. Locate the **Pages** tab on the left sidebar.
5. Under **Build and deployment**, select **Deploy from a branch** as the source, pick `/root` on the `main` branch, and click **Save**.
6. GitHub will generate a public URL for your application (e.g., `https://username.github.io/daily-pushup-challenge/`).

### 2. Run Locally

To test this app locally without compiling bundles, simply start a local web server in this folder:

```bash
# Using Python
python -m http.server 8000

# Using Node (npx)
npx http-server . -p 8000
```
Open `http://localhost:8000` in your preferred browser.

### 3. Install as PWA

When loaded via a HTTPS connection (including GitHub Pages or `http://localhost`), an **Install App** button icon will appear next to the volume control in the header bar. Click it to install the application natively on Windows, macOS, Android, or iOS Home Screen.

---

## Technical Architecture

- **Offline Caching**: The application utilizes a standard Cache-First architecture via `sw.js` to ensure fast loading times and 100% offline usability.
- **Audio Synthesizer**: To maintain clean directory sizes and fast bundle delivery, audio chimes are synthesized directly in the browser via the Web Audio API.
- **Analytics Charting**: Graph trends are calculated and rendered dynamically using inline XML SVG structures.
- **Particle Confetti**: Completing targets triggers a custom rendering loop on the viewport canvas.
