const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const PAYLOAD = '"><img src=x onerror=alert(1)>';
const PIXEL = 'data:image/png;base64,iVBORw0KGgo=';

function importProject(app, overrides) {
    app.context.input = JSON.stringify({ ...JSON.parse(app.run("JSON.stringify(mk('restaurante', 0, 'Loja'))")), ...overrides });
    return app.run('norm(JSON.parse(input))');
}

function render(app, project) {
    app.context.project = project;
    return app.run("page(project, s => s, 'pr')");
}

test('replaces unsafe project and section ids', () => {
    const app = loadApp();
    const project = importProject(app, { id: "x');alert(1)//", sections: [{ id: PAYLOAD, type: 'sobre', title: 'a' }] });
    assert.match(project.id, /^[a-z0-9]+$/);
    assert.match(project.sections[0].id, /^[a-z0-9]+$/);
});

test('keeps legitimate ids, colors and images', () => {
    const app = loadApp();
    const project = importProject(app, { id: 'p123abc', c1: '#AABBCC', logo: PIXEL, sections: [{ id: 'k3j9d0a', type: 'galeria', title: 'a', imgs: [PIXEL] }] });
    assert.equal(project.id, 'p123abc');
    assert.equal(project.c1, '#AABBCC');
    assert.equal(project.logo, PIXEL);
    assert.equal(project.sections[0].id, 'k3j9d0a');
    assert.deepEqual([...project.sections[0].imgs], [PIXEL]);
});

test('drops sections with unknown types or invalid shape', () => {
    const app = loadApp();
    const project = importProject(app, { sections: [null, 'x', { id: 'a', type: PAYLOAD }, { id: 'b', type: 'constructor' }, { id: 'c', type: 'sobre' }] });
    assert.deepEqual([...project.sections].map(section => section.id), ['c']);
});

test('resets colors and style options that are not allowed values', () => {
    const app = loadApp();
    const project = importProject(app, { c1: '</style><script>alert(1)</script>', c2: 'red', font: 'x', btn: 'x', gap: 'x', tpl: 7 });
    assert.equal(project.c1, '#9c2f1a');
    assert.equal(project.c2, '#f0b03a');
    assert.deepEqual([project.font, project.btn, project.gap, project.tpl], ['editorial', 'round', 'normal', 0]);
});

test('discards images that are not base64 raster data urls', () => {
    const app = loadApp();
    const project = importProject(app, { logo: 'https://evil.example/a.png', banner: 'data:image/png;base64,AA) } </style><script>', sections: [{ id: 'g', type: 'galeria', imgs: [PAYLOAD, PIXEL, 5] }] });
    assert.equal(project.logo, '');
    assert.equal(project.banner, '');
    assert.deepEqual([...project.sections[0].imgs], [PIXEL]);
});

test('converts non-string text fields to strings', () => {
    const app = loadApp();
    const project = importProject(app, { name: 42, wa: { a: 1 }, sections: [{ id: 'a', type: 'sobre', title: ['x'], text: null }] });
    assert.equal(project.name, '42');
    assert.equal(project.wa, '');
    assert.equal(project.sections[0].title, '');
    assert.equal(project.sections[0].text, '');
    assert.doesNotThrow(() => render(app, project));
});

test('rejects segment names inherited from Object', () => {
    const app = loadApp();
    assert.equal(app.run("isSegment('constructor')"), false);
    assert.equal(app.run("isSegment('restaurante')"), true);
});

test('never renders script urls in links', () => {
    const app = loadApp();
    for (const url of ['javascript:alert(1)', ' JavaScript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,x', 'vbscript:x']) {
        const project = importProject(app, { ig: url, fb: url, maps: url, addr: 'Rua A', sections: [{ id: 'h', type: 'hero', title: 't', cta: 'c', link: url }, { id: 'c', type: 'contato', title: 't' }] });
        const html = render(app, project);
        assert.doesNotMatch(html, /href="[\s]*(java|data:|vbscript)/i, url);
    }
});

test('keeps safe links and completes links typed without protocol', () => {
    const app = loadApp();
    const safe = value => app.run(`safeUrl(${JSON.stringify(value)})`);
    assert.equal(safe('https://a.com/x'), 'https://a.com/x');
    assert.equal(safe('mailto:a@b.com'), 'mailto:a@b.com');
    assert.equal(safe('tel:5199'), 'tel:5199');
    assert.equal(safe('#abc'), '#abc');
    assert.equal(safe('instagram.com/loja'), 'https://instagram.com/loja');
    assert.equal(safe('//a.com'), 'https://a.com');
    assert.equal(safe(''), '');
});
