/* Estado do editor: projetos, histórico (desfazer/refazer) e salvamento automático */
/* ============ Estado, histórico e salvamento automático ============ */
let P = []; try { P = JSON.parse(localStorage.getItem('sp_projects') || '[]').filter(p => p && isSegment(p.seg)).map(norm) } catch (x) { }
let cur = null, tab = 'c', openS = null, dev = '100%', U = [], R2 = [], last = '', tm1, tm2, gf = '';
const save = () => { try { localStorage.setItem('sp_projects', JSON.stringify(P)); return true } catch (x) { toast('Armazenamento cheio: use imagens menores ou exporte projetos.', 'err'); return false } };
const saveAndReport = () => { const saved = save(); stat(saved ? 'Salvo' : 'Não salvo'); return saved };
const stat = t => { const s = $('#st'); if (s) { s.textContent = (t == 'Salvo' ? '✓ ' : '● ') + t; s.className = 'stt ' + (t == 'Salvo' ? 'ok' : 'wr') } };
const sc = id => cur.sections.find(x => x.id == id);
function moveSection(sections, fromId, toId) { const from = sections.findIndex(x => x.id == fromId), to = sections.findIndex(x => x.id == toId); if (from < 0 || to < 0) return; sections.splice(to, 0, ...sections.splice(from, 1)) }
function commit() { clearTimeout(tm2); if (!cur) return true; const s = JSON.stringify(cur); if (s !== last) { U.push(last); if (U.length > 60) U.shift(); R2 = []; last = s } return saveAndReport() }
function touch() { stat('Alterações não salvas'); clearTimeout(tm1); tm1 = setTimeout(pv, 120); clearTimeout(tm2); tm2 = setTimeout(commit, 600) }
function chg() { commit(); panel(); pv() }
function load(s) { cur = JSON.parse(s); last = s; P[P.findIndex(x => x.id == cur.id)] = cur; panel(); pv(); saveAndReport() }
function undo() { commit(); if (!U.length) return toast('Nada para desfazer'); R2.push(JSON.stringify(cur)); load(U.pop()) }
function redo() { if (!R2.length) return toast('Nada para refazer'); U.push(JSON.stringify(cur)); load(R2.pop()) }
