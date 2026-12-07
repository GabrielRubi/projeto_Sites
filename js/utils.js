/* Utilidades gerais, ícones, avisos, janelas e gerador de ZIP */
/* ============ Utilidades ============ */
const $ = s => document.querySelector(s), e = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), u = () => Math.random().toString(36).slice(2, 9);
const lines = s => String(s || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(x => x.trim()));
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site';
const IC = { plus: 'plus', undo: 'undo-2', redo: 'redo-2', pc: 'monitor', tab: 'tablet', ph: 'smartphone', play: 'play', dl: 'download', tr: 'trash-2', cp: 'copy', up: 'chevron-up', dn: 'chevron-down', ed: 'pencil', rn: 'text-cursor-input', up2: 'upload', home: 'house', img: 'image', grip: 'grip-vertical', content: 'file-text', look: 'palette', contact: 'contact' };
const I = n => icon(IC[n] || n);
$('#r1').innerHTML = I('home'); $('#r2').innerHTML = I('plus'); $('#r3').innerHTML = I('up2');
const toast = (m, t) => { const d = document.createElement('div'); d.className = 't ' + (t || ''); d.textContent = m; $('#ts').append(d); setTimeout(() => d.remove(), 2600) };
const md = (h, c) => { $('#md').innerHTML = h ? `<div class="ov" onclick="if(event.target==this)md()"><div class="mb ${c || ''}">${h}</div></div>` : '' };
let cf, af;
const confirmBox = (m, f) => { cf = f; md(`<h3>Confirmar</h3><p>${e(m)}</p><div class="row end"><button class="b" onclick="md()">Cancelar</button><button class="b pr" onclick="md();cf()">Confirmar</button></div>`) };
const ask = (t, v, ok, f, ph) => { af = f; md(`<h3>${t}</h3><label class="fl">Nome da empresa</label><input id="ai" value="${e(v)}" placeholder="${e(ph || '')}" onkeydown="if(event.key=='Enter')af(this.value.trim())"><div class="row end"><button class="b" onclick="md()">Cancelar</button><button class="b pr" onclick="af($('#ai').value.trim())">${ok}</button></div>`); setTimeout(() => $('#ai').focus(), 50) };
const b64 = s => Uint8Array.from(atob(s.split(',')[1]), c => c.charCodeAt(0));
const dl = (n, d, t) => { const a = document.createElement('a'); a.href = URL.createObjectURL(d instanceof Blob ? d : new Blob([d], { type: t })); a.download = n; a.click() };
function shrink(src, max, cb) { const i = new Image(); i.onload = () => { const s = Math.min(1, max / i.width), c = document.createElement('canvas'); c.width = i.width * s; c.height = i.height * s; const context = c.getContext('2d'); context.drawImage(i, 0, 0, c.width, c.height); cb(hasTransparency(context, c) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .85)) }; i.src = src }
function hasTransparency(context, canvas) { const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data; for (let alpha = 3; alpha < pixels.length; alpha += 4) if (pixels[alpha] < 255) return true; return false }
/* ZIP (sem compressão, sem dependências) */
function crc(b) { const t = crc.t || (crc.t = [...Array(256)].map((_, n) => { let c = n; for (let k = 0; k < 8; k++)c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })); let c = -1; for (let n = 0; n < b.length; n++)c = t[(c ^ b[n]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0 }
function zip(fs) {
    const pt = [], ce = [], en = new TextEncoder(); let off = 0;
    for (const f of fs) {
        const nm = en.encode(f.name), c = crc(f.data), s = f.data.length, h = new DataView(new ArrayBuffer(30));
        h.setUint32(0, 0x04034b50, 1); h.setUint16(4, 20, 1); h.setUint16(6, 0x800, 1); h.setUint16(12, 0x21, 1); h.setUint32(14, c, 1); h.setUint32(18, s, 1); h.setUint32(22, s, 1); h.setUint16(26, nm.length, 1);
        pt.push(new Uint8Array(h.buffer), nm, f.data);
        const d = new DataView(new ArrayBuffer(46)); d.setUint32(0, 0x02014b50, 1); d.setUint16(4, 20, 1); d.setUint16(6, 20, 1); d.setUint16(8, 0x800, 1); d.setUint16(14, 0x21, 1); d.setUint32(16, c, 1); d.setUint32(20, s, 1); d.setUint32(24, s, 1); d.setUint16(28, nm.length, 1); d.setUint32(42, off, 1);
        ce.push(new Uint8Array(d.buffer), nm); off += 30 + nm.length + s
    }
    const cs = ce.reduce((a, b) => a + b.length, 0), z = new DataView(new ArrayBuffer(22)); z.setUint32(0, 0x06054b50, 1); z.setUint16(8, fs.length, 1); z.setUint16(10, fs.length, 1); z.setUint32(12, cs, 1); z.setUint32(16, off, 1);
    return new Blob([...pt, ...ce, z.buffer], { type: 'application/zip' })
}
