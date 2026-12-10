/* Gerador do site: CSS e HTML dos sites criados */
/* ============ Gerador do site (HTML + CSS + JS) ============ */
const SECTION_ICONS = { hero: 'panel-top', sobre: 'info', servicos: 'layout-grid', galeria: 'images', produtos: 'tag', depoimentos: 'quote', horarios: 'clock', contato: 'phone' };
const NAV_LABELS = { sobre: 'Sobre', servicos: 'Serviços', produtos: 'Produtos', galeria: 'Galeria', depoimentos: 'Depoimentos', contato: 'Contato' };

function inkFor(color) {
    const [red, green, blue] = [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16));
    return red * 299 + green * 587 + blue * 114 > 140000 ? '#111' : '#fff';
}

/* Modelo com visual próprio (js/layouts.js), ou nada para o visual padrão */
const layoutFor = p => LAYOUTS[(SEG[p.seg].lay || [])[p.tpl]];
const hourRows = items => String(items || '').split('\n').filter(x => x.trim()).map(l => { const i = l.indexOf(':'); return i < 0 ? [l.trim(), ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()] });

function css(p, img) {
    const layout = layoutFor(p);
    if (layout) return layout.css(p, img);
    const dark = SEG[p.seg].k && p.tpl == 0, outline = p.btn == 'outline', font = fontStyles(p.font, img),
        spacing = { compact: '56px', normal: '84px', wide: '120px' }[p.gap],
        radius = p.btn == 'square' ? '2px' : p.btn == 'round' ? '999px' : '8px',
        cover = p.banner ? `url(${img(p.banner)}) center/cover` : 'var(--c1)',
        size = pixels => `calc(${pixels}px*var(--fs))`,
        accent = dark ? 'var(--c2)' : 'var(--c1)';
    return `${font.faces}:root{--c1:${p.c1};--c2:${p.c2};--on1:${inkFor(p.c1)};--on2:${inkFor(p.c2)};--bg:${dark ? '#111214' : '#fff'};--sf:${dark ? '#1a1c20' : '#f6f5f2'};--tx:${dark ? '#eceef0' : '#1d1d1f'};--mu:${dark ? '#a8abb2' : '#5f6368'};--ln:${dark ? '#ffffff1f' : '#0000001a'};--pd:${spacing};--fs:${FONT_SCALES[p.size] || 1}}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}body{font-family:${font.body};font-size:${size(16)};color:var(--tx);background:var(--bg);line-height:1.65}
h1,h2,h3{font-family:${font.heading};line-height:1.15;overflow-wrap:anywhere${font.uppercase ? ';text-transform:uppercase;letter-spacing:.5px' : ''}}a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
.i{width:1.2em;height:1.2em;flex:none}
.w{padding:var(--pd) 6%}.in{max-width:1120px;margin:auto}.alt{background:var(--sf)}.alt .cd{background:var(--bg)}
nav{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 6%;background:var(--bg);border-bottom:1px solid var(--ln)}
.lg{display:flex;align-items:center;gap:10px;font-family:${font.heading};font-weight:700;font-size:${size(20)};color:${accent}}.lg img{height:40px}.lg .i{width:26px;height:26px}
.m{display:flex}.m a{margin-left:26px;font-size:${size(15)};color:var(--mu)}.m a:hover{color:var(--tx)}#mn{display:none;background:none;border:0;color:inherit;font-size:24px;cursor:pointer}
.bt{display:inline-flex;align-items:center;gap:8px;padding:14px 26px;border-radius:${radius};font-weight:700;background:${outline ? 'transparent' : 'var(--c2)'};color:${outline ? 'inherit' : 'var(--on2)'};border:2px solid var(--c2)}.bt:hover{filter:brightness(1.08)}
.hero{position:relative;min-height:560px;display:flex;align-items:center;background:${cover};color:${p.banner ? '#fff' : 'var(--on1)'};padding:90px 6%}${p.banner ? '.hero:before{content:"";position:absolute;inset:0;background:#0009}' : ''}.hero .in{position:relative;width:100%}
.hero h1{font-size:clamp(${size(36)},6vw,${size(72)});max-width:820px;margin-bottom:20px}.hero p{font-size:${size(20)};max-width:560px;margin-bottom:30px}
.st{display:flex;gap:44px;margin-top:48px;flex-wrap:wrap}.st b{display:block;font-size:${size(28)};font-family:${font.heading}}.st span{font-size:${size(14)};opacity:.8}
.hs{display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:center;padding:72px 6%;background:var(--sf)}.hs h1{font-size:clamp(${size(34)},5vw,${size(60)});color:${accent};margin-bottom:18px}.hs p{color:var(--mu);font-size:${size(19)};margin-bottom:28px}
.ar{aspect-ratio:4/3.2;border:1px solid var(--ln);border-radius:6px;background:${cover};color:var(--on1);display:grid;place-items:center}.ar .i{width:34%;height:34%;stroke-width:1}
h2{font-size:clamp(${size(28)},4vw,${size(40)});color:${accent};margin-bottom:12px}.sb{color:var(--mu);max-width:620px;font-size:${size(18)}}h2+div,.sb+div{margin-top:28px}
.sob{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}.nar{max-width:680px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.cd{display:block;background:var(--sf);border:1px solid var(--ln);border-radius:6px;padding:26px}a.cd:hover{border-color:var(--c2)}
.cd>.i{width:30px;height:30px;color:${accent};margin-bottom:14px}.cd h3{font-size:${size(19)};margin-bottom:6px}.cd p{color:var(--mu);font-size:${size(15)};overflow-wrap:anywhere}
.pc{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.pc h3{margin:0}.pc strong{white-space:nowrap;color:${accent}}
.menu-list{max-width:760px}.menu-list>div{display:flex;align-items:baseline;gap:10px;padding:12px 0}.menu-list h3{font-size:${size(20)}}.menu-list span{flex:1;min-width:24px;border-bottom:2px dotted var(--mu);opacity:.4}.menu-list strong{white-space:nowrap}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}.plans>div{border:2px solid var(--ln);border-top:6px solid var(--c2);padding:28px;text-align:center;border-radius:4px}.plans strong{display:block;font-family:${font.heading};font-size:${size(34)};margin-top:10px}
.listings{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px}.listings>div{border:1px solid var(--ln);border-radius:6px;overflow:hidden;background:var(--bg)}.listings figure{aspect-ratio:16/10;display:grid;place-items:center;background:var(--sf);color:var(--mu)}.listings figure .i{width:44px;height:44px}.listings h3,.listings strong{display:block;padding:0 20px}.listings h3{padding-top:16px;font-size:${size(19)}}.listings strong{padding-bottom:18px;color:${accent}}
.cd p.tq{color:var(--tx);font-size:${size(17)};margin-bottom:16px}
.ls{border-top:1px solid var(--ln)}.ls>div{display:grid;grid-template-columns:48px 1fr 1.4fr;gap:20px;padding:24px 0;border-bottom:1px solid var(--ln);align-items:center}.ls .i{width:28px;height:28px;color:${accent}}.ls p{color:var(--mu)}
.gl{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:220px;gap:12px}.gl>*{border-radius:6px;overflow:hidden}.gl img{width:100%;height:100%;object-fit:cover}
.ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:1px dashed var(--mu);color:var(--mu);font-size:${size(14)}}.ph .i{width:32px;height:32px}
.hr{max-width:560px;border-top:1px solid var(--ln)}.hr>div{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--ln)}
footer{background:${dark ? '#000' : 'var(--c1)'};color:${dark ? '#fff' : 'var(--on1)'};padding:56px 6% 24px}.fg{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:36px;max-width:1120px;margin:auto}footer .lg{color:inherit}footer h4{margin-bottom:10px}footer p,footer a{display:flex;align-items:center;gap:8px;opacity:.85;font-size:${size(14)};margin:6px 0;overflow-wrap:anywhere}footer a:hover{opacity:1}
.cp{text-align:center;opacity:.65;font-size:${size(12)};margin-top:36px;border-top:1px solid #8885;padding-top:18px}
.wf{position:fixed;right:18px;bottom:18px;width:56px;height:56px;border-radius:50%;background:#25d366;color:#083d1e;display:grid;place-items:center;box-shadow:0 6px 18px #0004;z-index:30}.wf .i{width:28px;height:28px}
.rv{opacity:0;transform:translateY(12px);transition:opacity .5s,transform .5s}.rv.on{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.rv{opacity:1;transform:none;transition:none}}
@media(max-width:860px){.m{display:none;position:absolute;top:100%;left:0;right:0;background:var(--bg);flex-direction:column;padding:12px 6%;border-bottom:1px solid var(--ln)}.m.o{display:flex}.m a{margin:10px 0}#mn{display:block}.hs,.sob,.fg{grid-template-columns:1fr}.gl{grid-template-columns:repeat(2,1fr);grid-auto-rows:160px}.ls>div{grid-template-columns:36px 1fr}.ls p{grid-column:2}.hero{min-height:480px}.st{gap:26px}}`}

function priceList(layout, items, brand) {
    const rows = lines(items);
    if (layout == 'menu') return `<div class="menu-list">${rows.map(a => `<div><h3>${e(a[0])}</h3><span></span><strong>${e(a[1])}</strong></div>`).join('')}</div>`;
    if (layout == 'plans') return `<div class="plans">${rows.map(a => `<div><h3>${e(a[0])}</h3><strong>${e(a[1])}</strong></div>`).join('')}</div>`;
    if (layout == 'listings') return `<div class="listings">${rows.map(a => `<div><figure>${icon(brand)}</figure><h3>${e(a[0])}</h3><strong>${e(a[1])}</strong></div>`).join('')}</div>`;
    return `<div class="g prices">${rows.map(a => `<div class="cd pc"><h3>${e(a[0])}</h3><strong>${e(a[1])}</strong></div>`).join('')}</div>`;
}

const serviceIcon = (segment, section, index) => (section.icons || [])[index] || segment.icons[index % segment.icons.length];

function body(p, img) {
    const layout = layoutFor(p);
    if (layout) return layout.body(p, img);
    const S = SEG[p.seg], T = p.tpl, sec = p.sections, wa = (p.wa || '').replace(/\D/g, ''), tel = (p.phone || '').replace(/\D/g, ''), w = wa && 'https://wa.me/55' + wa.replace(/^55/, ''), ct = (sec.find(s => s.type == 'contato') || {}).id,
        H = s => `<h2>${e(s.title)}</h2>${s.text ? `<p class="sb">${e(s.text)}</p>` : ''}`, wrap = (s, h) => `<section class="w" id="${s.id}"><div class="in rv">${H(s)}${h || ''}</div></section>`,
        brand = p.icon || S.i, art = p.banner ? '<div class="ar"></div>' : `<div class="ar">${icon(brand)}</div>`;
    const R = {
        hero: s => {
            const href = safeUrl(s.link) || w || '#' + ct, b = `<a class="bt" href="${e(href)}">${href == w ? icon('message-circle') : ''}${e(s.cta)}</a>`, L = lines(s.items), st = L.length ? `<div class="st">${L.map(a => `<div><b>${e(a[0])}</b><span>${e(a[1])}</span></div>`).join('')}</div>` : '';
            const text = `<h1>${e(s.title)}</h1><p>${e(s.text)}</p>${b}${st}`;
            return T == 0 ? `<header class="hero" id="${s.id}"><div class="in">${text}</div></header>` : `<header class="hs" id="${s.id}"><div>${text}</div>${art}</header>`
        },
        sobre: s => T == 0 ? `<section class="w" id="${s.id}"><div class="in sob rv"><div>${H(s)}</div>${art}</div></section>` : `<section class="w" id="${s.id}"><div class="in rv"><div class="nar">${H(s)}</div></div></section>`,
        servicos: s => wrap(s, T == 0 ? `<div class="g">${lines(s.items).map((a, i) => `<div class="cd">${icon(serviceIcon(S, s, i))}<h3>${e(a[0])}</h3><p>${e(a[1])}</p></div>`).join('')}</div>`
            : `<div class="ls">${lines(s.items).map((a, i) => `<div>${icon(serviceIcon(S, s, i))}<h3>${e(a[0])}</h3><p>${e(a[1])}</p></div>`).join('')}</div>`),
        produtos: s => wrap(s, priceList(S.layout, s.items, brand)),
        depoimentos: s => wrap(s, `<div class="g">${lines(s.items).map(a => `<div class="cd">${icon('quote')}<p class="tq">${e(a[1])}</p><h3>${e(a[0])}</h3></div>`).join('')}</div>`),
        galeria: s => { const im = s.imgs || []; return wrap(s, `<div class="gl">${im.length ? im.map(src => `<div><img src="${e(img(src))}" alt="" loading="lazy"></div>`).join('') : `<div class="ph">${icon('image')}Foto do local</div>`.repeat(3)}</div>`) },
        horarios: s => wrap(s, `<div class="hr">${hourRows(s.items).map(([day, time]) => `<div><span>${e(day)}</span>${time ? `<b>${e(time)}</b>` : ''}</div>`).join('')}</div>`),
        contato: s => wrap(s, `<div class="g">${[[tel, 'phone', 'Telefone', p.phone, 'tel:' + tel], [wa, 'message-circle', 'WhatsApp', p.wa, w], [p.email, 'mail', 'E-mail', p.email, 'mailto:' + p.email], [p.addr, 'map-pin', 'Endereço', p.addr, safeUrl(p.maps) || '#']].filter(x => x[0]).map(x => `<a class="cd" href="${e(x[4])}">${icon(x[1])}<h3>${x[2]}</h3><p>${e(x[3])}</p></a>`).join('')}</div>`)
    };
    const seen = {}, nl = sec.filter(s => NAV_LABELS[s.type] && !seen[s.type] && (seen[s.type] = 1)),
        links = nl.map(s => `<a href="#${s.id}">${NAV_LABELS[s.type]}</a>`).join(''),
        h0 = sec.find(s => s.type == 'hero') || { text: '' }, logo = `${p.logo ? `<img src="${e(img(p.logo))}" alt="">` : icon(brand)} ${e(p.name)}`,
        contacts = [[p.phone, 'phone'], [p.email, 'mail'], [p.addr, 'map-pin']].filter(x => x[0]).map(([value, name]) => `<p>${icon(name)}${e(value)}</p>`).join(''),
        socials = [[p.ig, 'instagram', 'Instagram'], [p.fb, 'facebook', 'Facebook']].map(([link, name, label]) => safeUrl(link) ? `<a href="${e(safeUrl(link))}">${icon(name)}${label}</a>` : '').join('');
    return `<nav><a class="lg" href="#">${logo}</a><button id="mn" aria-label="Menu">${icon('menu')}</button><div class="m">${links}</div></nav>` +
        sec.map((s, i) => R[s.type](s).replace('class="w', 'class="w' + (i % 2 ? ' alt' : ''))).join('') +
        `<footer><div class="fg"><div><div class="lg">${logo}</div><p>${e(h0.text)}</p></div><div><h4>Navegação</h4>${links}</div><div><h4>Contato</h4>${contacts}${socials}</div></div><div class="cp">© ${new Date().getFullYear()} ${e(p.name)}. Todos os direitos reservados.</div></footer>${w ? `<a class="wf" href="${w}" aria-label="WhatsApp">${icon('message-circle')}</a>` : ''}`
}
function page(p, img, mode, y) {
    const th = mode == 'th';
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.name)}</title>${mode == 'pv' || mode == 'pr' ? '<base target="_blank">' : ''}${mode == 'ext' ? '<link rel="stylesheet" href="style.css">' : `<style>${css(p, img)}${th ? '.rv{opacity:1;transform:none}' : ''}</style>`}</head><body>${body(p, img)}${mode == 'demo' ? '<div style="position:fixed;top:70px;right:12px;background:#111d;color:#fff;font:600 12px system-ui;padding:8px 12px;border-radius:99px;z-index:99">Prévia demonstrativa — não é o site final</div>' : ''}${mode == 'ext' ? '<script src="script.js"></script>' : th ? '' : `<script>${JS}</script>`}${mode == 'pv' ? `<script>addEventListener('load',function(){scrollTo({top:${+y || 0},behavior:'instant'})});addEventListener('scroll',function(){parent.postMessage({sp:scrollY},'*')})</script>` : ''}</body></html>`
}
const thumb = p => `<iframe sandbox="" srcdoc="${e(page(p, s => s, 'th'))}" tabindex="-1"></iframe>`;
