# Joseph Moleke Mokhampane | Developer Portfolio

[![CI](https://github.com/JozConsortia/My_Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/JozConsortia/My_Portfolio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Nginx-2496ed?logo=docker&logoColor=white)

My personal portfolio: a multi-page React and TypeScript site that shows my client work, full-stack projects, skills
and CV, with a playable chess game built in.

I'm a Computer Science graduate from Tshwane University of Technology (2026), looking for a graduate or junior role in
software development, cloud or DevOps.

🌐 **Live site: [www.josephmokhampane.co.za](https://www.josephmokhampane.co.za)**

**[Download my CV](public/Joseph-Mokhampane-CV.pdf)** · **[LinkedIn](https://www.linkedin.com/in/joseph-mokhampane-712b45315/)** · **[Email](mailto:josephmokhampane2@gmail.com)** · **[WhatsApp](https://wa.me/27785869599)**

![Home page](docs/screenshots/home.webp)

## Contents

- [What's inside](#whats-inside)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [The CV](#the-cv)
- [Docker](#docker)
- [CI pipeline](#ci-pipeline)
- [Deployment](#deployment)

## What's inside

| Page | What it shows |
| --- | --- |
| **Home** `/` | Introduction, tech ribbon, what I do, a swipeable row of recent projects, and key numbers |
| **About** `/about` | Bio, education timeline, certifications, strengths and career interests |
| **Skills** `/skills` | Languages, front end, back end, cloud & DevOps, AI, and my delivery workflow |
| **Projects** `/projects` | A featured slideshow, plus every project in a filterable side-scrolling row |
| **Case studies** `/projects/<name>` | Problem, solution, what I built and how it works, for my top five projects |
| **Chess demo** `/projects/chess` | A chess game with a minimax and alpha-beta pruning AI opponent |
| **Contact** `/contact` | Email, WhatsApp, social links and a message form |

Other details:

- **Works on any screen.** Layouts are tested at desktop and 390px phone widths. Carousels swipe on touch screens,
  drag with a mouse, and scroll with the keyboard arrow keys.
- **Accessible.** Skip link, keyboard focus styles, labelled controls, and autoplay and animation that stop for people
  who turn on "reduce motion".
- **Fast.** Screenshots are compressed WebP, and the chess game only loads when you open it.
- **Shareable.** Link-preview image and structured data for LinkedIn, WhatsApp and search engines.
- **Floating WhatsApp button** on every page, with a pre-filled greeting.

## Screenshots

| Projects | Case study | Mobile |
| --- | --- | --- |
| ![Projects page](docs/screenshots/projects.webp) | ![DriveSmart case study](docs/screenshots/case.webp) | ![Home page on a phone](docs/screenshots/mobile.webp) |

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, React Router 7, Vite 8, plain CSS with design tokens (no UI framework) |
| Quality | ESLint, TypeScript strict checks |
| Container | Multi-stage Dockerfile: Node 22 builds the site, Nginx serves it |
| CI | GitHub Actions: lint, type-check, build, then build and smoke-test the Docker image |
| Hosting | Vercel |
| CV | HTML source printed to PDF with headless Chrome, metadata set with pdf-lib |

## Getting started

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/JozConsortia/My_Portfolio.git
cd My_Portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Type-check and build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run cv` | Rebuild the CV PDF from `cv/cv.html` (needs Chrome or Edge) |

## Project structure

```
My_Portfolio/
├── cv/cv.html                 # CV source, printed to public/Joseph-Mokhampane-CV.pdf
├── docker/nginx.conf          # Nginx config for the Docker image
├── public/
│   ├── images/projects/       # Project screenshots (WebP, 1200x750)
│   ├── og-image.png           # Link-preview image (1200x630)
│   ├── favicon.ico / .svg     # Browser tab icons (plus apple-touch-icon.png)
│   ├── robots.txt, sitemap.xml # Help search engines find every page
│   └── Joseph-Mokhampane-CV.pdf
├── scripts/build-cv.mjs       # Prints the CV to PDF
├── src/
│   ├── components/            # Header, footer, carousel, project cards, icons, WhatsApp button
│   ├── data/
│   │   ├── profile.ts         # Bio, skills, education, socials, contact details
│   │   └── projects.ts        # Projects, case studies, colours and filters
│   ├── hooks/                 # Page titles, reduced-motion detection
│   ├── pages/                 # One file per page
│   ├── projects/chess/        # The chess game
│   └── styles/                # Page and project styles
├── Dockerfile
└── vercel.json                # Sends every route to the React app, sets security headers
```

## Updating the content

All the text lives in two files, so you don't need to touch any components:

- **[`src/data/profile.ts`](src/data/profile.ts)**: name, bio, skills, education, certifications, social links and the
  WhatsApp number and greeting.
- **[`src/data/projects.ts`](src/data/projects.ts)**: projects, case studies, screenshots, accent colours and filters.

To add a project, add an entry to `projects` in `projects.ts`. Give it a `caseStudy` and it gets its own page at
`/projects/<slug>` automatically. Put its screenshot in `public/images/projects/` and set `image`.

### Contact form

By default the form opens the visitor's email app with the message filled in. To receive messages straight to your
inbox, create a free form at [Formspree](https://formspree.io) and set its URL as an environment variable (in `.env`
locally, and in your host's settings):

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

> Only put public values in `VITE_` variables. Vite copies them into the JavaScript that every visitor downloads, so
> API keys (Groq, Gemini, OpenAI and so on) must never go in one.

## The CV

The downloadable CV is generated from [`cv/cv.html`](cv/cv.html), so it stays easy to edit:

1. Edit `cv/cv.html` (open it in a browser to preview it).
2. Run `npm run cv` to rebuild `public/Joseph-Mokhampane-CV.pdf`.

It's built to pass applicant tracking systems (ATS): one column, standard section headings, real selectable text in a
standard font (Arial), plain punctuation, and no tables or images.

## Docker

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

Then open http://localhost:8080. The image builds the site with Node 22 and serves it from Nginx, which sends every
page route to the React app and caches hashed assets for a year.

## CI pipeline

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push and pull request to `main`:

1. **Lint & build:** `npm ci`, ESLint, the TypeScript type-check and a production build.
2. **Docker image:** builds the image, starts a container and checks that every page, the CV and the screenshots load.

## Deployment

The site is hosted on **Vercel** at [www.josephmokhampane.co.za](https://www.josephmokhampane.co.za) (domain registered with Truehost, DNS on Vercel). Vercel builds it with `npm run build` and serves `dist/`.
[`vercel.json`](vercel.json) makes direct links such as `/about` work.

- **From GitHub:** every push to `main` deploys to production, and other branches get preview links.
- **From the command line:**

  ```bash
  npx vercel login
  npx vercel --prod
  ```

The Docker image runs anywhere containers do as well: Azure Container Apps, AWS App Runner or Kubernetes.

## License

The code is free to read and learn from. The personal content (text, photos, CV and project screenshots) belongs to
Joseph Moleke Mokhampane. Please don't reuse it as your own.
