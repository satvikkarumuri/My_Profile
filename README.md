# Satvik Karumuri — Engineering Portfolio

Static, zero-build GitHub Pages portfolio showcasing mechanical design, CAD/FEA, robotics, and embedded systems projects.

## Live Structure
- `index.html` — Home page (About Me, portrait, and featured highlights for LensAI & Eco Illini Supermileage).
- `projects.html` — Filterable engineering projects directory with cover thumbnails.
- `project.html?id=<slug>` — Shareable technical case study page with interactive 3D/video embeds and lightbox gallery.
- `skills.html` — Technical skills, manufacturing, UIUC coursework, and experience timeline.
- `resume.html` — Embedded resume PDF viewer and download.
- `contact.html` — Contact & opportunities page with direct channels and email composer.
- `data/portfolio.js` — Single data file containing all profile details, highlights, experiences, projects, skills, and coursework.
- `assets/` — Self-hosted resume PDF (`assets/Satvik_Karumuri_Resume.pdf`), headshot, and project images.

## How to Add or Update a Project
1. Drop any new images or CAD renders into `assets/projects/`.
2. Open `data/portfolio.js` and add (or copy) a project object inside the `projects` array with a unique `slug`.
3. Add `metrics`, `tags`, optional `embeds` (Sketchfab / YouTube URLs), and `sections` (`heading`, `paragraphs`, `bullets`, and contextual `images`).
4. Commit and push to `main` — GitHub Pages updates automatically!

## Enabling GitHub Pages
1. Push this repository to GitHub (`origin` -> `https://github.com/satvikkarumuri/My_Profile.git`).
2. Go to **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://satvikkarumuri.github.io/My_Profile/`.
