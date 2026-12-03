import express from 'express';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export function createApp({ version = process.env.APP_VERSION || 'dev' } = {}) {
  const app = express();
  const startedAt = new Date().toISOString();

  app.get('/healthz', (_req, res) => res.send('ok'));

  app.get('/api/info', (_req, res) => {
    res.json({ version, pod: os.hostname(), startedAt });
  });

  app.use(express.static(path.join(here, '..', 'public')));
  return app;
}
