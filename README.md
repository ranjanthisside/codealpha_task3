# Prabhakar Ranjan — Developer Portfolio

A modern, multi-theme **React + Vite** developer portfolio built with **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling. Features **three switchable design themes** accessible from the navbar dropdown, dynamic tab favicons, frosted glassmorphism, fade-up scroll reveals, and an interactive swinging Spider-Man companion in the default theme.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=0B0F19)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-000000?style=flat-square)

---

## Switchable Themes

Users can switch between **three distinct portfolio designs** at any time via the navbar dropdown (`ThemeSwitcher`). Selections are persisted in `localStorage`, transitions crossfade smoothly, and the browser tab favicon updates automatically to match the active theme.

| Theme | Layout & Style | Color Palette | Typography | Favicon |
| :--- | :--- | :--- | :--- | :--- |
| **Spider-Man** *(Default)* | DeveloperFolio-inspired layout with frosted glassmorphism cards | Reddish-black (`#110608`), crimson (`#e50914`), deep dark blue (`#0d1f3c`) | `Montserrat`, `Inter`, `Dancing Script`, `JetBrains Mono` | `spider-favicon.svg` |
| **Editorial Yellow** | High-contrast neo-brutalist typographic poster with hard offset shadows | Electric yellow (`#ffd60a`), ink black (`#0a0a0a`), warm paper (`#fffdf5`) | `Anton`, `Instrument Serif`, `Space Grotesk`, `JetBrains Mono` | `neoverse-favicon.svg` |
| **Terminal** | Developer CLI / IDE aesthetic with syntax-colored code panes & interactive shell | Charcoal-black (`#0a0e12`), phosphor green (`#22c55e` / `#4ade80`), sky & amber syntax | `JetBrains Mono` | `terminal-favicon.svg` |

> **Tip:** In **Terminal** mode, you can also switch themes directly by typing `theme spiderman` or `theme neoverse` in the interactive shell prompt.

---

## Key Features

- **Multi-Version Theme Switcher** — Dropdown menu in every theme's navbar with `localStorage` persistence (`portfolio_version_default_spiderman`), defaulting to **Spider-Man**.
- **Dynamic Browser Tab Favicon** — Automatically swaps between `spider-favicon.svg`, `neoverse-favicon.svg`, and `terminal-favicon.svg` on theme change.
- **Interactive Articulated Spider-Man *(Spider-Man Theme Only)*** — Custom detailed red-and-black SVG rig with web-grid patterns, white comic rim highlights, chest spider emblem, and individually animated head, torso, arms, legs, and eyes.
  - Dynamically tracks real DOM card/section positions (Hero → Skills → Proficiency → Education → Experience → Projects → Contact → Footer) via `ResizeObserver` and `MutationObserver`.
  - Leaps and web-swings across cards as you scroll, with live wrist-locked SVG silk web lines, squash-and-stretch landings, and impact rings.
  - Reacts to cursor movement (smooth head tracking, torso lean, Spider-Sense tingle arcs, squinting lenses, and playful dodge hops when hovered closely).
  - Non-blocking (`pointer-events-none`) with a discreet bottom-left **`Spidey ON / OFF`** toggle pill.
- **Full-Website Smooth Scrolling** — Powered by **Lenis** with seamless `#anchor` link interception, scroll-progress bars, and automatic pause/resume while modals are open.
- **Fade-Up / Fade-In Card Animations** — Unified staggered reveal transitions across cards and sections powered by Framer Motion.
- **Frosted Glassmorphism** — Layered translucent reddish-black/navy glass surfaces (`backdrop-filter: blur(16px) saturate(145%)`) with subtle inner specular highlights in the Spider-Man theme.
- **Interactive Filtering & Quick-Preview Modals** — Filter projects (`All`, `Full-Stack`, `Frontend`) and open project detail modals with `Escape` key support.
- **Accessibility Touches** — Respects `prefers-reduced-motion`, includes explicit Pause/Play controls on the Editorial Yellow marquee ticker, semantic landmark navigation, focus-visible rings, and one-click email copy feedback.
- **Interactive CLI Shell *(Terminal Theme)*** — Supports `help`, `whoami`, `ls stack`, `ls projects`, `cat edu`, `ping`, `theme spiderman`, `theme neoverse`, and `clear`.

---

## Featured Skills & Sections

All themes pull from a single centralized configuration file (`src/data/portfolioData.js`):

- **Programming Languages:** Java, JavaScript, C, Node.js
- **Frameworks:** Spring Boot, Kafka, React.js, Express.js
- **Technologies:** Git, GitHub
- **Cloud:** AWS
- **Database:** MySQL, MongoDB
- **Education:** Haldia Institute of Technology (B.Tech. in Electrical Engineering), J.N.V. Dhanbad (Senior Secondary) — featuring official crests (`hit-logo.png`, `jnv-logo.png`)
- **Experience:** CodeAlpha (Web Development Intern) & Independent Full-Stack Builds
- **Projects:**
  - [Notes App with Authentication](https://note-keeping-web-app.vercel.app/signup) *(React.js, Node.js, Express.js, MongoDB)* — [Source](https://github.com/ranjanthisside/Note-Keeping-Web-app)
  - [Interactive Music Player](https://ranjanthisside.github.io/codealpha_task4/) *(HTML5, CSS3, JavaScript)* — [Source](https://github.com/ranjanthisside/codealpha_task4)
  - [Responsive Image Gallery](https://ranjanthisside.github.io/codealpha_task1/) *(HTML5, CSS3, JavaScript)* — [Source](https://github.com/ranjanthisside/codealpha_task1)
  - [Basic Calculator](https://ranjanthisside.github.io/codealpha_task2/) *(HTML5, CSS3, JavaScript)* — [Source](https://github.com/ranjanthisside/codealpha_task2)

---

## Tech Stack

| Category | Packages |
| :--- | :--- |
| **Core** | `react` (`^19.0.0`), `react-dom` (`^19.0.0`) |
| **Build Tool** | `vite` (`^6.2.0`), `@vitejs/plugin-react` (`^4.3.4`) |
| **Styling** | `tailwindcss` (`^4.0.9`), `@tailwindcss/vite` (`^4.0.9`) |
| **Animation & Scroll** | `framer-motion` (`^12.4.7`), `lenis` (`^1.3.32`) |
| **Icons** | `lucide-react` (`^0.475.0`), `react-icons` (`^5.5.0`) |

---

## Project Structure

```text
developer Portfolio/
├── public/
│   └── assets/
│       ├── calculator.png
│       ├── hero-dev.jpg
│       ├── hit-logo.png
│       ├── image-gallery.png
│       ├── jnv-logo.png
│       ├── music-player.png
│       ├── neoverse-favicon.svg
│       ├── notes-app.png
│       ├── profile.jpg
│       ├── spider-favicon.svg
│       └── terminal-favicon.svg
├── src/
│   ├── components/                 # Default Spider-Man theme & shared primitives
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProficiencySection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SkillIcon.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── SmoothScroll.jsx
│   │   ├── SpiderMark.jsx
│   │   ├── SwingingSpiderMan.jsx
│   │   └── ThemeSwitcher.jsx
│   ├── data/
│   │   └── portfolioData.js        # Single source of truth for all content
│   ├── themes/
│   │   ├── neoverse/               # Editorial Yellow typographic theme
│   │   │   ├── neoverse.css
│   │   │   ├── NeoverseNavbar.jsx
│   │   │   └── NeoversePortfolio.jsx
│   │   └── terminal/               # Terminal CLI / IDE theme
│   │       ├── terminal.css
│   │       └── TerminalPortfolio.jsx
│   ├── App.jsx                     # Version state, dynamic favicon & routing
│   ├── index.css                   # Spider-Man glassmorphism & global styles
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm**

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/ranjanthisside/codealpha_task3.git

# 2. Navigate into the project directory
cd codealpha_task3

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server with hot module replacement |
| `npm run build` | Bundles the production build into `dist/` |
| `npm run preview` | Serves the production build locally for preview |

---

## Customization

- **Edit content (bio, skills, proficiency, education, experience, projects, social links):**
  Update [`src/data/portfolioData.js`](src/data/portfolioData.js) — all three themes update automatically.
- **Swap images & logos:**
  Replace files inside `public/assets/` while keeping filenames consistent (or update paths in `src/data/portfolioData.js`).
- **Change the default theme:**
  Update the fallback return value and `STORAGE_KEY` in [`src/App.jsx`](src/App.jsx) (`'spiderman'`, `'neoverse'`, or `'terminal'`).
- **Add another theme:**
  1. Create a folder under `src/themes/<theme-name>/` with scoped CSS (`[data-version="<theme-name>"]`).
  2. Add an entry to `PORTFOLIO_VERSIONS` in [`src/components/ThemeSwitcher.jsx`](src/components/ThemeSwitcher.jsx).
  3. Register it in `VALID_VERSIONS`, `FAVICONS`, and the render branch in [`src/App.jsx`](src/App.jsx).

---

## Deployment

This project builds to a static `dist/` folder and can be deployed easily on **Vercel**, **Netlify**, or **GitHub Pages**:

- **Vercel / Netlify:** Connect the repo with build command `npm run build` and output directory `dist`.
- **GitHub Pages (subpath):** Add `base: '/<repo-name>/'` to `vite.config.js` and prefix asset URLs with `import.meta.env.BASE_URL` if deploying to `https://<username>.github.io/<repo-name>/`.

---

## Author & Links

**Prabhakar Ranjan** — Full-Stack Software Developer

- **GitHub:** [@ranjanthisside](https://github.com/ranjanthisside)
- **LinkedIn:** [prabhakarranjan2004](https://www.linkedin.com/in/prabhakarranjan2004/)
- **LeetCode:** [prabhakarranjan2004](https://leetcode.com/u/prabhakarranjan2004/)
- **Email:** [ranjanprabhakar204@gmail.com](mailto:ranjanprabhakar204@gmail.com)

---

© 2026 Prabhakar Ranjan. All rights reserved.
