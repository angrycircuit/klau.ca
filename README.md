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
    ├── content/projects/         # One folder per project (index.md + assets)
    │   └── <project-slug>/
    │       ├── index.md          # Project dossier & metadata
    │       └── ...               # Co-located images, PDFs, datasets, diagrams
    ├── data/site.ts              # Lab name, contact email, research pillars
    ├── integrations/
    │   └── project-assets.mjs    # Serves & copies co-located project files
    ├── layouts/BaseLayout.astro  # Global header, footer, SEO metadata
    ├── pages/
    │   ├── index.astro           # Landing page (STEM research & grant overview)
    │   ├── funding.astro         # Grant pathways, governance & partner readiness
    │   ├── about.astro           # About KLau Research Inc. & capabilities
    │   ├── 404.astro             # Custom 404 page
    │   └── projects/
    │       ├── index.astro       # Filterable projects & publications archive
    │       └── [id].astro        # Dynamic dossier page per project folder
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

*(Optional: configure a Git author identity for this repository only, from inside the `klau.ca` directory:)*

```bash
git config --local user.name "Your Name"
git config --local user.email "you@klau.ca"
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
- **One folder per project:** Create a folder inside `src/content/projects/<project-slug>/` with an `index.md` file plus any images, diagrams, PDFs, or downloadable files belonging to that project:

  ```text
  src/content/projects/my-new-project/
  ├── index.md
  ├── architecture.png
  └── datasheet.pdf
  ```

  - The folder automatically publishes at **`/projects/<project-slug>/`**, appears on `/projects/`, and appears on the home page when `featured: true`.
  - Reference co-located images or downloadable files right next to `index.md` with relative paths:
    ```markdown
    ![System Architecture](./architecture.png)

    [Download Datasheet (PDF)](./datasheet.pdf)
    ```
  - Example `src/content/projects/my-new-project/index.md` frontmatter:

  ```markdown
  ---
  code: 'KLR-05'
  title: 'Project or Paper Title'
  subtitle: 'Short one-line technical subtitle'
  summary: 'Brief abstract displayed on project cards and page metadata.'
  category: 'Clinical & Biomedical Research' # Clinical & Biomedical Research | RF Sensing & Instrumentation | Precision Mechatronics & Actuators | Open Scientific Infrastructure
  status: 'Published'                        # Published | Active | Prototype | Grant-Seeking
  featured: true
  order: 5
  authors: ['Author One', 'Author Two']
  venue: 'Journal or Conference Name'
  affiliations: 'Partner Institutions, Ontario, Canada'
  funding: 'Granting agency or sponsor acknowledgment'
  doi: 'https://doi.org/...'
  pdfs:                                      # Co-located PDFs inside this project folder
    - label: 'Full Paper (PDF)'
      file: 'paper.pdf'
  tags: ['Tag 1', 'Tag 2']
  metrics:
    - label: 'Key Metric'
      value: 'Value'
  ---

  ## Overview

  Write your project documentation in standard Markdown.
  ```

---

## 5. Deploying to GitHub Pages (`klau.ca`)

Deployments are automated by `.github/workflows/deploy.yml` whenever commits are pushed to the `main` branch.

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
