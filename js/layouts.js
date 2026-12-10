/* Modelos com visual próprio. Cada um tem css(p, img) e body(p, img); site.js usa o do modelo escolhido (SEG[seg].lay) */
const LAYOUTS = {};

/* Dados que todo modelo usa: links de contato, menu, logotipo */
function siteInfo(p, img) {
    const S = SEG[p.seg], sec = p.sections, wa = (p.wa || '').replace(/\D/g, ''), tel = (p.phone || '').replace(/\D/g, ''),
        w = wa && 'https://wa.me/55' + wa.replace(/^55/, ''), brand = p.icon || S.i, hero = sec.find(s => s.type == 'hero'),
        ct = (sec.find(s => s.type == 'contato') || {}).id, maps = safeUrl(p.maps), ig = safeUrl(p.ig), fb = safeUrl(p.fb);
    const cta = hero ? safeUrl(hero.link) || w || (ct ? '#' + ct : '') : w;
    return {
        S, sec, w, tel, wa, brand, hero, maps, ig, fb, cta, ctaText: (hero && hero.cta) || 'Fale conosco',
        logo: p.logo ? `<img src="${e(img(p.logo))}" alt="">` : `<span class="lg-ic">${icon(brand)}</span>`,
        hours: hourRows((sec.find(s => s.type == 'horarios') || {}).items),
        imgs: [...new Set([p.banner, ...sec.filter(s => s.type == 'galeria').flatMap(s => s.imgs || [])].filter(Boolean))]
    };
}
const ext = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';

/* ============ Academia: Power ============
   Escuro, títulos em etiquetas inclinadas, carrossel de fotos, faixa de horários e endereço, planos em cartões */
LAYOUTS.power = {
    css(p, img) {
        const font = fontStyles(p.font, img), size = px => `calc(${px}px*var(--fs))`,
            radius = p.btn == 'square' ? '3px' : p.btn == 'round' ? '999px' : '8px', outline = p.btn == 'outline',
            spacing = { compact: '72px', normal: '108px', wide: '144px' }[p.gap];
        return `${font.faces}:root{--c1:${p.c1};--c2:${p.c2};--on1:${inkFor(p.c1)};--on2:${inkFor(p.c2)};--fs:${FONT_SCALES[p.size] || 1};--pd:${spacing};--br:${radius};
--dk:color-mix(in srgb,var(--c1) 78%,#000);--mu1:color-mix(in srgb,var(--on1) 68%,var(--c1));--ln1:color-mix(in srgb,var(--on1) 13%,transparent);
--pp:color-mix(in srgb,var(--c1) 5%,#f3f3f1);--ink:#1b1c1e;--mu:#5d6066;--ln:#1b1c1e1f;--hd:${font.heading};--bd:${font.body}}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;scroll-padding-top:80px}
body{font:400 ${size(17)}/1.6 var(--bd);color:var(--ink);background:var(--c1)}img{display:block;max-width:100%}a{color:inherit;text-decoration:none}ul{list-style:none}
h1,h2,h3{font-family:var(--hd);text-transform:uppercase;overflow-wrap:anywhere}
.in{width:min(1160px,100% - 48px);margin-inline:auto}.i{width:1.15em;height:1.15em;flex:none}:focus-visible{outline:3px solid var(--c2);outline-offset:3px}
.bt{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:50px;padding:0 24px;font:700 ${size(15)}/1 var(--bd);text-transform:uppercase;letter-spacing:.04em;border:2px solid var(--c2);border-radius:var(--br);background:${outline ? 'transparent' : 'var(--c2)'};color:${outline ? 'var(--c2)' : 'var(--on2)'};transition:transform .15s,filter .15s}
.bt:hover{transform:translateY(-2px);filter:brightness(1.08)}.bt:active{transform:none}
.bt.gh{background:transparent;border-color:color-mix(in srgb,var(--on1) 35%,transparent);color:var(--on1)}.bt.gh:hover{border-color:var(--c2);color:var(--c2);filter:none}
.bt.dk{background:var(--ink);border-color:var(--ink);color:#fff}
.top{position:sticky;top:0;z-index:30;background:var(--dk);color:var(--on1);border-bottom:1px solid var(--ln1)}
.top-in{display:flex;align-items:center;gap:28px;height:72px}
.lg{display:flex;align-items:center;gap:12px;font:700 ${size(22)}/1.05 var(--hd);text-transform:uppercase;color:var(--c2);max-width:280px}
.lg img{width:44px;height:44px;border-radius:4px;object-fit:cover;flex:none}.lg-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:4px;background:var(--c2);color:var(--on2);flex:none}.lg-ic .i{width:26px;height:26px}
.m{display:flex;gap:26px;margin-left:auto}.m a{font-size:${size(15)};color:var(--mu1);padding:6px 0;border-bottom:2px solid transparent;transition:color .15s,border-color .15s}.m a:hover{color:var(--on1);border-color:var(--c2)}
.top-cta{min-height:44px;padding:0 18px;font-size:${size(14)}}#mn{display:none;margin-left:auto;background:none;border:0;color:inherit;width:44px;height:44px;place-items:center;cursor:pointer}#mn .i{width:26px;height:26px}
.hero{color:var(--on1);padding:64px 0;background:linear-gradient(115deg,transparent 0 62%,color-mix(in srgb,var(--on1) 4%,transparent) 62% 74%,transparent 74%),var(--c1)}
.hero-in{display:grid;grid-template-columns:1.25fr .75fr;gap:56px;align-items:center}
.unit{display:flex;align-items:center;gap:8px;color:var(--mu1);font-size:${size(15)};margin-bottom:26px}.unit .i{color:var(--c2)}
.labels{display:flex;flex-direction:column;align-items:flex-start;gap:6px;font-size:clamp(${size(44)},6vw,${size(84)});line-height:.95;margin-bottom:28px}
.lab{display:inline-block;max-width:100%;padding:.08em .22em .04em;color:var(--on2);background:var(--c2);box-shadow:6px 6px 0 #0000004d;transform:rotate(-2.2deg)}
.lab.l1{background:#fff;color:var(--ink);transform:rotate(-2.2deg) translateX(.32em)}
.lead{font-size:${size(19)};color:color-mix(in srgb,var(--on1) 86%,var(--c1));max-width:34em;margin-bottom:32px}
.acts{display:flex;flex-wrap:wrap;gap:12px}
.st{display:flex;flex-wrap:wrap;gap:40px;margin-top:40px}.st b{display:block;font:700 ${size(34)}/1 var(--hd);color:var(--c2)}.st span{font-size:${size(14)};color:var(--mu1)}
.car{position:relative;border-radius:6px;overflow:hidden;background:var(--dk);box-shadow:0 30px 60px -30px #000c;aspect-ratio:4/5}
.car figure{position:absolute;inset:0;opacity:0;transition:opacity .45s}.car figure.on{opacity:1}.car img{width:100%;height:100%;object-fit:cover;object-position:center 62%}
.car-art{display:grid;place-items:center;height:100%;color:var(--c2);background:radial-gradient(circle at 1px 1px,color-mix(in srgb,var(--c2) 22%,transparent) 1px,transparent 1.5px) 0 0/18px 18px,var(--dk)}.car-art .i{width:42%;height:42%;stroke-width:1.2}
.cb{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-between;padding:6px;background:#1b1c1ee6;border-radius:4px;color:#b4b6bb;font:700 ${size(18)}/1 var(--hd)}
.cb button{width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:3px;background:var(--c2);color:var(--on2);cursor:pointer}.cb button .i{transform:rotate(-90deg)}.cb b{color:#fff}
.facts-w{padding:0 0 8px;background:linear-gradient(var(--c1) 50%,var(--pp) 50%)}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));background:#fff;color:var(--ink);border-radius:6px;box-shadow:0 24px 50px -24px #0008;border-top:6px solid var(--c2)}
.fact{padding:28px 30px;border-left:1px solid var(--ln)}.fact:first-child{border-left:0}
.fact h2{display:flex;align-items:center;gap:10px;font-size:${size(24)};line-height:1;margin-bottom:14px}.fact p{color:var(--mu);margin-bottom:10px;overflow-wrap:anywhere}
.hrs div{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dashed var(--ln)}.hrs div:last-child{border:0}.hrs span{color:var(--mu)}.hrs b{white-space:nowrap}
.lk{font-weight:700;border-bottom:2px solid var(--c2);transition:background-color .15s}.lk:hover{background:var(--c2);color:var(--on2)}
.w{padding:var(--pd) 0}.w.lt{background:var(--pp);color:var(--ink)}.w.dk{background:var(--c1);color:var(--on1)}.w.dd{background:var(--dk);color:var(--on1)}
.hd{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-bottom:40px}.hd p{color:var(--mu);max-width:30em}
.tt{font-size:clamp(${size(38)},5.4vw,${size(68)});line-height:.95}.sb{color:var(--mu1);margin:14px 0 34px;max-width:30em}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.plans>div{display:flex;flex-direction:column;background:#fff;border:1px solid var(--ln);border-radius:6px;padding:30px;transition:border-color .15s,box-shadow .15s}
.plans>div:hover{border-color:var(--ink);box-shadow:6px 6px 0 var(--c2)}
.plans h3{font-size:${size(34)};line-height:1}.plans p{color:var(--mu);margin-top:10px}
.plans strong{display:block;font:700 ${size(44)}/1 var(--hd);text-transform:uppercase;margin:auto 0 20px;padding-top:20px;border-top:1px solid var(--ln)}.plans>div>p+strong,.plans h3+strong{margin-top:26px}
.inc{margin-top:22px;display:grid;grid-template-columns:auto 1fr;gap:12px 36px;align-items:center;background:var(--ink);color:#fff;border-radius:6px;padding:24px 30px}
.inc h3{font-size:${size(22)};line-height:1.1;color:var(--c2)}.inc ul{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 28px}.inc li{display:flex;gap:10px;align-items:flex-start}.inc .i{color:var(--c2);margin-top:4px}
.split{display:grid;grid-template-columns:.85fr 1.15fr;gap:64px;align-items:center}.split>figure{border-radius:6px;overflow:hidden;aspect-ratio:4/5;background:var(--dk)}.split>figure img{width:100%;height:100%;object-fit:cover;object-position:center 65%}
.split>figure.car-art{display:grid}
.ico{display:grid;grid-template-columns:1fr 1fr;column-gap:32px}.ico li{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid var(--ln1)}.ico .i{width:22px;height:22px;color:var(--c2);margin-top:2px}
.ico b{display:block;font-size:${size(17)}}.ico span{display:block;color:var(--mu1);font-size:${size(15)}}
.gl{display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-auto-rows:clamp(300px,34vw,440px);gap:14px}.gl>*{border-radius:6px;overflow:hidden}.gl img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.gl>div:hover img{transform:scale(1.03)}
.ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px dashed var(--ln);color:var(--mu)}.ph .i{width:32px;height:32px}
.band{background:var(--c2);color:var(--on2);padding:80px 0}.band .in{display:flex;justify-content:space-between;align-items:center;gap:32px}
.band h2{font-size:clamp(${size(36)},5vw,${size(62)});line-height:.95;max-width:12em}.band p{font-size:${size(19)};margin-top:12px;max-width:36em}
.rv-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}.rv-g>div{border:1px solid var(--ln1);border-radius:6px;padding:28px;background:color-mix(in srgb,var(--on1) 3%,transparent)}
.rv-g .i{color:var(--c2);width:30px;height:30px;margin-bottom:14px}.rv-g p{font-size:${size(18)};margin-bottom:18px}.rv-g h3{font-size:${size(18)};color:var(--mu1)}
.cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.cg a{display:block;background:#fff;border:1px solid var(--ln);border-radius:6px;padding:24px;transition:border-color .15s,box-shadow .15s}
.cg a:hover{border-color:var(--ink);box-shadow:6px 6px 0 var(--c2)}.cg .i{width:26px;height:26px;margin-bottom:12px}.cg h3{font-size:${size(20)}}.cg p{color:var(--mu);overflow-wrap:anywhere}
footer{background:var(--dk);color:var(--mu1);padding:64px 0 28px;font-size:${size(15)}}.fg{display:grid;grid-template-columns:1.3fr 1fr 1fr .8fr;gap:32px}
footer h3{font-size:${size(18)};color:var(--on1);margin-bottom:12px}footer a{display:flex;align-items:center;gap:8px;margin-bottom:6px}footer a:hover{color:var(--c2)}footer .lg{margin-bottom:12px}
.cp{margin-top:48px;padding-top:22px;border-top:1px solid var(--ln1);font-size:${size(13)}}
.dock{display:none}.wf{position:fixed;right:18px;bottom:18px;width:56px;height:56px;border-radius:50%;background:#25d366;color:#083d1e;display:grid;place-items:center;box-shadow:0 6px 18px #0004;z-index:30}.wf .i{width:28px;height:28px}
@media(prefers-reduced-motion:no-preference){.lab{animation:slap .55s cubic-bezier(.2,.9,.3,1.25) both}.lab.l1{animation-delay:.12s}@keyframes slap{from{opacity:0;transform:rotate(-8deg) scale(1.2)}}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.bt,.car figure,.gl img{transition:none}}
@media(max-width:980px){.m{position:absolute;top:72px;left:0;right:0;flex-direction:column;gap:0;padding:8px 24px 18px;background:var(--dk);border-bottom:1px solid var(--ln1);display:none}.m.o{display:flex}.m a{padding:14px 0;border-bottom:1px solid var(--ln1)}
#mn{display:grid}.top-cta{display:none}.hero-in{grid-template-columns:1fr 1fr;gap:36px}.fact:nth-child(3){grid-column:1/-1;border-left:0;border-top:1px solid var(--ln)}
.inc{grid-template-columns:1fr}.plans>div{padding:22px}.plans .bt{padding:0 12px;font-size:${size(13)}}.split{gap:40px}.ico{grid-template-columns:1fr}.fg{grid-template-columns:1fr 1fr}}
@media(max-width:680px){body{padding-bottom:76px}.in{width:calc(100% - 36px)}.top-in{height:64px}.m{top:64px}.hero{padding:36px 0 56px}.hero-in{grid-template-columns:1fr}
.labels{font-size:clamp(${size(36)},11.5vw,${size(60)})}.lead{font-size:${size(17)}}.acts{display:grid}.facts{grid-template-columns:1fr}.fact,.fact:nth-child(3){border-left:0;border-top:1px solid var(--ln)}.fact:first-child{border-top:0}.fact{padding:22px}
.hd{flex-direction:column;align-items:flex-start;gap:12px;margin-bottom:28px}.w{padding:calc(var(--pd)*.7) 0}.inc{padding:22px}.inc ul{grid-template-columns:1fr}.split{grid-template-columns:1fr}.split>figure{aspect-ratio:4/3}
.gl{grid-template-columns:1fr 1fr;grid-auto-rows:240px}.gl>*:first-child{grid-column:1/-1}.band .in{flex-direction:column;align-items:flex-start}.fg{grid-template-columns:1fr}
.dock{position:fixed;z-index:40;left:0;right:0;bottom:0;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--dk);border-top:1px solid var(--ln1)}.dock .bt{min-height:48px;padding:0 10px;font-size:${size(13)};white-space:nowrap}.wf{display:none}}`
    },

    body(p, img) {
        const D = siteInfo(p, img), { S, sec } = D,
            labels = { sobre: 'Sobre', servicos: 'Estrutura', produtos: S.pt, galeria: 'Fotos', horarios: 'Horários', depoimentos: 'Depoimentos', contato: 'Contato' },
            seen = {}, nav = sec.filter(s => labels[s.type] && !seen[s.type] && (seen[s.type] = 1)).map(s => `<a href="#${s.id}">${e(labels[s.type])}</a>`).join(''),
            ctaBtn = (cls = '') => D.cta ? `<a class="bt ${cls}" href="${e(D.cta)}"${ext(D.cta)}>${D.cta == D.w ? icon('message-circle') : ''}${e(D.ctaText)}</a>` : '',
            mapsBtn = (cls = 'gh') => D.maps ? `<a class="bt ${cls}" href="${e(D.maps)}"${ext(D.maps)}>${icon('map-pin')}Ver rota</a>` : '',
            art = `<div class="car-art">${icon(D.brand)}</div>`,
            head = (s, light) => `<div class="hd"><h2 class="tt">${e(s.title)}</h2>${s.text ? `<p${light ? '' : ' class="sb"'}>${e(s.text)}</p>` : ''}</div>`;
        const R = {
            hero: s => {
                const parts = String(s.title || '').split(/(?<=[.!?])\s+/).filter(Boolean), L = lines(s.items), pics = D.imgs.slice(0, 6);
                const car = pics.length ? `<div class="car" id="car" aria-label="Fotos">${pics.map((src, i) => `<figure${i ? '' : ' class="on"'}><img src="${e(img(src))}" alt=""></figure>`).join('')}${pics.length > 1 ? `<div class="cb"><button data-d="-1" aria-label="Foto anterior">${icon('chevron-up')}</button><span><b id="cn">1</b> / ${pics.length}</span><button data-d="1" aria-label="Próxima foto">${icon('chevron-down')}</button></div>` : ''}</div>` : `<div class="car">${art}</div>`;
                return `<header class="hero" id="${s.id}"><div class="in hero-in"><div>${p.addr ? `<p class="unit">${icon('map-pin')}${e(p.addr)}</p>` : ''}<h1 class="labels">${parts.map((t, i) => `<span class="lab l${i % 2}">${e(t)}</span>`).join('')}</h1>${s.text ? `<p class="lead">${e(s.text)}</p>` : ''}<div class="acts">${ctaBtn()}${mapsBtn()}</div>${L.length ? `<div class="st">${L.map(a => `<div><b>${e(a[0])}</b><span>${e(a[1] || '')}</span></div>`).join('')}</div>` : ''}</div>${car}</div></header>`
            },
            horarios: s => {
                const facts = [`<div class="fact"><h2>${icon('clock')}${e(s.title)}</h2><div class="hrs">${hourRows(s.items).map(([d, t]) => `<div><span>${e(d)}</span><b>${e(t)}</b></div>`).join('')}</div></div>`];
                if (p.addr) facts.push(`<div class="fact"><h2>${icon('map-pin')}Endereço</h2><p>${e(p.addr)}</p>${D.maps ? `<a class="lk" href="${e(D.maps)}"${ext(D.maps)}>Ver rota no mapa</a>` : ''}</div>`);
                if (D.ig) facts.push(`<div class="fact"><h2>${icon('instagram')}Instagram</h2><p>Novidades e avisos.</p><a class="lk" href="${e(D.ig)}"${ext(D.ig)}>${e('@' + (D.ig.replace(/\/+$/, '').split('/').pop() || 'instagram'))}</a></div>`);
                else if (D.w || D.tel) facts.push(`<div class="fact"><h2>${icon(D.w ? 'message-circle' : 'phone')}Atendimento</h2><p>${e(D.w ? p.wa : p.phone)}</p><a class="lk" href="${e(D.w || 'tel:' + D.tel)}"${ext(D.w)}>${D.w ? 'Chamar no WhatsApp' : 'Ligar agora'}</a></div>`);
                return `<section class="facts-w" id="${s.id}"><div class="in facts">${facts.join('')}</div></section>`
            },
            produtos: s => {
                const inc = lines(s.incl).map(a => a.join(' '));
                return `<section class="w lt" id="${s.id}"><div class="in">${head(s, 1)}<div class="plans">${lines(s.items).map(a => `<div><h3>${e(a[0])}</h3>${a[2] ? `<p>${e(a[2])}</p>` : ''}<strong>${e(a[1] || '')}</strong>${D.cta ? `<a class="bt dk" href="${e(D.cta)}"${ext(D.cta)}>Quero o ${e(a[0].toLowerCase())}</a>` : ''}</div>`).join('')}</div>${inc.length ? `<div class="inc"><h3>Todos os planos incluem</h3><ul>${inc.map(t => `<li>${icon('badge-check')}${e(t)}</li>`).join('')}</ul></div>` : ''}</div></section>`
            },
            servicos: s => {
                const pic = D.imgs[D.imgs.length - 1];
                return `<section class="w dk" id="${s.id}"><div class="in split">${pic ? `<figure><img src="${e(img(pic))}" alt="" loading="lazy"></figure>` : `<figure class="car-art">${icon(D.brand)}</figure>`}<div><h2 class="tt">${e(s.title)}</h2>${s.text ? `<p class="sb">${e(s.text)}</p>` : '<div style="height:28px"></div>'}<ul class="ico">${lines(s.items).map((a, i) => `<li>${icon(serviceIcon(S, s, i))}<div><b>${e(a[0])}</b>${a[1] ? `<span>${e(a[1])}</span>` : ''}</div></li>`).join('')}</ul></div></div></section>`
            },
            galeria: s => {
                const im = s.imgs || [];
                return `<section class="w lt" id="${s.id}"><div class="in">${head(s, 1)}<div class="gl">${im.length ? im.map(src => `<div><img src="${e(img(src))}" alt="" loading="lazy"></div>`).join('') : `<div class="ph">${icon('image')}Foto do local</div>`.repeat(3)}</div></div></section>`
            },
            sobre: s => `<section class="band" id="${s.id}"><div class="in"><div><h2>${e(s.title)}</h2>${s.text ? `<p>${e(s.text)}</p>` : ''}</div>${ctaBtn('dk')}</div></section>`,
            depoimentos: s => `<section class="w dd" id="${s.id}"><div class="in"><h2 class="tt" style="margin-bottom:40px">${e(s.title)}</h2><div class="rv-g">${lines(s.items).map(a => `<div>${icon('quote')}<p>${e(a[1] || '')}</p><h3>${e(a[0])}</h3></div>`).join('')}</div></div></section>`,
            contato: s => {
                const cards = [[D.tel, 'phone', 'Telefone', p.phone, 'tel:' + D.tel], [D.wa, 'message-circle', 'WhatsApp', p.wa, D.w], [p.email, 'mail', 'E-mail', p.email, 'mailto:' + p.email], [p.addr, 'map-pin', 'Endereço', p.addr, D.maps || '#'], [D.ig, 'instagram', 'Instagram', 'Siga a gente', D.ig]].filter(x => x[0]);
                return `<section class="w lt" id="${s.id}"><div class="in">${head(s, 1)}<div class="cg">${cards.map(x => `<a href="${e(x[4])}"${ext(x[4])}>${icon(x[1])}<h3>${x[2]}</h3><p>${e(x[3])}</p></a>`).join('')}</div></div></section>`
            }
        };
        const socials = [[D.ig, 'instagram', 'Instagram'], [D.fb, 'facebook', 'Facebook']].filter(x => x[0]).map(([href, ic, label]) => `<a href="${e(href)}"${ext(href)}>${icon(ic)}${label}</a>`).join('');
        return `<nav class="top"><div class="in top-in"><a class="lg" href="#">${D.logo}<span>${e(p.name)}</span></a><button id="mn" aria-label="Menu">${icon('menu')}</button><div class="m">${nav}</div>${ctaBtn('top-cta')}</div></nav>` +
            sec.map(s => R[s.type](s)).join('') +
            `<footer><div class="in"><div class="fg"><div><div class="lg">${D.logo}<span>${e(p.name)}</span></div>${D.hero && D.hero.text ? `<p>${e(D.hero.text)}</p>` : ''}</div>${p.addr ? `<div><h3>Endereço</h3><p>${e(p.addr)}</p></div>` : '<div></div>'}${D.hours.length ? `<div><h3>Horários</h3>${D.hours.map(([d, t]) => `<p>${e(d)}${t ? ': ' + e(t) : ''}</p>`).join('')}</div>` : '<div></div>'}<div>${socials || D.tel || p.email ? '<h3>Contato</h3>' : ''}${D.tel ? `<a href="tel:${D.tel}">${icon('phone')}${e(p.phone)}</a>` : ''}${p.email ? `<a href="mailto:${e(p.email)}">${icon('mail')}${e(p.email)}</a>` : ''}${socials}</div></div><p class="cp">© ${new Date().getFullYear()} ${e(p.name)}. Todos os direitos reservados.</p></div></footer>` +
            (D.maps || D.cta ? `<div class="dock">${mapsBtn()}${ctaBtn()}</div>` : '') + (D.w ? `<a class="wf" href="${D.w}" aria-label="WhatsApp">${icon('message-circle')}</a>` : '')
    }
};
