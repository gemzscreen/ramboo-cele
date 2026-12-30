// HGE-FLOW-SUDDENWIDE-001 — pipe that widens suddenly: head lost, pressure after the widening, power lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { suddenWide } from '../../../js/models/suddenWide.js';
import { figSuddenWide } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SUDDENWIDE-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Pipe that widens suddenly: head lost, pressure after the widening, power lost',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 75, max: 250, step: 25, unit: 'mm' },
    b: { min: 125, max: 400, step: 25, unit: 'mm' },
    Q: { min: 15, max: 260, step: 5, unit: 'L/s' },
    p: { min: 60, max: 300, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a clear widening', test: (v) => v.b >= 1.4 * v.a && v.b <= 2.2 * v.a },
    { rule: 'a fast flow', test: (v) => { let r; try { r = suddenWide(v); } catch { return false; } return r.V >= 3 && r.V <= 7; } },
  ],

  stem: 'A level pipe widens suddenly from an inside diameter of {a} mm to {b} mm. The flow of water is {Q} L/s, and the pressure just before the widening is {p} kPa. The head lost there is (v₁ − v₂)²/(2g), where v₁ and v₂ are the mean speeds before and after. Neglect the friction at the walls. The unit weight of water is 9.81 kN/m³.',

  figure: figSuddenWide,
  model: suddenWide,
  live: null,

  items: [
    {
      ask: 'Determine the head lost at the widening.',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'differenceOfSquares', value: (v, r) => (r.V ** 2 - r.v ** 2) / 19.62 },
        { name: 'allSpeed', value: (v, r) => r.V ** 2 / 19.62 },
        { name: 'noTwo', value: (v, r) => 2 * r.h },
        { name: 'slowSpeed', value: (v, r) => r.v ** 2 / 19.62 },
        { name: 'byDiameters', value: (v, r) => (r.V * (1 - v.a / v.b)) ** 2 / 19.62 },
        { name: 'half', value: (v, r) => r.h / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'Determine the pressure after the widening.',
      pick: 'P', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noLoss', value: (v, r) => v.p + (r.V ** 2 - r.v ** 2) / 2 },
        { name: 'lossOnly', value: (v, r) => v.p - 9.81 * r.h },
        { name: 'same', value: (v, r) => v.p },
        { name: 'falls', value: (v, r) => v.p - (r.V ** 2 - r.v ** 2) / 2 },
        { name: 'fallsMore', value: (v, r) => v.p - (r.V ** 2 - r.v ** 2) / 2 - 9.81 * r.h },
        { name: 'lossAdded', value: (v, r) => v.p + (r.V ** 2 - r.v ** 2) / 2 + 9.81 * r.h },
        { name: 'noHalf', value: (v, r) => v.p + r.V ** 2 - r.v ** 2 - 9.81 * r.h },
        { name: 'lossTwice', value: (v, r) => v.p + (r.V ** 2 - r.v ** 2) / 2 - 19.62 * r.h },
        { name: 'allSpeed', value: (v, r) => v.p + r.V ** 2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.008 * r.P,
    },
    {
      ask: 'Determine the power lost at the widening.',
      pick: 'N', unit: 'kW', sig: 3,
      distractors: [
        { name: 'allSpeed', value: (v, r) => (v.Q * r.V ** 2) / 2000 },
        { name: 'noUnitWeight', value: (v, r) => (v.Q * r.h) / 1000 },
        { name: 'differenceOfSquares', value: (v, r) => (v.Q * (r.V ** 2 - r.v ** 2)) / 2000 },
        { name: 'half', value: (v, r) => r.N / 2 },
        { name: 'twice', value: (v, r) => 2 * r.N },
        { name: 'slowSpeed', value: (v, r) => (v.Q * r.v ** 2) / 2000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `v₁ = ${v.Q / 1000}/[(π/4)(${v.a / 1000})²] = ${g(r.V)} m/s and v₂ = ${g(r.V)}(${v.a}/${v.b})² = ${g(r.v)} m/s. h = (${g(r.V)} − ${g(r.v)})²/19.62 = ${say(r.h)} m.`,
    `Energy: p₂ = ${v.p} + (${g(r.V)}² − ${g(r.v)}²)/2 − 9.81(${g(r.h)}) = ${v.p} + ${g((r.V ** 2 - r.v ** 2) / 2)} − ${g(9.81 * r.h)} = ${say(r.P)} kPa. The pressure rises although head is lost, because the water slows down.`,
    `9.81(${v.Q / 1000})(${g(r.h)}) = ${say(r.N)} kW, turned into heat by the eddies. A slender cone instead of the step would save most of it.`,
  ],

  refs: ['Fluid flow: sudden enlargement, energy equation'],

  // Hand-solved: 150 to 300 mm, 90 L/s, 100 kPa: 0.7436; 104.9; 0.6566.
  reference_instance: { vars: { a: 150, b: 300, Q: 90, p: 100 }, answers: ['0.744', '105', '0.657'] },

  status: 'verified',
  bank_version: null,
};
