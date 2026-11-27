# Public Portfolio Website

This is the public repository for the Obsidian Archive Cybersecurity Portfolio.

## Deployment

This website is automatically deployed to GitHub Pages on every push to the `main` branch via GitHub Actions (`.github/workflows/deploy.yml`).

## Architecture & Content

- `index.html` — Semantic, forensic dark theme single-page portfolio
- `style.css` — Obsidian Archive typography and layout
- `script.js` — Dynamic content loader and animations
- `content/` — Decentralized JSON data files:
  - `about.json` — Hero console, bio, dossier, and education
  - `skills.json` — Technical index categories and tags
  - `projects.json` — Evidence room entries and case files
  - `writing.json` — Field notes and CTF writeups
  - `archives.json` — Timeline milestones and events
- `uploads/` — Project screenshots and evidence images
