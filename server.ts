import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import prodApp from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

// Vite middleware + Express API configuration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const devServer = express();
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    // Hot-load /api routes on every request in dev mode so changes in app.ts apply immediately
    devServer.use(async (req, res, next) => {
      if (!req.url?.startsWith('/api')) {
        return next();
      }
      try {
        dotenv.config({ override: true });
        const mod = await vite.ssrLoadModule('/app.ts');
        return mod.default(req, res, next);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    devServer.use(vite.middlewares);

    devServer.listen(PORT, '0.0.0.0', () => {
      console.log(`Dev server running on http://0.0.0.0:${PORT} (API HMR enabled)`);
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    prodApp.use(express.static(distPath));
    prodApp.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });

    prodApp.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on http://0.0.0.0:${PORT}`);
    });
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
