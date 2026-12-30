// PSAD-STEEL-BOLTRING-001 — pole on a ring of anchor bolts: largest pull, largest push, least diameter of a bolt.
// Situation. Original scenario and wording (ROADMAP §3).
import { boltRing } from '../../../js/models/boltRing.js';
import { figBoltRing } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BOLTRING-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Pole on a ring of anchor bolts: largest pull, largest push, least diameter of a bolt',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 4, max: 12, step: 2, unit: '' },
    D: { min: 300, max: 700, step: 20, unit: 'mm' },
    M: { min: 30, max: 200, step: 5, unit: 'kN·m' },
    W: { min: 10, max: 50, step: 2, unit: 'kN' },
    f: { min: 230, max: 460, step: 10, unit: 'MPa' },
  },
  constraints: [
    { rule: 'bolts of a usual size', test: (v) => { let r; try { r = boltRing(v); } catch { return false; } return r.d >= 16 && r.d <= 40; } },
    { rule: 'the upright load counts', test: (v) => { let r; try { r = boltRing(v); } catch { return false; } return v.W / v.N >= 0.035 * r.T && v.W / v.N <= 0.3 * r.T; } },
  ],

  stem: 'A steel pole for highway lights stands on a stiff round base plate with {N} equal anchor bolts, evenly spaced on a circle with a diameter of {D} mm. The plate rests on nuts of the bolts, with a gap above the concrete, so the bolts take both pull and push. The factored loads at the base are a moment of {M} kN·m and a downward load of {W} kN. Two of the bolts lie in the direction of bending, one on each side. Each bolt takes a force that grows with its distance from the axis of bending.',

  figure: figBoltRing,
  model: boltRing,
  live: null,

  items: [
    {
      ask: 'Determine the largest pull in a bolt.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'momentOnly', value: (v, r) => r.m },
        { name: 'twoBolts', value: (v, r) => (1000 * v.M) / v.D - v.W / v.N },
        { name: 'loadAdded', value: (v, r) => r.C },
        { name: 'wholeLoad', value: (v, r) => Math.abs(r.m - v.W) },
        { name: 'halfOfBolts', value: (v, r) => (2000 * v.M) / (v.N * v.D) - v.W / v.N },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.m - v.W / v.N },
        { name: 'evenPull', value: (v, r) => (3000 * v.M) / (v.N * v.D) - v.W / v.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the largest push in a bolt.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'momentOnly', value: (v, r) => r.m },
        { name: 'pull', value: (v, r) => r.T },
        { name: 'wholeLoad', value: (v, r) => r.m + v.W },
        { name: 'halfOfBolts', value: (v, r) => (2000 * v.M) / (v.N * v.D) + v.W / v.N },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.m + v.W / v.N },
        { name: 'twoBolts', value: (v, r) => (1000 * v.M) / v.D + v.W / v.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'The design tensile stress of the bolts is {f} MPa on their unthreaded area. What diameter would just carry the largest pull?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noQuarter', value: (v, r) => Math.sqrt((1000 * r.T) / (Math.PI * v.f)) },
        { name: 'momentOnly', value: (v, r) => Math.sqrt((4000 * r.m) / (Math.PI * v.f)) },
        { name: 'push', value: (v, r) => Math.sqrt((4000 * r.C) / (Math.PI * v.f)) },
        { name: 'square', value: (v, r) => Math.sqrt((1000 * r.T) / v.f) },
        { name: 'twice', value: (v, r) => r.d * Math.SQRT2 },
        { name: 'noPi', value: (v, r) => Math.sqrt((4000 * r.T) / v.f) },
        { name: 'twoBolts', value: (v, r) => r.d / Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.02 * r.d,
    },
  ],

  solution: (v, r) => [
    `For bolts on a circle the sum of the squared distances from the axis of bending is N(D/2)²/2. The outer bolt takes M(D/2)/[N(D/2)²/2] = 4M/(ND) = 4(${v.M})/(${v.N} × ${v.D / 1000}) = ${g(r.m)} kN from the moment. The load gives each bolt a push of ${v.W}/${v.N} = ${g(v.W / v.N)} kN. Pull: ${g(r.m)} − ${g(v.W / v.N)} = ${say(r.T)} kN.`,
    `On the other side both add: ${g(r.m)} + ${g(v.W / v.N)} = ${say(r.C)} kN.`,
    `Area ${g(1000 * r.T)}/${v.f} = ${g((1000 * r.T) / v.f)} mm², so d = ${say(r.d)} mm. The next larger size on the market is taken. The same bolt must also be checked for the push together with the shear from the wind, and wind loads repeat, so fatigue counts too.`,
  ],

  refs: ['Steel: bolts on a circle under moment and axial load'],

  // Hand-solved: 8 bolts, 400 mm, 60 kN m, 24 kN, 230 MPa: 72; 78; 19.96.
  reference_instance: { vars: { N: 8, D: 400, M: 60, W: 24, f: 230 }, answers: ['72.0', '78.0', '20.0'] },

  status: 'verified',
  bank_version: null,
};
