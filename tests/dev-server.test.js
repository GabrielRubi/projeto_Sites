const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { createDevServer } = require('../tools/dev-server');

async function startServer(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-server-'));
    fs.writeFileSync(path.join(root, 'index.html'), '<body><h1>app</h1></body>');
    fs.mkdirSync(path.join(root, '.git'));
    fs.writeFileSync(path.join(root, '.git', 'config'), 'secret');
    const server = createDevServer(root);
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    t.after(() => {
        server.closeAllConnections();
        server.close();
        fs.rmSync(root, { recursive: true, force: true });
    });
    return { root, port: server.address().port };
}

function request(port, url, headers = {}) {
    return new Promise((resolve, reject) => {
        http.get({ host: '127.0.0.1', port, path: url, headers }, response => {
            let body = '';
            response.on('data', chunk => { body += chunk });
            response.on('end', () => resolve({ status: response.statusCode, body, headers: response.headers }));
        }).on('error', reject);
    });
}

test('serves index.html with the reload script and no cache', async t => {
    const { port } = await startServer(t);
    const response = await request(port, '/');
    assert.equal(response.status, 200);
    assert.match(response.body, /<h1>app<\/h1><script>new EventSource\('\/__reload'\)/);
    assert.equal(response.headers['cache-control'], 'no-store');
});

test('does not serve hidden files, files outside the root or foreign hosts', async t => {
    const { port } = await startServer(t);
    for (const url of ['/.git/config', '/%2e%2e/%2e%2e/etc/passwd', '/..%5c..%5csecret', '/%E0%A4%A', '/missing.js']) {
        assert.equal((await request(port, url)).status, 404, url);
    }
    assert.equal((await request(port, '/', { host: 'evil.example' })).status, 403);
});

test('notifies connected pages when a file changes', async t => {
    const { root, port } = await startServer(t);
    const message = await new Promise((resolve, reject) => {
        http.get({ host: '127.0.0.1', port, path: '/__reload' }, response => {
            response.on('data', chunk => {
                if (String(chunk).includes('data: reload')) resolve(String(chunk));
            });
            fs.writeFileSync(path.join(root, 'index.html'), '<body>changed</body>');
        }).on('error', reject);
    });
    assert.match(message, /data: reload/);
});
