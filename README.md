<div align="center">

# Sanjay Kumar — Portfolio

### Network Engineer · NOC · Routing & Switching · Cybersecurity Enthusiast

**[▶ View Live Site](https://myprivate14.github.io/network/)** · Hyderabad, India

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=fff)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000)
![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-2ea44f?style=flat-square)
![Strict CSP](https://img.shields.io/badge/security-strict%20CSP-0e8a16?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-deployed-222?style=flat-square)

<br>

<img src="assets/images/preview.png" alt="Portfolio homepage preview" width="820">

</div>

---

A fully static, single-page portfolio built with **plain HTML, CSS and JavaScript** —
no frameworks, no build step, no CDNs, no trackers. Every asset is served from this
repository under a strict Content-Security-Policy, and personal documents never touch
git (they live on Google Drive and open via links).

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

- **Vanilla HTML5 / CSS3 / JavaScript (ES6)** — zero dependencies, works offline
- **100% local assets** — no CDNs, web fonts, analytics or third-party requests
- **Security** — strict `Content-Security-Policy`, referrer policy, no inline external code
- **Accessibility** — skip link, ARIA roles, keyboard-navigable cards & modals, reduced-motion support
- **Responsive** — verified at desktop (1440px) and mobile (390px) with zero horizontal overflow

## Repository structure

```
├── index.html                  # Page shell, CSP, script load order
├── README.md
├── .nojekyll                   # Serve files byte-for-byte (skip Jekyll)
│
├── assets/
│   ├── css/styles.css          # Single stylesheet — all sections & responsive rules
│   ├── js/
│   │   ├── data.js             # All content: profile, projects, labs, skills, journey
│   │   ├── certifications.js   # 15 credential records (Drive links + issuer logos)
│   │   ├── details-core.js     # Project & lab deep-dive content (part 1)
│   │   ├── details-more.js     # Project & lab deep-dive content (part 2)
│   │   ├── visuals.js          # Thin-stroke SVG symbol library
│   │   └── app.js              # Rendering, navigation, modals, tabs, clipboard
│   └── images/                 # favicon, hero shield, README preview,
│       ├── preview.png         #   issuer logos, lab galleries
│       ├── cert-logos/         #   (10 official brand logos)
│       └── security-projects/  #   sp-01 + sp-02 gallery artwork (12 SVGs)
```

*Every file in the repo is referenced by the site — nothing dead, nothing bloated.*

## Run locally

```bash
git clone https://github.com/Myprivate14/network.git
cd network
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

GitHub Pages publishes the `main` branch root (`.nojekyll` keeps files byte-for-byte).
Push to `main` and the site rebuilds in under a minute →
**https://myprivate14.github.io/network/**

## Privacy by design

The resume PDF and all 15 certificate documents are **hosted on Google Drive** and
opened from their buttons/cards — they are deliberately never committed here.
`.gitignore` blocks credentials (`.env`, keys, tokens) as a second line of defense.

## Content integrity

Every credential, role, date and project detail is taken from Sanjay's real
records — no invented claims, no filler. Lab visuals that are illustrative are
labeled as such inside their detail views.

---

<div align="center">

Built by **Sanjay Kumar** · [GitHub](https://github.com/Myprivate14) · [LinkedIn](https://www.linkedin.com/in/sanjaykumarcs/)

</div>
