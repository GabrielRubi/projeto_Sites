const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const HOST = '127.0.0.1';
const RELOAD_PATH = '/__reload';
const RELOAD_SCRIPT = `<script>new EventSource('${RELOAD_PATH}').onmessage = () => location.reload()</script>`;
const DEBOUNCE_MS = 100;
const CONTENT_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg'
};

function resolveFile(root, url) {
    let pathname;
    try {
        pathname = decodeURIComponent(url.split('?')[0]);
    } catch {
        return null;
    }
    const segments = pathname.split(/[\\/]+/).filter(Boolean);
    if (segments.some(segment => segment.startsWith('.') || segment.includes(':') || segment.includes('\0'))) return null;
    return path.join(root, ...(segments.length ? segments : ['index.html']));
}

function createDevServer(root) {
    const clients = new Set();
    let timer;
    const watcher = fs.watch(root, { recursive: true }, (event, file) => {
        if (file && file.split(path.sep).some(segment => segment.startsWith('.'))) return;
        clearTimeout(timer);
        timer = setTimeout(() => clients.forEach(client => client.write('data: reload\n\n')), DEBOUNCE_MS);
    });

    const server = http.createServer((request, response) => {
        const { port } = server.address();
        if (![`localhost:${port}`, `${HOST}:${port}`].includes(request.headers.host)) return response.writeHead(403).end();
        if (request.url === RELOAD_PATH) {
            response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
            response.write(': connected\n\n');
            clients.add(response);
            return request.on('close', () => clients.delete(response));
        }
        const file = resolveFile(root, request.url);
        if (!file) return response.writeHead(404).end();
        fs.readFile(file, (error, data) => {
            if (error) return response.writeHead(404).end();
            const isAppPage = file === path.join(root, 'index.html');
            response.writeHead(200, { 'Content-Type': CONTENT_TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
            response.end(isAppPage ? data.toString().replace('</body>', () => `${RELOAD_SCRIPT}</body>`) : data);
        });
    });
    server.on('close', () => {
        clearTimeout(timer);
        watcher.close();
    });
    return server;
}

module.exports = { createDevServer };

if (require.main === module) {
    const port = Number(process.env.PORT) || 5173;
    createDevServer(path.join(__dirname, '..')).listen(port, HOST, () => console.log(`http://localhost:${port}`));
}
