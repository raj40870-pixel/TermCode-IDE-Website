import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';

const distDir = path.join(__dirname, 'dist');
const publicDir = path.join(__dirname, 'public');
const staticDir =
  process.env.NODE_ENV === 'production' && fs.existsSync(path.join(distDir, 'index.html'))
    ? distDir
    : publicDir;

app.use(express.json({ limit: '512kb' }));

// Match Cache-Control rules from the repository's _headers file
app.use((req, res, next) => {
  if (req.path === '/' || req.path.endsWith('.html')) {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  }
  next();
});

app.use(express.static(staticDir));

// Fallback to index.html for extension-less routes
app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    res.status(404).send('Not Found');
    return;
  }
  res.sendFile(path.join(staticDir, 'index.html'));
});

app.listen(port, host, () => {
  console.log(`CodeEditor IDE - Mobile Coding running at http://${host}:${port}`);
});
