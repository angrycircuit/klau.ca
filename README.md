# KLau Research Inc. (`klau.ca`)

Static science & technology research website built with [Astro](https://astro.build) and configured for automated deployment to **GitHub Pages**.

## Project Structure

```text
├── .github/workflows/deploy.yml  # Automated GitHub Pages build & deploy
├── astro.config.mjs              # Astro & GitHub Pages base/site config
├── public/
│   ├── .nojekyll                 # Ensures _astro assets are served cleanly
│   └── favicon.svg               # Site emblem
└── src/
    ├── components/
    │   └── ProjectCard.astro     # Reusable project showcase card
    ├── content.config.ts         # Astro Content Collection schema for projects
    ├── content/projects/*.md     # Individual research project dossiers
    ├── data/site.ts              # Lab name, contact email, research pillars
    ├── layouts/BaseLayout.astro  # Global header, footer, SEO metadata
    ├── pages/
    │   ├── index.astro           # Landing page
    │   ├── about.astro           # About KLau Research Inc.
    │   ├── 404.astro             # Custom 404 page
    │   └── projects/
    │       ├── index.astro       # Filterable projects showcase
    │       └── [id].astro        # Dynamic page per project markdown file
    ├── styles/global.css         # Design system & prose styling
    └── utils/url.ts              # Base-path safe URL helper
```

## Local Development & Review

1. Start the local development server (with live hot reload):
   ```bash
   npm run dev
   ```
   Open `http://localhost:4321` in your browser.

2. Test the exact production build locally before pushing:
   ```bash
   npm run build
   npm run preview
   ```
   Open the preview URL printed in the terminal (default `http://localhost:4321`).

## Adding or Editing Research Projects

Every `.md` file inside `src/content/projects/` automatically appears on `/projects/` (and on the home page when `featured: true`) and gets its own dedicated showcase page at `/projects/<filename>/`.

Edit site-wide branding, email, GitHub link, and research pillars in `src/data/site.ts`.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g., `klau.ca`).
2. Add the remote and push the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Push to `main` (or trigger the workflow manually from the **Actions** tab) to publish automatically.
5. *(Optional Custom Domain)* Under **Settings → Pages → Custom domain**, enter `klau.ca`, configure DNS (`A`/`AAAA` or `CNAME` records at your registrar), and enable **Enforce HTTPS**.
