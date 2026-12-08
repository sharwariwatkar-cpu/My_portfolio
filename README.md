# Sharvari Watkar — The Series

A cinematic, streaming-inspired personal portfolio built with plain HTML, CSS, and vanilla JavaScript — zero build tools or frameworks required.

## File Structure

```text
netflix-portfolio/
├── index.html
├── css/
│   ├── base.css          # Theme tokens, reset, typography, 3D titles, custom cursor
│   ├── intro.css         # Screen 1 (Splash) & Screen 2 ("Who's watching?")
│   ├── home.css          # Navbar, hero, floating chips, Continue Exploring carousel
│   ├── sections.css      # Resume, Moments, Skills, Originals, About, Journey, Top Picks, Outro, Modal
│   └── responsive.css    # Tablet & mobile breakpoints
├── js/
│   ├── data.js           # ALL personal content lives here
│   ├── intro.js          # Splash sequence, skip, Web Audio chime, profile picker & DOM reordering
│   ├── home.js           # Navbar, hero reveal & parallax, episode carousel
│   ├── sections.js       # Renders all sections, filter tabs, skill hover panel, modal
│   ├── cursor.js         # Custom dot + ring cursor (desktop only)
│   └── main.js           # Boot, scroll reveal, progress bars, scroll-spy
├── assets/
│   ├── me.png            # Portrait cut-out (transparent PNG)
│   ├── resume.pdf        # Resume PDF
│   └── certs/            # Certificate PDFs or images
└── README.md
```

## 1. How to Edit `js/data.js`

All personal copy, links, metrics, resume blocks, awards, certifications, skills, projects, journey seasons, and viewer profile orders live inside `window.PORTFOLIO_DATA` in [js/data.js](js/data.js).

1. Open `js/data.js` and search for `[EDIT]` comments.
2. Update `profile` (`fullName`, `firstName`, `email`, `github`, `linkedin`, `tagline`, `metaItems`, `heroChips`).
3. Update `resume`, `moments` (5 gold awards + 16 certifications), `skills` (7 genres), `originals` (projects + modal features), `about`, `journey` (5 seasons), and `topPicks`.
4. Save and refresh the browser — no build step needed.

## 2. How to Replace `assets/me.png` and `assets/resume.pdf`

- **Portrait (`assets/me.png`)**: Export a transparent-background PNG cut-out of your portrait, roughly **1000px tall** (e.g. `600×1000` or `750×1000` with clean alpha edges and no background). Replace `assets/me.png` keeping the exact filename.
- **Resume (`assets/resume.pdf`)**: Replace `assets/resume.pdf` with your exported PDF resume.
- **Certificates (`assets/certs/`)**: Drop certificate PDFs or images inside `assets/certs/` and point each `linkUrl` / `url` in `js/data.js` to e.g. `assets/certs/aws-cloud.pdf`.

## 3. How to Run Locally

From the `netflix-portfolio/` folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 4. How to Deploy

### GitHub Pages
1. Push the `netflix-portfolio/` contents to a GitHub repository (either at the root of the repo or inside `docs/`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)` (or `/docs`), and save.

### Netlify
- **Drag & Drop**: Open [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `netflix-portfolio/` folder onto the page.
- **Git Deploy**: Connect your repository in Netlify with **Build command** left empty and **Publish directory** set to `netflix-portfolio` (or `.` if the files are at the repo root).
