# Sanjay Kumar — Network Engineer Portfolio

Static, dependency-free portfolio website for Sanjay Kumar (Network Engineer | NOC | Routing & Switching | Network Troubleshooting).

## Publish

GitHub Pages serves the repository root directly (`.nojekyll` included). Enable **Settings → Pages → Deploy from a branch → main / (root)**.

## Structure

```
├── index.html                  # Entry point: page shell, strict CSP, script load order
├── README.md
├── assets/
│   ├── css/styles.css          # Single stylesheet
│   ├── js/
│   │   ├── data.js             # All site content (profile, projects, skills, journey, labs)
│   │   ├── certifications.js   # 15 credential records (Google Drive links + logos)
│   │   ├── details-core.js     # Project/lab detail content (part 1)
│   │   ├── details-more.js     # Project/lab detail content (part 2)
│   │   ├── visuals.js          # Thin-stroke SVG symbol library
│   │   └── app.js              # App logic (rendering, nav, modals, tabs, clipboard)
│   └── images/                 # favicon, hero shield art, issuer logos, galleries, tech logos
```

## Documents are NOT stored here

The resume PDF and the certificate documents are hosted on **Google Drive**
and opened via links (Contact resume button; each certificate card's
*View Credential*). This repository contains no personal documents.

All runtime assets are local; no third-party scripts, trackers, CDNs or analytics. A strict Content Security Policy is set in `index.html`.
