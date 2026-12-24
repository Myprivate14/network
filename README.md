<div align="center">

# Sanjay Kumar — Portfolio

### Network Engineer · NOC · Routing & Switching · Cybersecurity Enthusiast

**[▶ View Live Site](https://myprivate14.github.io/network/)** · Hyderabad, India

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=fff)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=fff)
![Zero Runtime Dependencies](https://img.shields.io/badge/runtime%20deps-zero-2ea44f?style=flat-square)
![Strict CSP](https://img.shields.io/badge/security-strict%20CSP-0e8a16?style=flat-square)

[![Build & Deploy](https://github.com/Myprivate14/network/actions/workflows/deploy.yml/badge.svg)](https://github.com/Myprivate14/network/actions/workflows/deploy.yml)

<br>

<img src="public/assets/images/preview.png" alt="Portfolio homepage preview" width="820">

</div>

---

A fully static, single-page portfolio built with **plain HTML, CSS and JavaScript**,
bundled by **Vite**. No frameworks, no runtime dependencies, no CDNs, no trackers —
every asset ships from this repository under a strict Content-Security-Policy, and
personal documents never touch git (they live on Google Drive and open via links).

## Highlights

| Section | What you get |
| --- | --- |
| **Hero** | Torn-page shield artwork with `SK` monogram, animated starfield, typewriter role text |
| **Projects** | 8 featured of **19** in the catalog, each opening a rich modal (galleries, architecture, tooling) |
| **Security Labs** | **2** cybersecurity project write-ups with 6-image evidence galleries each |
| **Hands-on Labs** | **12** routing, switching and security labs with objectives & outcomes |
| **Skills** | **6** themed cards covering **30** tools across networking, systems and security |
| **Certifications** | **15** credentials with category dashboard — Cloud & AWS · Networking · Security · Systems & Dev |
| **Journey · About · Experience** | Career timeline, profile with facts, training & volunteer experience |
| **Contact** | Email card with one-click copy, LinkedIn, and resume hosted on Google Drive |

## Tech stack

- **Vanilla HTML5 / CSS3 / JavaScript (ES6 modules)** — zero runtime dependencies
- **Vite** — dev server, production bundling and asset hashing (dev-time only)
- **100% local assets** — no CDNs, web fonts, analytics or third-party requests
- **Security** — strict `Content-Security-Policy`, referrer policy, no inline external code
- **Accessibility** — skip link, ARIA roles, keyboard-navigable cards & modals, reduced-motion support
- **Responsive** — verified at desktop (1440px) and mobile (390px) with zero horizontal overflow

## Repository structure

```
├── index.html                  # Vite entry — page shell + strict CSP
├── src/
│   ├── main.js                 # module entry: data → visuals → details → app
│   ├── styles/styles.css       # single stylesheet (all sections & responsive rules)
│   └── js/
│       ├── data.js             # all content: profile, projects, labs, skills, journey
│       ├── certifications.js   # 15 credential records (Drive links + issuer logos)
│       ├── details-core.js     # project & lab deep-dive content (part 1)
│       ├── details-more.js     # project & lab deep-dive content (part 2)
│       ├── visuals.js          # thin-stroke SVG symbol library
│       └── app.js              # rendering, navigation, modals, tabs, clipboard
│
├── public/assets/images/       # runtime images, served verbatim
│   ├── preview.png · favicon.svg · hero-shield.jpg
│   ├── cert-logos/             # 10 official issuer logos
│   └── security-projects/      # sp-01 + sp-02 gallery artwork (12 SVGs)
│
├── tests/site.test.mjs         # repository checks against the production build
├── .github/workflows/deploy.yml# CI: install → test → build → deploy to Pages
│
├── package.json · package-lock.json
├── vite.config.js              # base path /network/ for GitHub Pages
├── .env.example · .gitignore · .nojekyll · README.md
```

*Every file in the repo is referenced by the site — nothing dead, nothing bloated.*

## Development

```bash
npm install          # install dev dependencies (Vite)
npm run dev          # dev server with hot reload → http://localhost:5173/network/
npm test             # production build + repository checks (tests/site.test.mjs)
npm run build        # production build → dist/
npm run preview      # serve the production build → http://localhost:4173/network/
```

Optional live smoke check against the deployed site:

```bash
VITE_SITE_URL=https://myprivate14.github.io/network/ npm test
```

## Continuous deployment

Every push to `main` triggers **`.github/workflows/deploy.yml`**: install →
`npm test` (build + checks) → upload `dist/` → deploy to **GitHub Pages**.
The workflow badge above shows the current build status.

## Privacy by design

The resume PDF and all 15 certificate documents are **hosted on Google Drive** and
opened from their buttons/cards — they are deliberately never committed here.
`.gitignore` blocks credentials (`.env`, keys, tokens) as a second line of defense,
and an automated test asserts that no personal documents leak into the build.

## Content integrity

Every credential, role, date and project detail is taken from Sanjay's real
records — no invented claims, no filler. Lab visuals that are illustrative are
labeled as such inside their detail views.

---

<div align="center">

Built by **Sanjay Kumar** · [GitHub](https://github.com/Myprivate14) · [LinkedIn](https://www.linkedin.com/in/sanjaykumarcs/)

</div>
