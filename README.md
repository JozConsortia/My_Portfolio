# Joseph Moleke Mokhampane — Portfolio

[![CI](https://github.com/JozConsortia/My_Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/JozConsortia/My_Portfolio/actions/workflows/ci.yml)

Personal portfolio of Joseph Moleke Mokhampane, Computer Science graduate (Tshwane University of Technology) and full-stack developer focused on cloud and DevOps.

Built with **React 19, TypeScript, React Router and Vite**, packaged with **Docker + Nginx**, and checked by **GitHub Actions** on every push.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: introduction, what I do, recent projects |
| `/about` | About: bio, education, certifications, strengths |
| `/skills` | Skills: technical stack, delivery workflow, coursework |
| `/projects` | Projects: client work, full-stack projects and more |
| `/projects/chess` | Live, playable chess game with an AI opponent |
| `/contact` | Contact: details and message form |

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run lint
```

## Editing content

- Bio, skills, socials and contact details: [`src/data/profile.ts`](src/data/profile.ts)
- Projects, case studies, accent colours and filters: [`src/data/projects.ts`](src/data/projects.ts)
- Project screenshots: `public/images/projects/*.webp` (1200×750). Set a project's `image` to show its screenshot.
- Social link preview image: `public/og-image.png` (1200×630)

Projects with a `caseStudy` automatically get their own page at `/projects/<slug>`.

## CV

The downloadable CV (`public/Joseph-Mokhampane-CV.pdf`) is generated from [`cv/cv.html`](cv/cv.html):

1. Edit `cv/cv.html` (open it in a browser to preview).
2. Run `npm run cv` to regenerate the PDF. It needs Chrome or Edge installed; set `CHROME_PATH` if yours is somewhere unusual.

## Docker

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio   # open http://localhost:8080
```

A multi-stage [`Dockerfile`](Dockerfile) builds the site with Node 22 and serves it from Nginx ([`docker/nginx.conf`](docker/nginx.conf)), which handles client-side routes and long-term caching of hashed assets.

## CI/CD

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push and pull request to `main`:

1. **Lint & build:** `npm ci`, ESLint, TypeScript type-check and production build.
2. **Docker image:** builds the image, starts a container and smoke-tests the home page, a client-side route and the CV download.

## Contact form

By default the form opens the visitor's email app with the message pre-filled. To receive messages directly, create a free form at [Formspree](https://formspree.io) and add its URL to `.env` (and to your host's environment variables):

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

## Deployment

Deploy to **Vercel** by importing the repository; [`vercel.json`](vercel.json) makes direct links such as `/about` work. Any container host (Azure Container Apps, AWS App Runner, Kubernetes) can run the Docker image instead.
