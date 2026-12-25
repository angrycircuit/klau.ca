// @ts-check
import { defineConfig } from 'astro/config';
import projectAssets from './src/integrations/project-assets.mjs';

// https://astro.build/config
// Update `site` to your final domain (e.g. https://klau.ca or https://<username>.github.io).
// If deploying to a project subpath (https://<username>.github.io/<repo>/), set `base: '/<repo>'`.
export default defineConfig({
  site: process.env.SITE_URL || 'https://klau.ca',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [projectAssets()],
});
