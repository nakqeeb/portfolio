import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'khaled-portfolio',
    compatibilityDate: '2026-12-24',
    domains: ['khaled.arqamor.com'],
    workersDev: false,
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'none',
    },
  },
});
