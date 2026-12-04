/* Gerador do site: CSS e HTML dos sites criados */
/* ============ Gerador do site (HTML + CSS + JS) ============ */
function css(p, img) {
    const S = SEG[p.seg], dk = S.k && p.tpl == 0, ol = p.btn == 'outline', F = { serif: 'Georgia,"Times New Roman",serif', sans: 'system-ui,"Segoe UI",Roboto,sans-serif', impact: 'Impact,"Arial Narrow",system-ui,sans-serif' }[p.font],
        pd = { compact: '56px', normal: '84px', wide: '120px' }[p.gap], br = p.btn == 'square' ? '3px' : '999px',
        HB = p.banner ? `url(${img(p.banner)}) center/cover` : 'linear-gradient(135deg,var(--c1),var(--c2))';
    return `:root{--c1:${p.c1};--c2:${p.c2};--bg:${dk ? '#0e0f14' : '#fff'};--sf:${dk ? '#171922' : '#f5f6fa'};--tx:${dk ? '#eceef5' : '#1b1d27'};--mu:${dk ? '#a3a8bb' : '#636a7c'};--ln:${dk ? '#ffffff1a' : '#0000001a'};--pd:${pd}}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}body{font-family:${F};color:var(--tx);background:var(--bg);line-height:1.65}
h1,h2,h3{line-height:1.15${p.font == 'impact' ? ';text-transform:uppercase;letter-spacing:.5px' : ''}}a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
.w{padding:var(--pd) 6%}.in{max-width:1180px;margin:auto}.alt{background:var(--sf)}.alt .cd{background:var(--bg)}
nav{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:14px 6%;background:${dk ? '#0e0f14e8' : '#ffffffe8'};backdrop-filter:blur(10px);border-bottom:1px solid var(--ln)}
.lg{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px;color:${dk ? 'var(--c2)' : 'var(--c1)'}}.lg img{height:40px}
.m{display:flex}.m a{margin-left:26px;font:600 14px system-ui;opacity:.75;transition:.2s}.m a:hover{opacity:1;color:var(--c2)}#mn{display:none;background:none;border:0;font-size:28px;color:inherit}
.bt{display:inline-block;padding:14px 30px;border-radius:${br};font:700 15px system-ui;background:${ol ? 'transparent' : 'var(--c2)'};color:${ol ? 'var(--c2)' : '#111'};border:2px solid var(--c2);transition:.25s}.bt:hover{transform:translateY(-3px);box-shadow:0 12px 26px #0004}
.hero{position:relative;min-height:620px;display:flex;align-items:center;background:${HB};color:#fff;padding:90px 6%}.hero:before{content:"";position:absolute;inset:0;background:linear-gradient(100deg,#000c,#0003)}.hero .in{position:relative;width:100%}
.hero h1{font-size:clamp(34px,6vw,68px);max-width:780px;margin-bottom:18px}.hero p{font-size:19px;max-width:560px;opacity:.92;margin-bottom:28px}
.st{display:flex;gap:44px;margin-top:48px;flex-wrap:wrap}.st b{display:block;font-size:30px;color:var(--c2)}.st span{font-size:13px;opacity:.8}
.hs{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center;padding:80px 6%;background:var(--sf)}.hs h1{font-size:clamp(32px,5vw,56px);color:var(--c1);margin-bottom:16px}.hs p{color:var(--mu);font-size:18px;margin-bottom:26px}.hs .st b{color:var(--c1)}.hs .st span{color:var(--mu)}
.ar{aspect-ratio:4/3.4;border-radius:28px;background:${HB};display:grid;place-items:center;font-size:110px;box-shadow:0 30px 60px -20px #0005;position:relative}.ar.a{background:linear-gradient(135deg,var(--c1),var(--c2));aspect-ratio:1;font-size:90px}
.hs .ar:after{content:attr(data-b);position:absolute;left:-18px;bottom:28px;background:#fff;color:#111;font:700 14px system-ui;padding:14px 18px;border-radius:14px;box-shadow:0 12px 30px #0003}
h2{font-size:clamp(26px,4vw,40px);color:${dk ? 'var(--c2)' : 'var(--c1)'};margin-bottom:14px}.sb{color:var(--mu);max-width:640px;font-size:17px;margin-bottom:36px}h2+.g,h2+.gl,h2+.hr,h2+.ls{margin-top:26px}
.sob{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}.cn{text-align:center}.cn .sb{margin:0 auto;font-size:22px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:22px}
.cd{display:block;background:var(--sf);border:1px solid var(--ln);border-radius:18px;padding:28px;transition:.3s}.cd:hover{transform:translateY(-6px);border-color:var(--c2);box-shadow:0 18px 40px -18px #0007}
.cd .e{width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,var(--c1),var(--c2));display:grid;place-items:center;font-size:22px;margin-bottom:14px}.cd h3{font-size:19px;margin-bottom:6px}.cd p{color:var(--mu);font-size:15px}
.pc{display:flex;justify-content:space-between;align-items:center;gap:12px}.pc h3{margin:0}.pc strong{background:var(--c2);color:#111;padding:6px 14px;border-radius:999px;font:700 14px system-ui;white-space:nowrap}
.tq{font-size:16px;color:var(--tx)!important;margin-bottom:14px}.tq:before{content:"★★★★★";display:block;color:var(--c2);letter-spacing:3px;margin-bottom:8px}
.ls{border-top:1px solid var(--ln)}.ls>div{display:grid;grid-template-columns:70px 1fr 1.4fr;gap:20px;padding:26px 0;border-bottom:1px solid var(--ln);align-items:center;transition:.25s}.ls>div:hover{padding-left:14px}.ls b{font-size:28px;color:var(--c2)}.ls p{color:var(--mu)}
.gl{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:190px;gap:12px}.gl>*{border-radius:16px;overflow:hidden;background:linear-gradient(135deg,var(--c1),var(--c2));display:grid;place-items:center;font-size:44px}.gl>:nth-child(1),.gl>:nth-child(6){grid-column:span 2}.gl>:nth-child(2n):not(:has(img)){filter:hue-rotate(25deg)}
.gl img{width:100%;height:100%;object-fit:cover;transition:.5s}.gl>*:hover img{transform:scale(1.08)}
.hr{max-width:560px;background:var(--sf);border:1px solid var(--ln);border-radius:18px;padding:8px 28px}.alt .hr{background:var(--bg)}.hr>div{display:flex;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--ln)}.hr>div:last-child{border:0}
footer{background:${dk ? '#000' : 'var(--c1)'};color:#fff;padding:56px 6% 24px}.fg{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:36px;max-width:1180px;margin:auto}footer h4{margin-bottom:10px;color:var(--c2)}footer p,footer a{display:block;opacity:.8;font-size:14px;margin:5px 0}footer a:hover{opacity:1}
.cp{text-align:center;opacity:.55;font-size:12px;margin-top:36px;border-top:1px solid #fff2;padding-top:18px}
.wf{position:fixed;right:18px;bottom:18px;width:56px;height:56px;border-radius:50%;background:#25d366;display:grid;place-items:center;font-size:26px;box-shadow:0 8px 24px #0005;z-index:30;transition:.2s}.wf:hover{transform:scale(1.1)}
.rv{opacity:0;transform:translateY(22px);transition:opacity .7s,transform .7s}.rv.on{opacity:1;transform:none}
@media(max-width:860px){.m{display:none;position:absolute;top:100%;left:0;right:0;background:var(--bg);flex-direction:column;padding:12px 6%;border-bottom:1px solid var(--ln)}.m.o{display:flex}.m a{margin:10px 0}#mn{display:block}.hs,.sob,.fg{grid-template-columns:1fr}.gl{grid-template-columns:repeat(2,1fr)}.ls>div{grid-template-columns:44px 1fr}.ls p{grid-column:2}.hero{min-height:500px}.hs .ar:after{left:12px}.st{gap:26px}}`}
function body(p, img) {
    const S = SEG[p.seg], T = p.tpl, sec = p.sections, wa = (p.wa || '').replace(/\D/g, ''), tel = (p.phone || '').replace(/\D/g, ''), w = wa && 'https://wa.me/55' + wa.replace(/^55/, ''), ct = (sec.find(s => s.type == 'contato') || {}).id,
        H = s => `<h2>${e(s.title)}</h2>${s.text ? `<p class="sb">${e(s.text)}</p>` : ''}`, wrap = (s, h) => `<section class="w" id="${s.id}"><div class="in rv">${H(s)}${h || ''}</div></section>`,
        cards = (s, f) => `<div class="g">${lines(s.items).map(f).join('')}</div>`;
    const R = {
        hero: s => {
            const b = `<a class="bt" href="${e(safeUrl(s.link) || w || '#' + ct)}">${e(s.cta)}</a>`, L = lines(s.items), st = L.length ? `<div class="st">${L.map(a => `<div><b>${e(a[0])}</b><span>${e(a[1])}</span></div>`).join('')}</div>` : '';
            return T == 0 ? `<header class="hero" id="${s.id}"><div class="in"><h1>${e(s.title)}</h1><p>${e(s.text)}</p>${b}${st}</div></header>`
                : `<header class="hs" id="${s.id}"><div><h1>${e(s.title)}</h1><p>${e(s.text)}</p>${b}${st}</div><div class="ar" data-b="${e(L[0] ? L[0].join(' ') : S.n)}">${p.banner ? '' : S.i}</div></header>`
        },
        sobre: s => T == 0 ? `<section class="w" id="${s.id}"><div class="in sob rv"><div>${H(s)}</div><div class="ar a">${S.i}</div></div></section>` : `<section class="w cn" id="${s.id}"><div class="in rv">${H(s)}</div></section>`,
        servicos: s => wrap(s, T == 0 ? cards(s, a => `<div class="cd"><div class="e">${S.i}</div><h3>${e(a[0])}</h3><p>${e(a[1])}</p></div>`) : `<div class="ls">${lines(s.items).map((a, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><h3>${e(a[0])}</h3><p>${e(a[1])}</p></div>`).join('')}</div>`),
        produtos: s => wrap(s, cards(s, a => `<div class="cd pc"><h3>${e(a[0])}</h3><strong>${e(a[1])}</strong></div>`)),
        depoimentos: s => wrap(s, cards(s, a => `<div class="cd"><p class="tq">${e(a[1])}</p><h3 style="font-size:16px">${e(a[0])}</h3></div>`)),
        galeria: s => { const im = s.imgs || []; return wrap(s, `<div class="gl">${Array.from({ length: Math.max(6, im.length) }, (_, i) => im[i] ? `<div><img src="${e(img(im[i]))}" alt="" loading="lazy"></div>` : `<div>${S.i}</div>`).join('')}</div>`) },
        horarios: s => wrap(s, `<div class="hr">${String(s.items || '').split('\n').filter(x => x.trim()).map(l => { const i = l.indexOf(':'); return i < 0 ? `<div><span>${e(l)}</span></div>` : `<div><span>${e(l.slice(0, i))}</span><b>${e(l.slice(i + 1).trim())}</b></div>` }).join('')}</div>`),
        contato: s => wrap(s, `<div class="g">${[[tel, '📞', 'Telefone', p.phone, 'tel:' + tel], [wa, '💬', 'WhatsApp', p.wa, w], [p.email, '✉️', 'E-mail', p.email, 'mailto:' + p.email], [p.addr, '📍', 'Endereço', p.addr, safeUrl(p.maps) || '#']].filter(x => x[0]).map(x => `<a class="cd" href="${e(x[4])}"><div class="e">${x[1]}</div><h3>${x[2]}</h3><p>${e(x[3])}</p></a>`).join('')}</div>`)
    };
    const NV = { sobre: 'Sobre', servicos: 'Serviços', produtos: 'Produtos', galeria: 'Galeria', depoimentos: 'Depoimentos', contato: 'Contato' }, seen = {}, nl = sec.filter(s => NV[s.type] && !seen[s.type] && (seen[s.type] = 1));
    const h0 = sec.find(s => s.type == 'hero') || { text: '' }, logo = `${p.logo ? `<img src="${e(img(p.logo))}" alt="">` : S.i} ${e(p.name)}`;
    return `<nav><a class="lg" href="#">${logo}</a><button id="mn" aria-label="Menu">☰</button><div class="m">${nl.map(s => `<a href="#${s.id}">${NV[s.type]}</a>`).join('')}</div></nav>` +
        sec.map((s, i) => R[s.type](s).replace('class="w', 'class="w' + (i % 2 ? ' alt' : ''))).join('') +
        `<footer><div class="fg"><div><div class="lg" style="color:#fff">${logo}</div><p>${e(h0.text)}</p></div><div><h4>Navegação</h4>${nl.map(s => `<a href="#${s.id}">${NV[s.type]}</a>`).join('')}</div><div><h4>Contato</h4>${p.phone ? `<p>${e(p.phone)}</p>` : ''}${p.email ? `<p>${e(p.email)}</p>` : ''}${p.addr ? `<p>${e(p.addr)}</p>` : ''}${[[p.ig, 'Instagram'], [p.fb, 'Facebook']].map(([link, label]) => safeUrl(link) ? `<a href="${e(safeUrl(link))}">${label}</a>` : '').join('')}</div></div><div class="cp">© ${new Date().getFullYear()} ${e(p.name)}. Todos os direitos reservados.</div></footer>${w ? `<a class="wf" href="${w}" aria-label="WhatsApp">💬</a>` : ''}`
}
function page(p, img, mode, y) {
    const th = mode == 'th';
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.name)}</title>${mode == 'pv' || mode == 'pr' ? '<base target="_blank">' : ''}${mode == 'ext' ? '<link rel="stylesheet" href="style.css">' : `<style>${css(p, img)}${th ? '.rv{opacity:1;transform:none}' : ''}</style>`}</head><body>${body(p, img)}${mode == 'demo' ? '<div style="position:fixed;top:70px;right:12px;background:#111d;color:#fff;font:600 12px system-ui;padding:8px 12px;border-radius:99px;z-index:99">Prévia demonstrativa — não é o site final</div>' : ''}${mode == 'ext' ? '<script src="script.js"></script>' : th ? '' : `<script>${JS}</script>`}${mode == 'pv' ? `<script>addEventListener('load',function(){scrollTo({top:${+y || 0},behavior:'instant'})});addEventListener('scroll',function(){parent.postMessage({sp:scrollY},'*')})</script>` : ''}</body></html>`
}
const thumb = p => `<iframe sandbox="" srcdoc="${e(page(p, s => s, 'th'))}" tabindex="-1"></iframe>`;
