const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

function editingApp({ full }) {
    const app = loadApp({
        globals: {
            localStorage: {
                getItem: () => null,
                setItem: () => { if (full) throw new Error('QuotaExceededError') }
            }
        }
    });
    app.run("cur = mk('restaurante', 0, 'Loja'); P.push(cur)");
    return app;
}

test('reports success and shows saved status', () => {
    const app = editingApp({ full: false });
    assert.equal(app.run('commit()'), true);
    assert.match(app.elements['#st'].textContent, /Salvo$/);
});

test('never shows saved status when storage is full', () => {
    const app = editingApp({ full: true });
    assert.equal(app.run('commit()'), false);
    assert.match(app.elements['#st'].textContent, /Não salvo$/);
    assert.equal(app.elements['#st'].className, 'stt wr');
});
