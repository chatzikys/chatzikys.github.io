// Prints the built resume page to a PDF with Chrome.
// Usage: pnpm build && pnpm cv [output.pdf]   (set CHROME_PATH if Chrome is not found)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'dist/public');
const target = path.resolve(process.argv[2] ?? path.join(root, 'public/Stefanos-Chatzikyriakou-CV.pdf'));
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  let file = path.join(site, decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
  if (!file.startsWith(site) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
const pdf = path.join(tmp, 'cv.pdf');
try {
  const code = await new Promise((resolve, reject) => {
    const chrome = spawn(
      process.env.CHROME_PATH ?? 'google-chrome',
      [
        '--headless',
        '--no-sandbox',
        '--disable-gpu',
        '--no-proxy-server',
        `--user-data-dir=${path.join(tmp, 'profile')}`,
        '--no-pdf-header-footer',
        '--virtual-time-budget=5000',
        `--print-to-pdf=${pdf}`,
        `http://127.0.0.1:${server.address().port}/resume/`,
      ],
      { stdio: 'inherit', timeout: 60_000 },
    );
    chrome.on('error', reject);
    chrome.on('exit', resolve);
  });
  if (code !== 0 || !fs.existsSync(pdf)) throw new Error(`Chrome did not produce a PDF (exit ${code})`);
  fs.copyFileSync(pdf, target);
  console.log(`Wrote ${target}`);
} finally {
  server.close();
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
