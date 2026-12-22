// Small local server with auto refresh. No packages needed.  npm run dev
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const port = Number(process.env.PORT) || 5173;
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};
const refresh = "<script>new EventSource('/__changes').onmessage=()=>location.reload()</script>";
const open = new Set();

http
  .createServer((req, res) => {
    if (req.url === '/__changes') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
      res.write('\n');
      open.add(res);
      return req.on('close', () => open.delete(res));
    }
    let name;
    try {
      name = decodeURIComponent(req.url.split('?')[0]);
    } catch {
      return res.writeHead(400).end('Bad address');
    }
    const file = path.join(root, name === '/' ? 'index.html' : name);
    if (!file.startsWith(root + path.sep)) return res.writeHead(403).end('Not allowed');
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end('Not found');
      const ext = path.extname(file);
      res.writeHead(200, {
        'Content-Type': (types[ext] || 'application/octet-stream') + '; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(ext === '.html' ? data.toString().replace('</body>', refresh + '</body>') : data);
    });
  })
  .listen(port, '127.0.0.1', () => console.log(`Farm in 3D is running: http://localhost:${port}  (Ctrl+C to stop)`));

let timer;
for (const target of ['src', 'index.html'])
  fs.watch(path.join(root, target), () => {
    clearTimeout(timer);
    timer = setTimeout(() => open.forEach(r => r.write('data: changed\n\n')), 150);
  });
