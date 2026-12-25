// MSTE-DE-FILLINGTANK-001 — tank that fills while it is stirred: salt left when more flows in than out.
// Single item. Original scenario and wording (ROADMAP §3).
import { fillingTank } from '../../../js/models/fillingTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-FILLINGTANK-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Tank that fills while it is stirred: salt left when more flows in than out',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 200, max: 1000, step: 50, unit: 'L' },
    S: { min: 10, max: 40, step: 1, unit: 'kg' },
    a: { min: 10, max: 30, step: 1, unit: 'L/min' },
    b: { min: 4, max: 20, step: 1, unit: 'L/min' },
    t: { min: 10, max: 60, step: 5, unit: 'min' },
  },
  constraints: [
    { rule: 'more flows in than out', test: (v) => v.a >= v.b + 2 },
    { rule: 'a clear change', test: (v) => { let r; try { r = fillingTank(v); } catch { return false; } return r.s <= 0.85 * v.S && r.s >= 0.15 * v.S; } },
  ],

  stem: 'A large tank holds {V} L of water with {S} kg of salt in it. Fresh water flows in at {a} L/min, and the well-stirred mix flows out at {b} L/min. The tank does not overflow.',

  figure: null,
  model: fillingTank,
  live: null,

  items: [
    {
      ask: 'How much salt is left in the tank after {t} minutes?',
      pick: 's', unit: 'kg', sig: 3,
      distractors: [
        { name: 'constantVolume', value: (v, r) => v.S * Math.exp((-v.b * v.t) / v.V) },
        { name: 'inflowForOutflow', value: (v, r) => v.S * Math.exp((-v.a * v.t) / v.V) },
        { name: 'exponentLeftOut', value: (v, r) => (v.S * v.V) / (v.V + (v.a - v.b) * v.t) },
        { name: 'wrongExponent', value: (v, r) => v.S * (v.V / (v.V + (v.a - v.b) * v.t)) ** (v.a / (v.a - v.b)) },
        { name: 'saltGone', value: (v, r) => v.S - r.s },
        { name: 'lastVolume', value: (v, r) => v.S * Math.exp((-v.b * v.t) / (v.V + (v.a - v.b) * v.t)) },
        { name: 'outflowOverAllWater', value: (v, r) => v.S * (1 - (v.b * v.t) / (v.V + v.a * v.t)) },
        { name: 'netFlow', value: (v, r) => v.S * Math.exp((-(v.a - v.b) * v.t) / v.V) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s && x > 0,
    },
  ],

  solution: (v, r) => [
    `The volume grows by ${v.a} − ${v.b} = ${v.a - v.b} L each minute: V = ${v.V} + ${v.a - v.b}t. The outflow carries ${v.b}s/V, so ds/dt = −${v.b}s/(${v.V} + ${v.a - v.b}t).`,
    `Separate and integrate: ln(s/${v.S}) = −(${v.b}/${v.a - v.b}) ln[(${v.V} + ${v.a - v.b}t)/${v.V}].`,
    `At ${v.t} min the volume is ${v.V + (v.a - v.b) * v.t} L. s = ${v.S} × (${v.V}/${v.V + (v.a - v.b) * v.t})<sup>${g(v.b / (v.a - v.b))}</sup> = ${g(r.s)}, say ${say(r.s)} kg.`,
  ],

  refs: ['Differential equations: mixing with a changing volume'],

  // Hand-solved: 20(400/700)^2 = 6.53061.
  reference_instance: { vars: { V: 400, S: 20, a: 18, b: 12, t: 50 }, answers: ['6.53'] },

  status: 'verified',
  bank_version: null,
};
