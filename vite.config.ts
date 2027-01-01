import { existsSync } from 'node:fs';
import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Runs the accounts and orders server together with `npm run dev` and `npm run preview`. */
function accountsApi(): Plugin {
  // Loaded only when a server starts, because the build machine may have an older Node.
  const mount = async (middlewares: Connect.Server) => {
    const { createApi } = await import('./server/api.mjs');
    if (existsSync('.env')) process.loadEnvFile('.env');
    middlewares.use('/api', createApi({ printLinks: true }));
  };
  return {
    name: 'accounts-api',
    configureServer: ({ middlewares }) => mount(middlewares),
    configurePreviewServer: ({ middlewares }) => mount(middlewares),
  };
}

export default defineConfig({
  plugins: [react(), accountsApi()],
  build: {
    // Vite's default is for browsers from 2023 on. With it, the build rewrites (max-width: 640px) as (width<=640px),
    // which older iPhones and Samsung Internet cannot read, so they would show the desktop layout on a phone.
    target: ['chrome88', 'edge88', 'firefox78', 'safari14.1', 'ios14.5'],
    // Keep small images out of the JavaScript bundle so the first load stays light.
    assetsInlineLimit: 0,
  },
});
