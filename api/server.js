// CS 3338: local-only infrastructure flow; no auth or solar image inference.
import express from 'express';
import pg from 'pg';
import fs from 'node:fs/promises';
import path from 'node:path';

const app = express();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const inferenceUrl = process.env.INFERENCE_URL || 'http://inference:8100';
const uploadDir = process.env.UPLOAD_DIR || '/app/uploads';
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');
app.get('/api/health', (_req, res) => res.json({
  service: 'Node.js/Express API gateway',
  status: 'ok',
  project: 'SFS Docker connectivity demonstration',
  solar_application_implemented: false,
  authentication_implemented: false
}));

// One explicitly invoked smoke test: browser -> Nginx -> Express -> Postgres,
// shared Docker volume -> FastAPI inference placeholder -> browser.
app.post('/api/flow-test', async (_req, res) => {
  try {
    const db = await pool.query('SELECT 1 AS online');
    const testFile = 'flow-check.json';
    const marker = { source: 'express-gateway', purpose: 'infrastructure-only', actual_solar_observation: false };
    await fs.writeFile(path.join(uploadDir, testFile), JSON.stringify(marker), 'utf8');
    const response = await fetch(`${inferenceUrl}/inspect-placeholder`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: testFile }), signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error(`Inference service HTTP ${response.status}`);
    const inference = await response.json();
    res.json({
      kind: 'infrastructure-only',
      database: db.rows[0]?.online === 1 ? 'connected' : 'not connected',
      shared_upload_volume: inference.file_read ? 'verified' : 'not verified',
      inference_service: inference.service,
      inference_placeholder: inference,
      segmentation_implemented: false,
      authentication_implemented: false
    });
  } catch (err) {
    console.error('Flow test failed:', err?.message || err);
    res.status(503).json({ kind: 'infrastructure-only', status: 'failed', detail: 'One or more service checks failed; inspect container logs.' });
  }
});

app.use((_req, res) => res.status(404).json({ error: 'Demo route unavailable. Solar application endpoints not implemented.' }));
app.listen(port, '0.0.0.0', () => console.log(`SFS infrastructure gateway listening on ${port}`));
