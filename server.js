// Zero-dependency Node.js server (no npm install needed)
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const startedAt = new Date();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function info() {
  return {
    app: 'devops-demo',
    version: process.env.APP_VERSION || '1.0.0',
    commit: process.env.GIT_SHA || 'local',
    deployedBy: process.env.DEPLOYED_BY || 'manual',
    environment: process.env.APP_ENV || 'development',
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
    uptimeSeconds: Math.round(process.uptime()),
    startedAt: startedAt.toISOString(),
  };
}

function createServer() {
  return http.createServer((req, res) => {
    const url = req.url.split('?')[0];

    if (url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'ok' }));
    }
    if (url === '/api/info') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(info()));
    }

    // static files
    let filePath = path.join(PUBLIC_DIR, url === '/' ? 'index.html' : url);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(data);
    });
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = { createServer, info };
