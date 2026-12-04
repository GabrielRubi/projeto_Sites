const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..', '..');

function loadApp({ storage = {}, globals = {} } = {}) {
    const elements = {};
    const element = () => ({ innerHTML: '', textContent: '', className: '', append() {}, remove() {} });
    const toasts = [];
    const context = vm.createContext({
        document: {
            querySelector: selector => elements[selector] || (elements[selector] = element()),
            createElement: () => element()
        },
        localStorage: {
            getItem: key => storage[key] ?? null,
            setItem: (key, value) => { storage[key] = String(value) }
        },
        setTimeout: () => 0,
        clearTimeout() {},
        addEventListener() {},
        ...globals
    });
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const scripts = [...html.matchAll(/<script src="([^"]+)"/g)]
        .map(match => match[1])
        .filter(src => !/(ui|export|main)\.js$/.test(src));
    for (const src of scripts) vm.runInContext(fs.readFileSync(path.join(root, src), 'utf8'), context, { filename: src });
    elements['#ts'] = { append: node => toasts.push(node.textContent) };
    const run = code => vm.runInContext(code, context);
    return { run, context, elements, toasts, storage };
}

module.exports = { loadApp };
