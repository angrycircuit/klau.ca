# KLau Research Inc. (`klau.ca`)

Static science & technology research website built with [Astro](https://astro.build) and configured for automated deployment to **GitHub Pages** (`https://github.com/angrycircuit/klau.ca`) with DNS managed on **Cloudflare**.

---

## Project Structure

```text
├── .github/workflows/deploy.yml  # Automated GitHub Pages build & deploy
├── astro.config.mjs              # Astro & GitHub Pages base/site config
├── public/
│   ├── .nojekyll                 # Ensures _astro assets are served cleanly
│   ├── CNAME                     # Custom domain declaration (klau.ca)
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

---

## 1. Installing Required Tools

This project requires **Git** and **Node.js LTS (`>= 22.23.4`)** (which includes `npm`). Follow the steps for your operating system below.

### Windows (10 / 11)

Open **PowerShell** (or Windows Terminal) and install Git and Node.js LTS via `winget`:

```powershell
winget install --id Git.Git -e --source winget
winget install --id OpenJS.NodeJS.LTS -e --source winget
```

*(Alternatively, download the installers directly from [git-scm.com](https://git-scm.com/download/win) and [nodejs.org](https://nodejs.org/), or use [nvm-windows](https://github.com/coreybutler/nvm-windows) if you need to switch Node versions.)*

**Close and reopen PowerShell**, then verify the installation:

```powershell
git --version
node -v
npm -v
```

### Ubuntu (22.04 / 24.04+)

> **Note:** Ubuntu's default `apt` Node.js package is typically too old for Astro 7 (`>= 22.23.4`). Install Node.js LTS via **nvm** instead.

1. Install `git` and `curl`:
   ```bash
   sudo apt update
   sudo apt install -y git curl
   ```
2. Install **nvm** (Node Version Manager):
   ```bash
   curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
   ```
3. Reload your shell and install the latest **Node.js LTS**:
   ```bash
   source ~/.bashrc
   nvm install --lts
   nvm alias default 'lts/*'
   ```
4. Verify the installation:
   ```bash
   git --version
   node -v
   npm -v
   ```

### macOS

1. Install **Homebrew** (if not already installed) from [brew.sh](https://brew.sh/):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
2. Install **Git** and **Node.js** (or `nvm`):
   ```bash
   brew install git node
   ```
   *(If you prefer managing multiple Node versions on macOS, install `nvm` instead: `curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash`, reload `~/.zshrc` with `source ~/.zshrc`, then run `nvm install --lts`.)*
3. Verify the installation:
   ```bash
   git --version
   node -v
   npm -v
   ```

---

## 2. Clone the Repository & Install Dependencies

Run these commands on Windows (PowerShell/Git Bash), Ubuntu, or macOS:

```bash
git clone https://github.com/angrycircuit/klau.ca.git
cd klau.ca
npm install
```

*(If you have not configured your Git identity on this machine yet, set it once before committing:)*

```bash
git config --global user.name "Your Name"
git config --global user.email "you@klau.ca"
```

---

## 3. Preview the Website Locally

### Option A: Live Development Server (Hot Reload)

Use this while editing pages, styles, or project Markdown files:

```bash
npm run dev
```

Open **`http://localhost:4321`** in your browser. Changes save and refresh automatically. Press `Ctrl+C` (or `q` + `Enter`) to stop.

*(You can also run the dev server in background mode using `npx astro dev --background`, and manage it with `npx astro dev status`, `npx astro dev logs`, and `npx astro dev stop`.)*

### Option B: Preview the Exact Production Build

Before pushing to GitHub, build the static site and inspect the exact files that GitHub Pages will serve:

```bash
npm run build
npm run preview
```

Open the local URL printed in your terminal (default **`http://localhost:4321`**) to verify all routes (`/`, `/projects/`, `/projects/<slug>/`, `/about/`, `/404`).

---

## 4. Adding or Editing Research Projects & Content

- **Site-wide settings:** Edit lab name, description, email, GitHub link, research pillars, and principles in `src/data/site.ts`.
- **Adding a project showcase page:** Create a new `.md` file in `src/content/projects/` (for example, `src/content/projects/my-new-project.md`). It automatically appears on `/projects/`, gets its own page at `/projects/my-new-project/`, and appears on the home page when `featured: true`:

  ```markdown
  ---
  code: 'KLR-05'
  title: 'Project Title'
  subtitle: 'Short one-line technical subtitle'
  summary: 'Brief abstract displayed on project cards and page metadata.'
  category: 'Computational Science' # Computational Science | Hardware & Instrumentation | Applied Physics | Open Scientific Software
  status: 'Active'                  # Active | Prototype | Published | Archived
  year: '2026'
  featured: true
  order: 5
  lead: 'KLau Research Group'
  tags: ['Tag 1', 'Tag 2']
  metrics:
    - label: 'Key Metric'
      value: 'Value'
  links:
    repo: 'https://github.com/angrycircuit/example'
  ---

  ## Overview

  Write your project documentation in standard Markdown.
  ```

---

## 5. Deploying to GitHub Pages (`klau.ca` + Cloudflare DNS)

Deployments are automated by `.github/workflows/deploy.yml` whenever commits are pushed to the `main` branch.

### One-Time Setup

1. **Push the `main` branch to GitHub:**
   ```bash
   git push -u origin main
   ```
2. **Enable GitHub Actions as the Pages source:**
   - Open `https://github.com/angrycircuit/klau.ca/settings/pages`
   - Under **Build and deployment → Source**, select **GitHub Actions**.
3. **Configure DNS records in Cloudflare (`klau.ca` → DNS → Records):**

   | Type | Name | Target / Value | Proxy status |
   | --- | --- | --- | --- |
   | `A` | `@` | `185.199.108.153` | **DNS only** (grey cloud) |
   | `A` | `@` | `185.199.109.153` | **DNS only** (grey cloud) |
   | `A` | `@` | `185.199.110.153` | **DNS only** (grey cloud) |
   | `A` | `@` | `185.199.111.153` | **DNS only** (grey cloud) |
   | `AAAA` *(optional)* | `@` | `2606:50c0:8000::153` | **DNS only** (grey cloud) |
   | `AAAA` *(optional)* | `@` | `2606:50c0:8001::153` | **DNS only** (grey cloud) |
   | `AAAA` *(optional)* | `@` | `2606:50c0:8002::153` | **DNS only** (grey cloud) |
   | `AAAA` *(optional)* | `@` | `2606:50c0:8003::153` | **DNS only** (grey cloud) |
   | `CNAME` | `www` | `angrycircuit.github.io` | **DNS only** (grey cloud) |

4. **Attach the custom domain in GitHub Pages:**
   - Under **Settings → Pages → Custom domain**, enter `klau.ca` and click **Save**.
   - Keep Cloudflare records set to **DNS only (grey cloud)** while GitHub verifies DNS and provisions your TLS certificate.
   - Once verified, enable **Enforce HTTPS**.
   - *(Optional)* If you later enable Cloudflare proxy (**orange cloud**), first set Cloudflare **SSL/TLS → Overview** to **Full (strict)** to avoid redirect loops.
5. **Run the initial workflow (if needed):**
   - Open `https://github.com/angrycircuit/klau.ca/actions`, select **Deploy KLau Research Website to GitHub Pages**, and click **Run workflow**.

### Day-to-Day Deployment Workflow

Whenever you make changes on Windows, Ubuntu, or macOS:

```bash
# 1. Verify the site builds cleanly
npm run build

# 2. Commit and push to main
git add .
git commit -m "Describe your update"
git push origin main
```

GitHub Actions will automatically build the Astro site and publish it to **`https://klau.ca`** (usually within 1–2 minutes). Monitor deployment status under the **Actions** tab on GitHub.
