// Analisi di dissonanze e quinte/quarte parallele. Funzione pura, senza dipendenze.
// Input: voci = array di voci; ogni voce è un array di note { id, pitch, start, dur }
// (pitch in semitoni MIDI, start e dur in battiti). Quando due note attaccano insieme
// e formano 2a o 7a, la rossa è la più grave.
// Output: red = Map(id -> intensità 0..1), orange = Set(id) (quinte/quarte parallele),
//         pale = Set(id) (sospensioni preparate: arancione pallido, nessun rosso).

const EPS = 1e-9;
const ic = p => ((p % 12) + 12) % 12;
const DISS = new Set([1, 2, 6, 10, 11]); // 2a, 7a e tritono (la 4a giusta no)

export const isDissonant = (a, b) => DISS.has(ic(Math.abs(a - b)));
export const isConsonant = (a, b) => !isDissonant(a, b);
const perfectType = (a, b) => { const d = ic(Math.abs(a - b)); return d === 5 ? '4' : d === 7 ? '5' : null; };

export function scaleSet(tonic = 0, mode = 'major') {
  // minore: naturale + 6a e 7a alzate (tutte le alterazioni ammesse sono "dentro")
  const base = mode === 'minor' ? [0, 2, 3, 5, 7, 8, 9, 10, 11] : [0, 2, 4, 5, 7, 9, 11];
  return new Set(base.map(s => (s + tonic) % 12));
}

// nota che sta suonando appena prima dell'istante t (quella che "precede")
const prevNote = (voce, t) => voce.find(n => n.start < t - EPS && n.start + n.dur > t - EPS);
// nota che sta suonando all'istante t
const soundAt = (voce, t) => voce.find(n => n.start <= t + EPS && t < n.start + n.dur - EPS);

export function analyze({ voices, tonic = 0, mode = 'major' }) {
  const red = new Map(), orange = new Set(), pale = new Set();
  const sc = scaleSet(tonic, mode);
  const mark = (id, v) => red.set(id, Math.max(red.get(id) ?? 0, v));

  // intensità per ribattuto: la prima nota piena, le successive via via più chiare
  const intensity = (voce, C) => {
    let k = 0, cur = C;
    for (;;) {
      const prev = voce.find(n => n !== cur && n.pitch === cur.pitch && Math.abs(n.start + n.dur - cur.start) < EPS);
      if (!prev) break;
      k++; cur = prev;
    }
    return Math.max(0.3, 1 - 0.25 * k);
  };

  // 1. note fuori armonia: sempre rosse
  voices.forEach(v => v.forEach(n => { if (!sc.has(ic(n.pitch))) mark(n.id, 1); }));

  // 2. dissonanze non preparate, tra note di voci diverse
  voices.forEach((vc, c) => vc.forEach(C => {
    voices.forEach((vp, p) => {
      if (p === c) return;
      for (const P of vp) {
        const sounding = P.start <= C.start + EPS && C.start < P.start + P.dur - EPS;
        if (!sounding || !isDissonant(C.pitch, P.pitch)) continue;
        if (Math.abs(P.start - C.start) < EPS) {
          // attacco simultaneo: rossa solo la nota più grave
          if (C.pitch > P.pitch) continue;
        } else {
          // P era già suonante (tenuta): se era consonante col precedente della voce C
          // e C procede per grado, è una sospensione preparata -> niente rosso
          const Cprev = prevNote(vc, C.start);
          if (Cprev && isConsonant(P.pitch, Cprev.pitch) && Math.abs(C.pitch - Cprev.pitch) <= 2) {
            pale.add(P.id); continue;
          }
        }
        mark(C.id, intensity(vc, C));
      }
    });
  }));

  // 3. quinte e quarte parallele tra due voci: arancione su entrambe le note
  for (let a = 0; a < voices.length; a++) for (let b = a + 1; b < voices.length; b++) {
    for (const A of voices[a]) {
      const B = voices[b].find(n => Math.abs(n.start - A.start) < EPS);
      if (!B) continue;
      const pA = prevNote(voices[a], A.start), pB = prevNote(voices[b], A.start);
      if (!pA || !pB) continue;
      const t1 = perfectType(pA.pitch, pB.pitch), t2 = perfectType(A.pitch, B.pitch);
      if (!t1 || t1 !== t2) continue;
      const dA = A.pitch - pA.pitch, dB = B.pitch - pB.pitch;
      if (dA === 0 || dB === 0 || Math.sign(dA) !== Math.sign(dB)) continue;
      orange.add(A.id); orange.add(B.id);
    }
  }
  return { red, orange, pale };
}
