import tailwindcss from '@tailwindcss/vite';
import { defineConfig, sharpImageService } from 'astro/config';

import { SITE_URL } from './src/data/site';

export default defineConfig({
  site: SITE_URL,
  image: {
    // Screenshots are mostly small text, so AVIF gets more than its default quality of 50.
    // Quality is not part of the image filename, and browsers cache images for a year. To change it,
    // rename the screenshots too.
    service: sharpImageService({
      avif: { quality: 60 },
      webp: { quality: 80, smartSubsample: true },
    }),
  },
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
