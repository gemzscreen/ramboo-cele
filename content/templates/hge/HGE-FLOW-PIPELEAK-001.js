// HGE-FLOW-PIPELEAK-001 — hole in a water main: leak, water lost in a month, pressure that makes the leak smaller.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipeLeak } from '../../../js/models/pipeLeak.js';
import { figPipeLeak } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PIPELEAK-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Hole in a water main: leak, water lost in a month, pressure that makes the leak smaller',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 3, max: 12, step: 1, unit: 'mm' },
    p: { min: 150, max: 600, step: 10, unit: 'kPa' },
    C: { min: 0.6, max: 0.8, step: 0.05, unit: '' },
    x: { min: 20, max: 50, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'enough pressure at night', test: (v) => { let r; try { r = pipeLeak(v); } catch { return false; } return r.n >= 65; } },
  ],

  stem: 'A water main under a street has a round hole {d} mm in diameter. The gauge pressure in the main is {p} kPa. The water leaves as a free jet, and the discharge coefficient of the hole is {C}.',

  figure: figPipeLeak,
  model: pipeLeak,
  live: null,

  items: [
    {
      ask: 'How much water leaks out?',
      pick: 'Q', unit: 'L/min', sig: 3,
      distractors: [
        { name: 'noCoefficient', value: (v, r) => r.Q / v.C },
        { name: 'twoLeftOut', value: (v, r) => r.Q / Math.SQRT2 },
        { name: 'radiusAsDiameter', value: (v, r) => 4 * r.Q },
        { name: 'squareHole', value: (v, r) => (4 * r.Q) / Math.PI },
        { name: 'coefficientSquared', value: (v, r) => r.Q * v.C },
        { name: 'doubled', value: (v, r) => 2 * r.Q },
        { name: 'half', value: (v, r) => r.Q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'How much water is lost in 30 days?',
      pick: 'W', unit: 'm³', sig: 3,
      distractors: [
        { name: 'oneDay', value: (v, r) => r.W / 30 },
        { name: 'workingHours', value: (v, r) => r.W / 3 },
        { name: 'noCoefficient', value: (v, r) => r.W / v.C },
        { name: 'thirtyOneTwice', value: (v, r) => r.W * 2 },
        { name: 'twoLeftOut', value: (v, r) => r.W / Math.SQRT2 },
        { name: 'halfDay', value: (v, r) => r.W / 2 },
        { name: 'squareHole', value: (v, r) => (4 * r.W) / Math.PI },
        { name: 'coefficientSquared', value: (v, r) => r.W * v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
    {
      ask: 'To what pressure must the main be lowered at night, to make the leak {x}% smaller?',
      pick: 'n', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'sameShare', value: (v, r) => v.p * (1 - v.x / 100) },
        { name: 'twiceTheShare', value: (v, r) => v.p * (1 - (2 * v.x) / 100) },
        { name: 'squareRoot', value: (v, r) => v.p * Math.sqrt(1 - v.x / 100) },
        { name: 'shareLeft', value: (v, r) => (v.p * v.x) / 100 },
        { name: 'shareSquared', value: (v, r) => v.p * (1 - (v.x / 100) ** 2) },
        { name: 'drop', value: (v, r) => v.p - r.n },
        { name: 'half', value: (v, r) => r.n / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.03 * r.n,
    },
  ],

  solution: (v, r) => [
    `The pressure becomes velocity: V = √(2p/ρ) = √[2(${v.p})] = ${g(r.V)} m/s. The hole is π(${v.d})²/4 = ${g(r.a)} mm². Q = ${v.C}(${g(r.a)} × 10⁻⁶)(${g(r.V)}) = ${g(r.Q / 60)} × 10⁻³ m³/s = ${say(r.Q)} L/min.`,
    `30 days have 43,200 minutes: ${g(r.Q)}(43,200)/1000 = ${say(r.W)} m³. At 1 m³ a day for a family, this small hole wastes the water of ${Math.round(r.W / 30)} ${Math.round(r.W / 30) === 1 ? 'family' : 'families'}.`,
    `The leak goes with the square root of the pressure: √(p<sub>2</sub>/${v.p}) = ${g(1 - v.x / 100)}, so p<sub>2</sub> = ${v.p}(${g(1 - v.x / 100)})² = ${say(r.n)} kPa. Cracks open wider under pressure, so lowering it helps even more there.`,
  ],

  refs: ['Fluid mechanics: orifices'],

  // Hand-solved: 28.27433 mm2, 28.28427 m/s: 0.65(28.27433)(28.28427)(0.06) = 31.1890; x 43.2 = 1347.37; 400(0.49).
  reference_instance: { vars: { d: 6, p: 400, C: 0.65, x: 30 }, answers: ['31.2', '1350', '196'] },

  status: 'verified',
  bank_version: null,
};
