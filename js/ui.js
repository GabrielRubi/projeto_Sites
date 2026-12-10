/* Telas: painel de projetos, galeria de modelos e editor */
/* ============ Telas ============ */
function back() { commit(); home() }
function home() {
    cur = null;
    $('#main').innerHTML = `<div class="hm"><div class="hh"><div><h1>Projetos</h1><p>${P.length} ${P.length == 1 ? 'projeto' : 'projetos'} · salvos automaticamente</p></div><div class="row"><button class="b" onclick="$('#imp').click()">${I('up2')} Importar</button><button class="b pr" onclick="gallery()">${I('plus')} Novo projeto</button></div></div>` +
        (P.length ? `<div class="cg">${P.map(p => `<div class="pcd"><div class="tb" onclick="edit('${p.id}')">${thumb(p)}</div><div class="pb"><b>${e(p.name)}</b><small>${SEG[p.seg].n} · Modelo ${SEG[p.seg].t[p.tpl]}</small><div class="row"><button class="b pr" onclick="edit('${p.id}')">${I('ed')} Editar</button><button class="b ic" title="Apresentar" onclick="pres('${p.id}')">${I('play')}</button><button class="b ic" title="Duplicar" onclick="dup('${p.id}')">${I('cp')}</button><button class="b ic" title="Renomear" onclick="ren('${p.id}')">${I('rn')}</button><button class="b ic dg" title="Excluir" onclick="del('${p.id}')">${I('tr')}</button></div></div></div>`).join('')}</div>` : `<div class="empty"><h2>Crie sua primeira prévia</h2><p>Escolha um modelo, personalize e apresente ao cliente em minutos.</p></div>`) + `</div>`
}
function gallery() {
    md(`<h2>Escolha um modelo</h2><div class="chips">${['', ...Object.keys(SEG)].map(k => `<button class="b${gf == k ? ' on' : ''}" onclick="gf='${k}';gallery()">${k ? SEG[k].n : 'Todos'}</button>`).join('')}</div><div class="cg models">${Object.keys(SEG).filter(k => !gf || gf == k).flatMap(k => [0, 1].map(t => { const S = SEG[k]; return `<div class="pcd"><div class="tb" onclick="pick('${k}',${t})">${thumb(mk(k, t, S.ex))}</div><div class="pb"><b>${S.t[t]}</b><small>${S.n}</small><p>${t == 0 ? (S.k ? 'Fundo escuro e banner de largura total' : 'Banner de largura total e serviços em blocos') : 'Abertura dividida e serviços em lista'}</p><button class="b pr" onclick="pick('${k}',${t})">Selecionar</button></div></div>` })).join('')}</div>`, 'wd')
}
function pick(k, t) { ask('Novo projeto', '', 'Criar projeto', n => { if (!n) return toast('Informe o nome da empresa', 'err'); const p = mk(k, t, n); P.unshift(p); md(); if (edit(p.id)) toast('Projeto criado', 'ok') }, SEG[k].ex) }
function dup(id) { const i = P.findIndex(x => x.id == id), c = JSON.parse(JSON.stringify(P[i])); c.id = 'p' + Date.now() + u(); c.name += ' (cópia)'; P.splice(i + 1, 0, c); const saved = save(); home(); if (saved) toast('Projeto duplicado', 'ok') }
function ren(id) { const p = P.find(x => x.id == id); ask('Renomear projeto', p.name, 'Salvar', n => { if (!n) return toast('Informe um nome', 'err'); p.name = n; md(); const saved = cur ? ($('.nm').textContent = n, saveAndReport()) : (home(), save()); if (saved) toast('Renomeado', 'ok') }) }
function del(id) { const p = P.find(x => x.id == id); confirmBox('Excluir "' + p.name + '"? Esta ação não pode ser desfeita.', () => { P = P.filter(x => x.id != id); const saved = save(); home(); if (saved) toast('Projeto excluído') }) }
function edit(id) {
    cur = P.find(x => x.id == id); U = []; R2 = []; PY = 0; last = JSON.stringify(cur); tab = 'c'; openS = null;
    $('#main').innerHTML = `<div class="ed"><div class="pn"><div class="tabs">${[['c', 'Conteúdo', 'content'], ['v', 'Visual', 'look'], ['i', 'Contato', 'contact']].map(t => `<button data-tab="${t[0]}">${I(t[2])}${t[1]}</button>`).join('')}</div><div id="pf"></div></div>
 <div class="sg"><div class="bar"><b class="nm" title="Renomear" onclick="ren(cur.id)">${e(cur.name)}</b><span id="st" class="stt ok">✓ Salvo</span><i class="sp"></i>
 <div class="grp">${[['100%', 'pc', 'Computador'], ['820px', 'tab', 'Tablet'], ['390px', 'ph', 'Celular']].map(d => `<button class="b ic dv" data-d="${d[0]}" title="${d[2]}">${I(d[1])}</button>`).join('')}</div><i class="sp"></i>
 <button class="b ic" title="Desfazer (Ctrl+Z)" onclick="undo()">${I('undo')}</button><button class="b ic" title="Refazer (Ctrl+Y)" onclick="redo()">${I('redo')}</button>
 <button class="b" onclick="exportModal()">${I('dl')} Exportar</button><button class="b pr" title="Ctrl+Enter" onclick="pres()">${I('play')} Apresentar ao cliente</button></div><div class="vw"><iframe id="fr" sandbox="${PREVIEW_SANDBOX}"></iframe></div></div></div>`;
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; panel() });
    document.querySelectorAll('.dv').forEach(b => b.onclick = () => { dev = b.dataset.d; setDev() });
    const pf = $('#pf');
    pf.oninput = ev => { const t = ev.target, d = t.dataset; if (d.icon) { const s = sc(d.icon); s.icons = Array.from({ length: lines(s.items).length }, (_, n) => (s.icons || [])[n] || ''); s.icons[+d.n] = t.value; return chg() } else if (d.k) { cur[d.k] = t.value; if (d.k == 'name') $('.nm').textContent = t.value } else if (d.s && d.f) sc(d.s)[d.f] = t.value; else return; touch() };
    pf.onchange = ev => {
        const t = ev.target, d = t.dataset; if (t.type != 'file' || !t.files.length) return;
        const rd = (f, m, cb) => { const r = new FileReader(); r.onload = () => shrink(r.result, m, cb); r.readAsDataURL(f) };
        if (d.img) rd(t.files[0], d.img == 'logo' ? 400 : 1800, x => { cur[d.img] = x; chg() });
        else if (d.g) { const s = sc(d.g); s.imgs = s.imgs || []; let n = t.files.length;[...t.files].forEach(f => rd(f, 1200, x => { s.imgs.push(x); if (!--n) chg() })) }
    };
    pf.onclick = ev => {
        const b = ev.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, id = b.dataset.s, S = cur.sections, i = S.findIndex(x => x.id == id);
        if (a == 'tog') { openS = openS == id ? null : id; return panel() }
        if (a == 'up' && i > 0) [S[i - 1], S[i]] = [S[i], S[i - 1]];
        else if (a == 'dn' && i < S.length - 1) [S[i + 1], S[i]] = [S[i], S[i + 1]];
        else if (a == 'dup') { const c = JSON.parse(JSON.stringify(S[i])); c.id = u(); S.splice(i + 1, 0, c); openS = c.id }
        else if (a == 'del') { confirmBox('Remover a seção "' + TY[S[i].type] + '"?', () => { S.splice(i, 1); chg(); toast('Seção removida') }); return }
        else if (a == 'add') { const c = mkSecs(SEG[cur.seg], cur.name).find(x => x.type == $('#ns').value); c.id = u(); S.push(c); openS = c.id }
        else if (a == 'cg') S[i].imgs = [];
        else if (a == 'tpl') cur.tpl = +b.dataset.tp;
        else if (a == 'rm') cur[b.dataset.rm] = '';
        else if (a == 'pal') [cur.c1, cur.c2] = SEG[cur.seg].palettes[+b.dataset.n];
        else return;
        chg()
    };
    let dragged = null;
    pf.ondragstart = ev => { const header = ev.target.closest('.sh'); if (!header) return; dragged = header.dataset.s; ev.dataTransfer.setData('text/plain', dragged) };
    pf.ondragover = ev => { if (dragged && ev.target.closest('.sc')) ev.preventDefault() };
    pf.ondragend = () => { dragged = null };
    pf.ondrop = ev => { const card = ev.target.closest('.sc'); if (!dragged || !card) return; ev.preventDefault(); moveSection(cur.sections, dragged, card.dataset.id); dragged = null; chg() };
    setDev(); panel(); pv()
    return saveAndReport()
}
function setDev() { const f = $('#fr'); f.style.width = dev; f.style.height = dev == '390px' ? 'min(100%,844px)' : dev == '820px' ? 'min(100%,1100px)' : '100%'; f.classList.toggle('phone', dev == '390px'); document.querySelectorAll('.dv').forEach(b => b.classList.toggle('on', b.dataset.d == dev)) }
const PREVIEW_SANDBOX = 'allow-scripts allow-popups allow-popups-to-escape-sandbox';
let PY = 0; addEventListener('message', ev => { if (ev.data && typeof ev.data.sp == 'number') PY = ev.data.sp });
function pv() { const f = $('#fr'); if (!f || !cur) return; f.srcdoc = page(cur, s => s, 'pv', PY) }
const fi = (l, a, v, t) => `<label class="fl">${l}</label>${t ? `<textarea ${a}>${e(v)}</textarea>` : `<input ${a} value="${e(v)}">`}`;
const se = (l, k, o) => `<label class="fl">${l}</label><select data-k="${k}">${o.map(x => `<option value="${x[0]}"${cur[k] == x[0] ? ' selected' : ''}>${x[1]}</option>`).join('')}</select>`;
const ICON_LABELS = { utensils: 'Talheres', 'chef-hat': 'Chef', 'cake-slice': 'Bolo', coffee: 'Café', scissors: 'Tesoura', sparkles: 'Brilho', dumbbell: 'Halter', users: 'Pessoas', 'heart-pulse': 'Coração', activity: 'Atividade', 'clipboard-check': 'Prancheta', wrench: 'Chave inglesa', car: 'Carro', gauge: 'Medidor', cog: 'Engrenagem', stethoscope: 'Estetoscópio', microscope: 'Microscópio', smile: 'Sorriso', 'shield-check': 'Garantia', shirt: 'Camiseta', watch: 'Relógio de pulso', 'shopping-bag': 'Sacola', 'shopping-basket': 'Cesta', apple: 'Fruta', beef: 'Carne', croissant: 'Pão', house: 'Casa', 'key-round': 'Chave', 'hand-coins': 'Pagamento', hammer: 'Martelo', truck: 'Entrega', 'badge-check': 'Selo', phone: 'Telefone', 'message-circle': 'Mensagem', mail: 'E-mail', 'map-pin': 'Local', clock: 'Relógio' };
const iconSelect = (attributes, selected, emptyLabel) => `<select ${attributes}>${emptyLabel ? `<option value="">${emptyLabel}</option>` : ''}${Object.entries(ICON_LABELS).map(([name, label]) => `<option value="${name}"${name == selected ? ' selected' : ''}>${label}</option>`).join('')}</select>`;
const serviceIconFields = s => `<label class="fl">Ícones dos serviços</label>${lines(s.items).map((item, n) => `<div class="icon-row">${icon(serviceIcon(SEG[cur.seg], s, n))}<span>${e(item[0])}</span>${iconSelect(`data-icon="${s.id}" data-n="${n}" aria-label="Ícone de ${e(item[0])}"`, (s.icons || [])[n], 'Automático')}</div>`).join('')}`;
const paletteButtons = () => `<div class="row">${SEG[cur.seg].palettes.map(([c1, c2], n) => `<button class="b swatch${cur.c1 == c1 && cur.c2 == c2 ? ' on' : ''}" data-a="pal" data-n="${n}" aria-label="Paleta ${n + 1}"><i style="background:${c1}"></i><i style="background:${c2}"></i></button>`).join('')}</div>`;
function panel() {
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab == tab)); let h = '';
    if (tab == 'c') h = fi('Nome da empresa', 'data-k="name"', cur.name) + `<div class="lb">Seções (clique para editar)</div>` + cur.sections.map(s => {
        const o = openS == s.id, x = `data-s="${s.id}"`;
        return `<div class="sc${o ? ' op' : ''}" data-id="${s.id}"><div class="sh" draggable="true" data-a="tog" ${x}><span class="sn">${I('grip')}${I(SECTION_ICONS[s.type])}${TY[s.type]}</span><span class="ac"><button class="b ic" title="Subir" data-a="up" ${x}>${I('up')}</button><button class="b ic" title="Descer" data-a="dn" ${x}>${I('dn')}</button><button class="b ic" title="Duplicar" data-a="dup" ${x}>${I('cp')}</button><button class="b ic" title="Remover" data-a="del" ${x}>${I('tr')}</button></span></div>` +
            (o ? `<div class="sbd">${FD[s.type].map(f => fi(f[1], `${x} data-f="${f[0]}"`, s[f[0]], f[2])).join('')}${s.type == 'servicos' ? serviceIconFields(s) : ''}${s.type == 'galeria' ? `<label class="fl">Imagens (${(s.imgs || []).length}) — sem imagens, mostra espaços reservados</label><div class="row"><label class="b">${I('img')} Adicionar<input type="file" accept="image/*" multiple hidden data-g="${s.id}"></label><button class="b" data-a="cg" ${x}>Limpar</button></div>` : ''}</div>` : '') + `</div>`
    }).join('') +
        `<div class="row add"><select id="ns">${Object.entries(TY).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><button class="b pr" data-a="add">${I('plus')} Adicionar</button></div>`;
    else if (tab == 'v') h = `<div class="lb">Modelo</div><div class="row">${[0, 1].map(t => `<button class="b${cur.tpl == t ? ' on' : ''}" data-a="tpl" data-tp="${t}">${SEG[cur.seg].t[t]}</button>`).join('')}</div><div class="lb">Cores</div>${paletteButtons()}<div class="row"><div>${fi('Principal', 'type="color" data-k="c1"', cur.c1)}</div><div>${fi('Secundária', 'type="color" data-k="c2"', cur.c2)}</div></div>
  <div class="lb">Estilo</div>${se('Tipografia', 'font', Object.entries(FONT_PAIRS).map(([key, pair]) => [key, pair.label]))}${se('Tamanho do texto', 'size', [['small', 'Pequeno'], ['medium', 'Médio'], ['large', 'Grande']])}<label class="fl">Ícone da marca (sem logotipo)</label>${iconSelect('data-k="icon"', cur.icon)}${se('Botões', 'btn', [['round', 'Arredondado'], ['square', 'Quadrado'], ['outline', 'Contorno']])}${se('Espaçamento das seções', 'gap', [['compact', 'Compacto'], ['normal', 'Normal'], ['wide', 'Amplo']])}
  <div class="lb">Imagens</div><div class="row"><label class="b">${I('img')} Logotipo<input type="file" accept="image/*" hidden data-img="logo"></label><label class="b">${I('img')} Banner<input type="file" accept="image/*" hidden data-img="banner"></label></div><div class="row" style="margin-top:8px"><button class="b" data-a="rm" data-rm="logo"${cur.logo ? '' : ' disabled'}>Remover logotipo</button><button class="b" data-a="rm" data-rm="banner"${cur.banner ? '' : ' disabled'}>Remover banner</button></div>`;
    else h = [['phone', 'Telefone'], ['wa', 'WhatsApp (com DDD)'], ['email', 'E-mail'], ['addr', 'Endereço'], ['maps', 'Link do Google Maps'], ['ig', 'Instagram (link)'], ['fb', 'Facebook (link)']].map(f => fi(f[1], `data-k="${f[0]}"`, cur[f[0]])).join('');
    $('#pf').innerHTML = h
}
