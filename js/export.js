/* Apresentação ao cliente, exportação (ZIP/HTML/JSON), importação e atalhos */
/* ============ Apresentação, exportação, importação ============ */
function pres(id) { const p = id ? P.find(x => x.id == id) : cur; if (cur) commit(); const d = document.createElement('div'); d.id = 'pres'; d.innerHTML = `<iframe sandbox="${PREVIEW_SANDBOX}"></iframe><button class="b" onclick="unpres()">${I('undo')} ${id ? 'Voltar aos projetos' : 'Voltar ao editor'} (Esc)</button>`; document.body.append(d); d.firstChild.srcdoc = page(p, s => s, 'pr') }
const unpres = () => { const d = $('#pres'); if (d) d.remove() };
function exportModal() { commit(); md(`<h3>Exportar</h3><p>O site exportado funciona sem o SitePreview.</p><div class="ex"><button class="b pr" onclick="ex('zip')">${I('dl')} Site completo (.zip com HTML, CSS, JS e imagens)</button><button class="b" onclick="ex('html')">HTML único</button><button class="b" onclick="ex('demo')">Versão demonstrativa (HTML com faixa)</button><button class="b" onclick="ex('json')">Backup do projeto (.json)</button></div>`) }
function ex(k) {
    md(); const p = cur, n = slug(p.name);
    if (k == 'json') dl(n + '.sitepreview.json', JSON.stringify(p), 'application/json');
    else if (k == 'html' || k == 'demo') dl(n + (k == 'demo' ? '-demo' : '') + '.html', page(p, s => s, k == 'demo' ? 'demo' : ''), 'text/html');
    else {
        const f = [], m = {}; let c = 0; const img = s => { if (!s || s.slice(0, 5) != 'data:') return s || ''; if (!m[s]) { const [, kind, type] = s.match(/^data:(\w+)\/(\w+)/); m[s] = (kind == 'font' ? 'fonts/font' : 'images/img') + (++c) + '.' + type.replace('jpeg', 'jpg'); f.push({ name: m[s], data: b64(s) }) } return m[s] }, en = s => new TextEncoder().encode(s), html = page(p, img, 'ext'), cs = css(p, img);
        f.unshift({ name: 'index.html', data: en(html) }, { name: 'style.css', data: en(cs) }, { name: 'script.js', data: en(JS) }); dl(n + '.zip', zip(f), 'application/zip')
    }
    toast('Exportação concluída', 'ok')
}
$('#imp').onchange = ev => { const r = new FileReader(); r.onload = () => { try { const p = JSON.parse(r.result); if (!isSegment(p.seg)) throw 0; norm(p); p.id = 'p' + Date.now() + u(); P.unshift(p); const saved = save(); home(); if (saved) toast('Projeto importado', 'ok') } catch (x) { toast('Arquivo inválido', 'err') } }; r.readAsText(ev.target.files[0]); ev.target.value = '' };
addEventListener('keydown', ev => {
    const m = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase();
    if (ev.key == 'Escape') { $('#pres') ? unpres() : md(); return }
    if (!cur || !$('#fr')) return;
    if (m && k == 'z') { ev.preventDefault(); ev.shiftKey ? redo() : undo() }
    else if (m && k == 'y') { ev.preventDefault(); redo() }
    else if (m && k == 's') { ev.preventDefault(); if (commit()) toast('Projeto salvo', 'ok') }
    else if (m && ev.key == 'Enter') { ev.preventDefault(); pres() }
});
addEventListener('beforeunload', ev => { if (!commit()) ev.preventDefault() });
