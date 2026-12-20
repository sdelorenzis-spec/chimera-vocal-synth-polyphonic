import assert from 'node:assert/strict';
import { analyze } from './analisi-dissonanze.mjs';
const n = (id, pitch, start, dur = 1) => ({ id, pitch, start, dur });
const redIds = r => [...r.red.keys()].sort();

// 1) sol (67) + fa (65): rosso il fa (voce 2). Do maggiore.
let r = analyze({ voices: [[n('sol', 67, 0)], [n('fa', 65, 0)]] });
assert.deepEqual(redIds(r), ['fa']); assert.equal(r.red.get('fa'), 1);

// 2) sol (67) + re (62) + do (60): rosso il do (2a col re), la 4a sol-do non è dissonanza
r = analyze({ voices: [[n('sol', 67, 0)], [n('re', 62, 0)], [n('do', 60, 0)]] });
assert.deepEqual(redIds(r), ['do']);

// 3) do in ottava superiore (72): ora la più grave è il re (62), quindi rosso il re
r = analyze({ voices: [[n('sol', 67, 0)], [n('re', 62, 0)], [n('do', 72, 0)]] });
assert.deepEqual(redIds(r), ['re']);

// 4) bordone: sol tenuto da prima (voce 1) e si ribatte la nota B (71) su 4 battiti
r = analyze({ voices: [[n('b0', 71, 0), n('b1', 71, 1), n('b2', 71, 2), n('b3', 71, 3)], [n('c', 60, -1, 5)]] });
assert.equal(r.red.get('b0'), 1);
assert.equal(r.red.get('b1'), 0.75);
assert.equal(r.red.get('b2'), 0.5);
assert.equal(r.red.get('b3'), 0.3);

// 5) sospensione preparata: E tenuto, poi D (grado) sotto la C tenuta -> nessun rosso, C arancione pallido
r = analyze({ voices: [[n('e', 64, -1), n('d', 62, 0)], [n('c', 60, -1, 2)]] });
assert.equal(r.red.size, 0);
assert.deepEqual([...r.pale], ['c']);

// 6) nota fuori armonia (F# in do maggiore) -> rossa
r = analyze({ voices: [[n('fs', 66, 0)]] });
assert.deepEqual(redIds(r), ['fs']);

// 7) quinte parallele do5-fa4 -> re5-sol4: arancione su entrambe, nessun rosso
r = analyze({ voices: [[n('c5', 72, 0), n('d5', 74, 1)], [n('f4', 65, 0), n('g4', 67, 1)]] });
assert.deepEqual([...r.orange].sort(), ['d5', 'g4']);
assert.equal(r.red.size, 0);

// 8) moto contrario: nessuna arancione
r = analyze({ voices: [[n('c5', 72, 0), n('d5', 74, 1)], [n('g4', 67, 0), n('f4', 65, 1)]] });
assert.equal(r.orange.size, 0);

console.log('tutti i test superati');
