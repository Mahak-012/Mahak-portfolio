<div align="center">

# Mahak — Personal Portfolio

**Web Developer · Software Solutions & Business Growth**

A clean, fast, fully responsive portfolio built with **React + Vite** — light & dark theme, smooth scroll-reveal animations, and zero UI libraries. All content is driven by a single data file.

[Live Demo](https://mahak-012.github.io/Mahak-portfolio/) · [Report a Bug](https://github.com/Mahak-012/Mahak-portfolio/issues) · [Email Me](mailto:mahakmimi01@gmail.com)

![React](https://img.shields.io/badge/React-18-0d9488?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-14b8a6)

</div>

---

## Preview

![Portfolio screenshot — hero section](docs/screenshot.png)

## Features

- **Single-page layout** — Hero, About, Skills, Featured Projects, Experience, Contact
- **Light & Dark theme** — toggle in the navbar, preference saved in `localStorage`
- **Scroll-reveal animations** — lightweight `IntersectionObserver`, no animation library
- **Featured projects** — 4 live websites with Live Demo + GitHub repo buttons
- **Contact form** — opens the visitor's email app with a pre-filled message
- **Fully responsive** — desktop, tablet and mobile (390px and up)
- **Zero UI dependencies** — plain JSX + hand-written CSS, only `react` and `react-dom`

## Tech Stack

| Layer      | Technology                     |
| ---------- | ------------------------------ |
| UI         | React 18 (JSX only, no TS)     |
| Build tool | Vite 5                         |
| Styling    | Hand-written CSS (custom properties, themes) |
| Fonts      | Inter + Poppins (Google Fonts) |
| Hosting    | GitHub Pages / Vercel / Netlify |

## Project Structure

```
src/
├── main.jsx                  # Entry — imports styles (cascade order matters) + mounts App
├── App.jsx                   # Theme state + scroll-reveal + renders the Home page
├── data/
│   └── profile.js            # ★ Single source of truth — ALL site content lives here
├── hooks/
│   ├── useTheme.js           # Light/dark toggle, persisted in localStorage
│   └── useRevealOnScroll.js  # IntersectionObserver reveal animations
├── pages/
│   └── Home.jsx              # Page layout: Navbar → sections → Footer
├── components/
│   ├── Navbar.jsx            # Logo + section links + theme toggle
│   ├── Hero.jsx              # Name, headline, CTA buttons, social rail, photo
│   ├── About.jsx             # Intro + Okiiee company card + focus cards
│   ├── Skills.jsx            # 6 skill cards with per-skill brand colors
│   ├── Projects.jsx          # Featured projects grid
│   ├── Experience.jsx        # Experience timeline cards
│   ├── Contact.jsx           # Contact info + working form (mailto)
│   ├── Footer.jsx            # Brand + copyright
│   ├── SectionHeader.jsx     # Shared kicker/title/subtitle header
│   └── icons.jsx             # All shared inline SVG icons
└── styles/                   # Global stylesheet split by section
    ├── base.css              # Design tokens, themes, reset, typography, buttons
    ├── navbar.css / hero.css / sections.css / about.css / skills.css
    ├── projects.css / experience.css / contact.css / footer.css
    ├── motion.css            # Reveal-on-scroll animation
    └── responsive.css        # Media queries (always imported last)
```

> `styles/` files are imported in `main.jsx` **in a fixed order** — that order *is* the CSS cascade. If you add a new stylesheet, keep `responsive.css` last.

## Getting Started

**Prerequisite:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Mahak-012/Mahak-portfolio.git
cd Mahak-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (http://localhost:5173)
npm run dev

# 4. Production build + local preview
npm run build
npm run preview
```

## Customizing Content

**You almost never need to touch the components.** Everything visible on the site — name, intro, about text, skills, projects, experience, email and social links — comes from one file:

```
src/data/profile.js
```

Edit that file, save, and the whole site updates. Add a new project by appending an object to `PROJECTS` (screenshot goes in `public/screens/`).

## Deployment

The repo is deploy-ready. Pick any of these:

### 1. GitHub Pages (workflow included)

This repo ships with `.github/workflows/deploy.yml`. One-time setup:

1. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push to `main` (or re-run the workflow) — the site goes live at
   `https://mahak-012.github.io/Mahak-portfolio/`

### 2. Vercel

1. Push the repo to GitHub, then [vercel.com](https://vercel.com) → **Add New → Project** → import `Mahak-012/Mahak-portfolio`
2. Vercel auto-detects Vite. Settings: **Build Command** `npm run build` · **Output Directory** `dist`
3. Deploy — done.

### 3. Netlify

- **Import from Git:** build command `npm run build`, publish directory `dist`; or
- **Netlify Drop:** drag the `dist/` folder (included in the project ZIP) onto [app.netlify.com/drop](https://app.netlify.com/drop)

## License

Released under the [MIT License](LICENSE) — free to use and adapt, just keep the copyright notice.

## Contact

**Mahak** — Web Developer & Business & Growth Partner at Okiiee

- Email: [mahakmimi01@gmail.com](mailto:mahakmimi01@gmail.com)
- GitHub: [@Mahak-012](https://github.com/Mahak-012)
- LinkedIn: [mahak-webdev](https://www.linkedin.com/in/mahak-webdev/)
- Instagram: [@mahak_codes22](https://www.instagram.com/mahak_codes22)
