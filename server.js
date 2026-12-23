const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let reqUrl;
  try {
    reqUrl = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  if (reqUrl === '/') {
    reqUrl = '/index.html';
  } else if (reqUrl === '/ru' || reqUrl === '/ru/') {
    reqUrl = '/ru/index.html';
  } else if (reqUrl === '/en' || reqUrl === '/en/') {
    reqUrl = '/en/index.html';
  } else if (reqUrl === '/ru/support' || reqUrl === '/ru/support/') {
    reqUrl = '/ru/support/index.html';
  } else if (reqUrl === '/en/support' || reqUrl === '/en/support/') {
    reqUrl = '/en/support/index.html';
  } else if (reqUrl === '/ru/privacy' || reqUrl === '/ru/privacy/') {
    reqUrl = '/ru/privacy/index.html';
  } else if (reqUrl === '/en/privacy' || reqUrl === '/en/privacy/') {
    reqUrl = '/en/privacy/index.html';
  }

  let filePath = path.resolve(PUBLIC_DIR, '.' + reqUrl);
  const serverScriptPath = path.resolve(PUBLIC_DIR, 'server.js');

  if (
    (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) ||
    filePath === serverScriptPath
  ) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }

    if (stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('500 Internal Server Error');
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`ArcheryPro Web Landing running on http://localhost:${PORT}/`);
});
