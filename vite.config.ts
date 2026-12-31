import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Vite's default is for browsers from 2023 on. With it, the build rewrites (max-width: 640px) as (width<=640px),
    // which older iPhones and Samsung Internet cannot read, so they would show the desktop layout on a phone.
    target: ['chrome88', 'edge88', 'firefox78', 'safari14.1', 'ios14.5'],
    // Keep small images out of the JavaScript bundle so the first load stays light.
    assetsInlineLimit: 0,
  },
});
