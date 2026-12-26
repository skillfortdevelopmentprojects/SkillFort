import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep small images out of the JavaScript bundle so the first load stays light.
    assetsInlineLimit: 0,
  },
});
