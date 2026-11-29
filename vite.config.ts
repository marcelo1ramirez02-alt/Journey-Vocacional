import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function standaloneExpressApi(): Plugin {
  return {
    name: 'standalone-express-api',
    configureServer(viteServer) {
      if (viteServer.config.server.middlewareMode) {
        return;
      }
      viteServer.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api')) {
          return next();
        }
        try {
          dotenv.config({override: true});
          const mod = await viteServer.ssrLoadModule('/app.ts');
          return mod.default(req, res, next);
        } catch (err) {
          viteServer.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), standaloneExpressApi()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
