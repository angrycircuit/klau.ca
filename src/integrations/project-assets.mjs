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
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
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
 * non-Markdown files from `src/content/projects/<slug>/` to `/projects/<slug>/`
 * and from `src/content/perspectives/<slug>/` to `/perspectives/<slug>/`,
 * so every project or essay's Markdown, images, PDFs, audio podcasts, and
 * attachments can live inside a single folder.
 */
const CONTENT_MOUNTS = [
  { src: 'src/content/projects', urlSegment: 'projects' },
  { src: 'src/content/perspectives', urlSegment: 'perspectives' },
];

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
        const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
        const mounts = CONTENT_MOUNTS.map((mount) => ({
          root: path.resolve(rootDir, mount.src),
          prefix: `${normalizedBase}${mount.urlSegment}/`,
        }));

        server.middlewares.use((req, res, next) => {
          if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
            return next();
          }

          const rawPathname = req.url.split('?')[0];
          const activeMount = mounts.find((m) => rawPathname.startsWith(m.prefix));
          if (!activeMount) {
            return next();
          }

          let relPath;
          try {
            relPath = decodeURIComponent(rawPathname.slice(activeMount.prefix.length));
          } catch {
            return next();
          }

          if (!relPath || relPath.endsWith('/')) {
            return next();
          }

          const candidate = path.resolve(activeMount.root, relPath);
          if (!candidate.startsWith(`${activeMount.root}${path.sep}`)) {
            return next();
          }

          const basename = path.basename(candidate);
          if (isExcludedFile(basename)) {
            return next();
          }

          if (!fs.existsSync(candidate)) {
            return next();
          }

          const stat = fs.statSync(candidate);
          if (!stat.isFile()) {
            return next();
          }

          const ext = path.extname(basename).toLowerCase();
          const contentType = MIME_TYPES[ext] || 'application/octet-stream';
          res.setHeader('Content-Type', contentType);
          res.setHeader('Accept-Ranges', 'bytes');

          const range = req.headers.range;
          if (range) {
            const match = /^bytes=(\d*)-(\d*)$/.exec(range);
            if (!match) {
              res.statusCode = 416;
              res.setHeader('Content-Range', `bytes */${stat.size}`);
              return res.end();
            }
            const start = match[1] ? Number(match[1]) : 0;
            const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
            if (start >= stat.size || start > end) {
              res.statusCode = 416;
              res.setHeader('Content-Range', `bytes */${stat.size}`);
              return res.end();
            }
            res.statusCode = 206;
            res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
            res.setHeader('Content-Length', String(end - start + 1));
            if (req.method === 'HEAD') return res.end();
            return fs.createReadStream(candidate, { start, end }).pipe(res);
          }

          res.setHeader('Content-Length', String(stat.size));
          if (req.method === 'HEAD') return res.end();
          fs.createReadStream(candidate).pipe(res);
        });
      },

      'astro:build:done': ({ dir }) => {
        const distRoot = fileURLToPath(dir);
        for (const mount of CONTENT_MOUNTS) {
          const srcRoot = path.resolve(rootDir, mount.src);
          const destDir = path.resolve(distRoot, mount.urlSegment);
          copyProjectAssets(srcRoot, destDir);
        }
      },
    },
  };
}
