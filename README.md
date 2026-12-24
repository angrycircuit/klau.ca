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

## Deploying to GitHub Pages (`klau.ca` + Cloudflare DNS)

1. Push the `main` branch to GitHub:
   ```bash
   git push -u origin main
   ```
2. In GitHub (`angrycircuit/klau.ca`), open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. In Cloudflare DNS for `klau.ca`, configure:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - *(Optional IPv6)* `AAAA` records for `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `angrycircuit.github.io`
   - Set Proxy status to **DNS only (grey cloud)** while GitHub verifies the domain and provisions the TLS certificate.
4. In GitHub **Settings → Pages → Custom domain**, enter `klau.ca`, save, wait for the DNS check to pass, and enable **Enforce HTTPS**.
5. *(Optional)* If you later enable Cloudflare proxy (**orange cloud**), set Cloudflare **SSL/TLS → Overview** to **Full (strict)** to prevent redirect loops.
