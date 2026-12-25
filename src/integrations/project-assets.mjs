import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MIME_TYPES = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.zip': 'application/zip',
  '.tar': 'application/x-tar',
  '.gz': 'application/gzip',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.stl': 'model/stl',
  '.step': 'application/step',
  '.stp': 'application/step',
};

function isExcludedFile(filename) {
  const lower = filename.toLowerCase();
  return filename.startsWith('.') || lower.endsWith('.md') || lower.endsWith('.mdx');
}

function copyProjectAssets(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;

  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;

    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      copyProjectAssets(srcPath, destPath);
    } else if (entry.isFile() && !isExcludedFile(entry.name)) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Astro integration that serves (in dev) and copies (on build) co-located
 * non-Markdown files from `src/content/projects/<slug>/` to `/projects/<slug>/`,
 * so every project's Markdown, images, PDFs, datasets, and attachments can live
 * inside a single project folder.
 */
export default function projectAssets() {
  let rootDir = process.cwd();
  let basePath = '/';

  return {
    name: 'klau-project-assets',
    hooks: {
      'astro:config:done': ({ config }) => {
        rootDir = fileURLToPath(config.root);
        basePath = config.base || '/';
      },

      'astro:server:setup': ({ server }) => {
        const projectsRoot = path.resolve(rootDir, 'src/content/projects');
        const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
        const prefix = `${normalizedBase}projects/`;

        server.middlewares.use((req, res, next) => {
          if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
            return next();
          }

          const rawPathname = req.url.split('?')[0];
          if (!rawPathname.startsWith(prefix)) {
            return next();
          }

          let relPath;
          try {
            relPath = decodeURIComponent(rawPathname.slice(prefix.length));
          } catch {
            return next();
          }

          if (!relPath || relPath.endsWith('/')) {
            return next();
          }

          const candidate = path.resolve(projectsRoot, relPath);
          if (!candidate.startsWith(`${projectsRoot}${path.sep}`)) {
            return next();
          }

          const basename = path.basename(candidate);
          if (isExcludedFile(basename)) {
            return next();
          }

          if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
            return next();
          }

          const ext = path.extname(basename).toLowerCase();
          res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
          fs.createReadStream(candidate).pipe(res);
        });
      },

      'astro:build:done': ({ dir }) => {
        const projectsRoot = path.resolve(rootDir, 'src/content/projects');
        const distProjectsDir = path.resolve(fileURLToPath(dir), 'projects');
        copyProjectAssets(projectsRoot, distProjectsDir);
      },
    },
  };
}
