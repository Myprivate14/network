import { defineConfig } from 'vite';

// The site is published to GitHub Pages under https://myprivate14.github.io/network/
// so every emitted URL must be prefixed with /network/.
export default defineConfig({
  base: '/network/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets', // bundles land in dist/assets/ alongside public assets/images/
  },
  preview: {
    host: true,
    allowedHosts: true, // accept localhost and forwarded preview hostnames
  },
});
