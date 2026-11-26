# Shivam Gupta — Developer Portfolio

A responsive personal portfolio website showcasing my background, development experience, projects, technical skills, education, achievements, awards, and certifications.

## Overview

The portfolio is built as a static website using HTML, CSS, and JavaScript. It contains two main pages:

- **`index.html`** — Main portfolio with an introduction, about section, internship experience, featured projects, technical skills, education, highlights, and contact information.
- **`achievements.html`** — Dedicated achievements and certifications page featuring an interactive 3D certificate spool, certificate gallery, and credential details.

## Features

- Responsive portfolio layout with desktop navigation and a mobile menu.
- Hero section and personal introduction.
- Internship and project experience showcase.
- Interactive project panels and portfolio sections.
- Skills and education sections.
- Dedicated achievements, awards, and certifications gallery.
- Interactive certificate viewer and 3D certificate spool.
- Contact links, including direct email and GitHub.
- External Google Drive link for certificate documents.

## Projects Showcased

The portfolio currently highlights projects including:

1. **LAN Share** — Local-network file sharing application using Python, Flask, UDP broadcast discovery, and a browser-based mobile connection.
2. **AI Gym Coach** — Workout form and repetition tracking using MediaPipe, with spoken feedback.
3. **AI Resume ATS Scorer** — Resume and job-description analysis using NLP and semantic similarity.
4. **Snap-Attendance** — Face- and voice-based attendance system.
5. **LoanWise** — Loan approval prediction and analytics using machine learning.
6. **Retail Sales Performance Dashboard** — Power BI dashboard for retail sales analysis.
7. **Corporate Business Website** — Client-facing web development work.

See the Projects section in `index.html` for the detailed descriptions and technology lists.

## Technology Stack

**Website**
- HTML5
- CSS3
- JavaScript

**Technologies represented in the portfolio projects**
- Python, Flask, FastAPI, Streamlit
- PHP, JavaScript, jQuery, Bootstrap
- Scikit-learn, MediaPipe, OpenCV, spaCy, BERT / Sentence Transformers
- Power BI, DAX, Power Query
- SQLite, PostgreSQL / Supabase
- Git and GitHub

## Project Structure

Keep the supporting folders and files alongside the HTML pages. The website references the following assets:

```text
portfolio/
├── index.html
├── achievements.html
├── README.md
├── assets/
│   ├── templatemo-633-celadon-style.css
│   └── js/
│       ├── templatemo-633-celadon-script.js
│       └── helix-spool-script.js
└── images/
    ├── 1.webp
    ├── 2.webp
    ├── ...
    └── certificate images used by achievements.html
```

The tree above shows the paths referenced by the HTML pages. Keep the actual CSS, JavaScript, and image files in their referenced locations; do not rename them unless you also update the corresponding paths in the HTML.

## Run Locally

No package installation or build step is required for the static pages.

1. Download or clone the repository.
2. Make sure the `assets/` and `images/` folders are present.
3. Open `index.html` in a web browser.
4. Open `achievements.html` to view the certificates and awards page.

For a local development server, you can use the VS Code **Live Server** extension, or run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Customization

- Update personal details and portfolio content in `index.html`.
- Update certificate descriptions and credential details in `achievements.html`.
- Replace certificate images in `images/` while preserving the filenames, or update the matching image paths in the HTML.
- Update styling in `assets/templatemo-633-celadon-style.css`.
- Update interactions in the JavaScript files under `assets/js/`.
- Review external profile links before publishing. The LinkedIn link in the current HTML points to the LinkedIn homepage and can be replaced with the correct profile URL.

## Contact

- **Name:** Shivam Gupta
- **Email:** Shivamg160807@gmail.com
- **GitHub:** [github.com/5hivam123](https://github.com/5hivam123)
- **Location:** Kanpur, Uttar Pradesh, India

For professional enquiries, use the email link on the portfolio website.

---

*Built to present my development journey, projects, and achievements in one place.*
