// PSAD-STEEL-RODBAY-001 — bay braced by crossing rods: pull in the rod, least rod, side movement.
// Situation. Original scenario and wording (ROADMAP §3).
import { rodBay } from '../../../js/models/rodBay.js';
import { figRodBay } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-RODBAY-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Bay braced by crossing rods: pull in the rod, least rod, side movement',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 30, max: 140, step: 5, unit: 'kN' },
    W: { min: 20, max: 90, step: 5, unit: 'kN' },
    L: { min: 4, max: 8, step: 0.5, unit: 'm' },
    h: { min: 3, max: 5, step: 0.25, unit: 'm' },
    d: { min: 20, max: 42, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'load factors of a real case', test: (v) => v.W >= 0.58 * v.V && v.W <= 0.68 * v.V },
    { rule: 'the rod in place is strong enough', test: (v) => { let r; try { r = rodBay(v); } catch { return false; } return v.d >= 1.05 * r.dm && v.d <= 1.6 * r.dm; } },
    { rule: 'the bay is not square', test: (v) => Math.abs(v.L - v.h) >= 0.5 },
  ],

  stem: 'One bay of a steel shed is {L} m wide and {h} m high. All its joints are pinned, and two thin steel rods cross between the corners. A rod buckles at once in compression, so only the rod in tension works. The factored side force at the top is {V} kN. The rods have threaded ends, and their design tensile strength is φ(0.75F<sub>u</sub>)A<sub>b</sub>, with φ = 0.75, F<sub>u</sub> = 400 MPa and A<sub>b</sub> the area of the full round rod. E = 200 GPa.',

  figure: figRodBay,
  model: rodBay,
  live: null,

  items: [
    {
      ask: 'Determine the factored pull in the rod.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => v.V },
        { name: 'bothRods', value: (v, r) => r.T / 2 },
        { name: 'byHeight', value: (v, r) => (v.V * r.l) / v.h },
        { name: 'uprightPart', value: (v, r) => (v.V * v.h) / v.L },
        { name: 'timesCosine', value: (v, r) => (v.V * v.L) / r.l },
        { name: 'sum', value: (v, r) => v.V * (1 + v.h / v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.02 * r.T,
    },
    {
      ask: 'What is the least diameter of the rod?',
      pick: 'dm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noThread', value: (v, r) => r.dm * Math.sqrt(0.75) },
        { name: 'noPhiNoThread', value: (v, r) => r.dm * 0.75 },
        { name: 'yielding', value: (v, r) => Math.sqrt((4000 * r.T) / (0.9 * 248 * Math.PI)) },
        { name: 'radius', value: (v, r) => r.dm / 2 },
        { name: 'squareRod', value: (v, r) => Math.sqrt(r.An) },
        { name: 'threadTwice', value: (v, r) => r.dm / Math.sqrt(0.75) },
        { name: 'bothRods', value: (v, r) => r.dm / Math.SQRT2 },
        { name: 'rodInPlace', value: (v, r) => v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dm) >= 0.04 * r.dm,
    },
    {
      ask: 'Rods of {d} mm are used. Without load factors, the side force is {W} kN. How far does the top of the bay move sideways because the rod stretches?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'stretchOnly', value: (v, r) => r.e },
        { name: 'timesCosine', value: (v, r) => (r.e * v.L) / r.l },
        { name: 'factoredForce', value: (v, r) => (r.s * v.V) / v.W },
        { name: 'bothRods', value: (v, r) => r.s / 2 },
        { name: 'byHeight', value: (v, r) => (r.e * r.l) / v.h },
        { name: 'levelForce', value: (v, r) => (r.e * v.L) / r.l * (v.L / r.l) },
        { name: 'leastRod', value: (v, r) => r.s * (v.d / r.dm) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The rod is √(${v.L}² + ${v.h}²) = ${g(r.l)} m long. Its level part balances the side force: T = ${v.V}(${g(r.l)}/${v.L}) = ${say(r.T)} kN.`,
    `A<sub>b</sub> = ${g(1000 * r.T)}/[0.75(0.75)(400)] = ${g(r.An)} mm², so d = √(4 × ${g(r.An)}/π) = ${say(r.dm)} mm.`,
    `Under ${v.W} kN the pull is ${g((v.W * r.l) / v.L)} kN. The rod stretches by e = ${g((1000 * v.W * r.l) / v.L)}(${g(1000 * r.l)})/[${g(r.A)}(200 000)] = ${g(r.e)} mm.`,
    `The top moves until its level shift, seen along the rod, equals the stretch: s = e/cos θ = ${g(r.e)}(${g(r.l)}/${v.L}) = ${say(r.s)} mm. When the wind turns, the other rod does the work. A small pretension keeps the slack rod from rattling.`,
  ],

  refs: ['NSCP 2015 Section 510: threaded rods in tension', 'Theory of structures: braced bays'],

  // Hand-solved: 60 and 40 kN, 4 and 3 m, 24 mm: 75; 20.6013; stretch 2.76312: 3.45390.
  reference_instance: { vars: { V: 60, W: 40, L: 4, h: 3, d: 24 }, answers: ['75.0', '20.6', '3.45'] },

  status: 'verified',
  bank_version: null,
};
