// Prototipo 3: armonia imparata dal repertorio + cadenze + rivolti (fuori dall'app).
const QS = ['maj', 'min', 'dim', 'dom'], TON = { maj: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], dom: [0, 4, 7, 10] };
export const NOMI = ['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'];
export const S = 48, id = (r, q) => ((r % 12) + 12) % 12 * 4 + QS.indexOf(q), root = c => c >> 2, qual = c => QS[c & 3], toni = c => TON[qual(c)].map(i => (root(c) + i) % 12);
export const nome = (c, inv = 0) => { const b = (root(c) + TON[qual(c)][inv]) % 12; return NOMI[root(c)] + ['', 'm', '°', '7'][c & 3] + (inv ? '/' + NOMI[b] : ''); };
// note -> pesi per mezza battuta (relativi alla tonica); chi attacca sul tempo pesa di piu'
export function pesi(note, h, n, da = 0) {
  return [...Array(n)].map((_, k) => { const w = Array(12).fill(0), t = da + k * h; for (const x of note) { const a = Math.max(t, x.start), b = Math.min(t + h, x.start + x.dur); if (b > a + 1e-6) w[(x.pitch % 12 + 12) % 12] += (b - a) / h * (Math.abs(a - t) < 1e-6 ? 1.5 : 1); } return w; });
}
export const secondarie = modo => modo === 'maj' ? [id(0, 'dom'), id(2, 'dom'), id(9, 'dom'), id(4, 'dom'), id(2, 'maj'), id(9, 'maj'), id(4, 'maj')] : [id(0, 'dom'), id(2, 'dom'), id(5, 'dom'), id(3, 'dom'), id(0, 'maj'), id(2, 'maj')];
// percorso migliore; finale = accordo d'arrivo imposto (o null)
export function percorso(m, ob, { pos = k => k, finale = null, colore = 0, modo = 'maj', prep = null, lontano = 0 } = {}) {
  const sec = secondarie(modo), scala = modo === 'maj' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10, 11];
  // una dominante secondaria deve risolvere sul suo grado, puo' durare al massimo una battuta e non apre il verso
  const lega = sec.map(c => [c, (root(c) + 5) % 12]), G = Array(S).fill(null); lega.forEach(([c, m2]) => { G[c] = m2; });
  const vinc = (q, c, k) => { if (G[q] !== null && c !== q && !(root(c) === G[q] && scala.includes(root(c)) && (c & 3) !== 2)) return -30; if (G[q] !== null && c === q) return -1.5; if (G[c] !== null && c !== q) return 0; return G[q] !== null ? colore * 2 + (pos(k) % 2 === 0 ? .5 : 0) : 0; };
  let v = null; const bk = [];
  for (let k = 0; k < ob.length; k++) {
    const p = m.P[((pos(k) % 16) + 16) % 16], e = m.E.map((r, c) => 1.6 * ob[k].reduce((s, w, i) => s + w * r[i], 0) + .5 * (p[c] - m.U[c]) + (sec.includes(c) && (k === 0 || k === ob.length - 1) ? -30 : 0) + (finale !== null && k === ob.length - 1 && c !== finale ? -1e6 : 0) - (lontano && root(c) === 0 && c !== finale ? lontano : 0) + (prep && ((k === prep.k && !prep.c.includes(c)) || (k > prep.k && c !== finale)) ? -1e6 : 0));
    if (!v) { v = e.map((y, c) => y + m.U[c]); bk.push(null); continue; }
    const nv = [], b = []; for (let c = 0; c < S; c++) { let bi = 0, bv = -1e12; for (let q = 0; q < S; q++) { const z = v[q] + m.A[((pos(k) % 2) + 2) % 2][q][c] + vinc(q, c, k); if (z > bv) { bv = z; bi = q; } } nv.push(bv + e[c]); b.push(bi); } v = nv; bk.push(b);
  }
  let c = v.indexOf(Math.max(...v)); const val = v[c], o = [c]; for (let k = ob.length - 1; k > 0; k--) { c = bk[k][c]; o.unshift(c); } return { o, val };
}
// due proposte con arrivo diverso; la punteggiatura orienta
export function proponi(m, ob, { segno = null, modo = 'maj', ...r } = {}) {
  const I = id(0, modo), V = id(7, 'maj'), fin = [I, V, id(modo === 'maj' ? 9 : 8, modo === 'maj' ? 'min' : 'maj'), id(5, modo), ...(modo === 'min' ? [id(10, 'maj')] : [])];
  let u = ob.length - 1; while (u > 0 && !ob[u].some(x => x)) u--; const ult = ob[u].map((x, i) => [x, i]).filter(x => x[0]).map(x => x[1]);
  let arr = u; const sola = k => ob[k].every((x, i) => !x || ult.includes(i)); while (arr > 0 && sola(arr - 1) && ob[arr - 1].some(x => x)) arr--; // da qui suona solo la nota d'arrivo
  // se appena prima dell'arrivo pesa una nota estranea alla tonica (es. il re di re-do), la dominante deve stare li' sotto
  const pr = ob[arr - 1], estranea = !!pr && pr.some(x => x) && !toni(I).includes(pr.indexOf(Math.max(...pr)));
  return fin.filter(f => ult.some(p => toni(f).includes(p))).map(f => { let x = percorso(m, ob, { ...r, modo, finale: f });
    if (f === I) { x = null; for (const c of [[V, id(7, 'dom')], [id(5, modo)]]) for (let k = Math.max(1, arr - (estranea ? 1 : 2)); k < Math.max(2, arr) && k < ob.length - 1; k++) { const y = percorso(m, ob, { ...r, modo, finale: f, prep: { k, c } }); if (!x || y.val > x.val) x = y; } x ??= percorso(m, ob, { ...r, modo, finale: f }); } /* chiusura: V-I o IV-I obbligatoria */ return { ...x, finale: f, v: x.val + (segno === '.' && f === I ? 4 : 0) + ((segno === ',' || segno === '?') && f === V ? 4 : 0) - (f === I || f === V ? 0 : 2) }; }).sort((a, b) => b.v - a.v).slice(0, 2);
}
// rivolti: si sceglie la linea del basso piu' cantabile. seq = [{c, da, a}] ; R = statistiche dei rivolti e del moto del basso
export function rivolti(seq, R, { tonica = 0, lo = 40, hi = 55, regola46 = true, chiusa = true } = {}) {
  const n = seq.length, val = i => { const c = seq[i].c, out = []; const st = R.inv[c] ?? [6, 3, .3, .5], t = st.reduce((a, b) => a + b, 4);
    TON[qual(c)].forEach((iv, k) => {
      if (seq[i].pc !== undefined) { if ((root(c) + iv) % 12 === seq[i].pc) for (let p = lo - 1; p <= hi; p++) if ((p - tonica - root(c) - iv + 120) % 12 === 0) out.push({ k, p, s: 0 }); return; } /* basso obbligato dalla linea */
      const pros = seq[i + 1], vero = pros && root(pros.c) === 7 && qual(pros.c) !== 'min';
      if (regola46 && k === 2 && qual(c) !== 'dom' && !(root(c) === 0 && vero && pros.cad && i > 0 && root(seq[i - 1].c) !== 7 && seq[i].a - seq[i].da <= (pros.a - pros.da) + 1e-6)) return; // 4-6 solo cadenzale
      if (k && ((i === n - 1 && chiusa) || i === 0 || seq[i].inizio)) return; // ogni verso comincia e si chiude in stato fondamentale
      if (k && seq[i].cad) return;                            // nelle cadenze di fine verso: stato fondamentale
      for (let p = lo; p <= hi; p++) if ((p - tonica - root(c) - iv + 120) % 12 === 0) out.push({ k, p, s: (R.kS ?? 1) * Math.log((st[k] + 1) / t) - Math.abs(p - 47) * .02 });
    }); return out; };
  const passo = (a, b, i) => { const d = Math.abs(a.p - b.p), f = d % 12, ic = Math.min(f, 12 - f); let s = (R.kB ?? 1) * [-.35, 0, 0, -.5, -.6, -.7, -1.5][ic] - (d > 7 ? 1.2 : 0) - (d > 4 ? .2 : 0);
    if (seq[i - 1].c === seq[i].c) s += a.p === b.p ? 3 : -3;                               // accordo fermo: rivolto fermo
    if (a.k === 3 && !(a.p - b.p >= 1 && a.p - b.p <= 2)) s -= 6;                              // settima al basso: deve scendere di grado
    if (a.k === 2 && qual(seq[i - 1].c) === 'dom' && d > 2) s -= 3;                            // 3-4 solo di passaggio
    return s; };
  let pref = {}, ris;
  for (let giro = 0; giro < 2; giro++) { // al secondo giro: stessa successione, stesso rivolto
    const ch = i => seq[i].c + '>' + (seq[i + 1]?.c ?? 'f');
    let st = val(0).map(x => ({ x, v: x.s, via: [x] }));
    for (let i = 1; i < n; i++) st = val(i).map(x => { let b = null; for (const s of st) { const v = s.v + passo(s.x, x, i); if (!b || v > b.v) b = { v, s }; } const pr = pref[ch(i)]; return { x, v: b.v + x.s + (pr === undefined ? 0 : pr === x.k ? 1.5 : -1.5), via: [...b.s.via, x] }; });
    ris = st.reduce((a, b) => b.v > a.v ? b : a).via; const cc = {}; ris.forEach((x, i) => { (cc[ch(i)] ??= [0, 0, 0, 0])[x.k]++; }); pref = {}; for (const k in cc) if (cc[k].reduce((a, b) => a + b) > 1) pref[k] = cc[k].indexOf(Math.max(...cc[k]));
  }
  return ris;
}
// voci superiori: tre note vicine a quelle di prima, con l'accordo completo
export function voci(seq, bassi, { tonica = 0, lo = 52, hi = 69 } = {}) {
  let prev = null; return seq.map(({ c }, i) => { const b = bassi[i].p, t = toni(c).map(x => (x + tonica) % 12), P = []; for (let p = Math.max(lo, b + 3); p <= hi; p++) if (t.includes(p % 12)) P.push(p);
    const sens = (tonica + 11) % 12; let best = null; for (let x = 0; x < P.length; x++) for (let y = x + 1; y < P.length; y++) for (let z = y + 1; z < P.length; z++) { const u = [P[x], P[y], P[z]], tu = [b, ...u].map(q => q % 12); if (u[2] - u[0] > 12) continue;
      const manca = t.filter(q => !tu.includes(q)).length, s = manca * (qual(c) === 'dom' ? 3 : 9) + (tu.filter(q => q === sens).length > 1 ? 5 : 0) + (prev ? u.reduce((a, q, j) => a + Math.abs(q - prev[j]), 0) : Math.abs(u[1] - 59)) + Math.abs(u[1] - 59) * .15; if (!best || s < best.s) best = { s, u }; }
    return prev = best.u; });
}
