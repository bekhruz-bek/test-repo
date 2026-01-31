const http = require('http');

const port = process.env.PORT || 3000;

const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Simple Node.js Site</title>
    <style>
      body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; padding: 2rem; }
      h1 { color: #2b6cb0; }
    </style>
  </head>
  <body>
    <h1>Hello from Node.js!</h1>
    <p>This is a simple HTML response served from a single endpoint.</p>
  </body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});