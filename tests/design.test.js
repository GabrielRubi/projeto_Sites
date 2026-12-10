const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app');

const app = loadApp();
const segments = JSON.parse(app.run('JSON.stringify(Object.keys(SEG))'));

function render(setup, mapper = 's => s') {
    return app.run(`(() => { const p = mk('restaurante', 0, 'Loja'); ${setup}; return page(p, ${mapper}, 'pr') })()`);
}

test('generated sites use no emoji in any segment or layout', () => {
    for (const segment of segments) for (const template of [0, 1]) {
        const html = app.run(`(() => { const p = mk('${segment}', ${template}, 'Loja'); p.phone = p.wa = '51999999999'; p.email = 'a@b.com'; p.addr = 'Rua A'; return page(p, s => s, 'pr') })()`);
        assert.doesNotMatch(html.replaceAll('©', ''), /\p{Extended_Pictographic}/u, `${segment} ${template}`);
    }
});

test('every icon referenced by segments and sections exists', () => {
    const missing = app.run('JSON.stringify([...Object.values(SEG).flatMap(s => [s.i, ...s.icons]), ...Object.values(SECTION_ICONS)].filter(name => !ICONS[name]))');
    assert.equal(missing, '[]');
});

test('new projects carry no invented numbers or address', () => {
    for (const segment of segments) {
        const project = app.run(`JSON.stringify(mk('${segment}', 0, 'Loja'))`);
        assert.doesNotMatch(project, /2\.000|4,9|Anos de experiência|Rua Exemplo|Mariana|Carlos R/, segment);
    }
});

test('embeds only the fonts of the chosen pair', () => {
    const html = render("p.font = 'classic'");
    assert.match(html, /font-family:"sp-playfair-display"/);
    assert.match(html, /font-family:"sp-lato"/);
    assert.doesNotMatch(html, /sp-manrope/);
    assert.doesNotMatch(render("p.font = 'serif'"), /@font-face/);
});

test('passes font files through the asset mapper so zip export can extract them', () => {
    const html = render("p.font = 'editorial'", "s => s.startsWith('data:font') ? 'fonts/x.woff2' : s");
    assert.match(html, /url\(fonts\/x\.woff2\)/);
    assert.doesNotMatch(html, /data:font/);
});

test('keeps legacy font choices and falls back on unknown size and icons', () => {
    const result = JSON.parse(app.run(`(() => { const p = mk('restaurante', 0, 'Loja'); p.font = 'impact'; p.size = 'huge'; p.icon = 'nope'; p.sections[2].icons = ['coffee', '<x>', 'toString']; norm(p); return JSON.stringify([p.font, p.size, p.icon, p.sections[2].icons]) })()`));
    assert.deepEqual(result, ['impact', 'medium', 'utensils', ['coffee', '', '']]);
});

test('text size option changes the generated scale', () => {
    assert.match(render("p.size = 'small'"), /--fs:0\.92/);
    assert.match(render("p.size = 'large'"), /--fs:1\.1/);
});

test('uses a price layout that matches the segment', () => {
    const markup = segment => app.run(`page(mk('${segment}', 0, 'Loja'), s => s, 'pr')`);
    assert.match(markup('restaurante'), /class="menu-list"/);
    assert.match(markup('academia'), /class="plans"/);
    assert.match(markup('imobiliaria'), /class="listings"/);
    assert.match(markup('oficina'), /class="g prices"/);
});

test('button text stays readable on dark accent colors', () => {
    assert.equal(app.run("inkFor('#1a1a1a')"), '#fff');
    assert.equal(app.run("inkFor('#f0b03a')"), '#111');
});

test('moves a section to the position of another', () => {
    const order = (from, to) => app.run(`(() => { const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]; moveSection(list, '${from}', '${to}'); return list.map(s => s.id).join('') })()`);
    assert.equal(order('a', 'c'), 'bca');
    assert.equal(order('c', 'a'), 'cab');
    assert.equal(order('a', 'zz'), 'abc');
});

test('academia power renders its own layout with plans, facts and carousel', () => {
    const html = app.run(`(() => { const p = mk('academia', 0, 'Loja'); p.addr = 'Rua A'; p.maps = 'maps.example.com'; p.banner = 'data:image/png;base64,AAAA'; const s = p.sections.find(s => s.type == 'produtos'); s.incl = 'Musculação\\nCardio'; return page(p, s => s, 'pr') })()`);
    assert.match(html, /class="labels"/);
    assert.match(html, /class="plans"/);
    assert.match(html, /Todos os planos incluem/);
    assert.match(html, /class="in facts"/);
    assert.match(html, /id="car"/);
    assert.match(html, /id="mn"/);
    assert.doesNotMatch(app.run("page(mk('academia', 1, 'Loja'), s => s, 'pr')"), /class="labels"/);
});

test('keeps the plan inclusions field when a project is loaded', () => {
    const incl = app.run(`(() => { const p = mk('academia', 0, 'Loja'); p.sections.find(s => s.type == 'produtos').incl = 'A\\nB'; return norm(JSON.parse(JSON.stringify(p))).sections.find(s => s.type == 'produtos').incl })()`);
    assert.equal(incl, 'A\nB');
});
