// server.ts
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createApp } from './server/app';
import { config } from './server/config/env';
import { initDriver, closeDriver } from './server/db/driver';

async function startServer() {
  const app = createApp();
  const PORT = config.port;

  // Initialize CognoDB Driver (non-blocking, falls back smoothly to graph simulation engine if credentials are not configured)
  try {
    const connResult = await initDriver();
    if (connResult.connected) {
      console.log('[Server] CognoDB Bolt connection active.');
    } else {
      console.log('[Server] Operating with high-fidelity In-Memory Graph Engine.');
    }
  } catch (err) {
    console.warn('[Server] Notice during driver initialization:', err);
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0' },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] SkillGraph server running at http://0.0.0.0:${PORT}`);
  });

  // Graceful Shutdown
  const shutdown = async (signal: string) => {
    console.log(`[Server] Received ${signal}. Closing server and database drivers...`);
    server.close(async () => {
      await closeDriver();
      console.log('[Server] Graceful shutdown completed.');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((err) => {
  console.error('[Server] Fatal server startup error:', err);
  process.exit(1);
});
