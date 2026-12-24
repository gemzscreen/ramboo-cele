// MSTE-MAT-ADMIXWATER-001 — concrete with a liquid admixture: water to weigh for a batch.
// Single item. Original scenario and wording (ROADMAP §3).
import { admixWater } from '../../../js/models/admixWater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-ADMIXWATER-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Concrete with a liquid admixture: water to weigh for a batch',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 350, max: 500, step: 10, unit: 'kg/m³' },
    w: { min: 0.3, max: 0.42, step: 0.01, unit: '' },
    a: { min: 1.5, max: 3.5, step: 0.25, unit: 'L' },
    d: { min: 1.05, max: 1.2, step: 0.05, unit: 'kg/L' },
    s: { min: 20, max: 40, step: 5, unit: '%' },
    V: { min: 2, max: 8, step: 0.5, unit: 'm³' },
  },
  constraints: [
    { rule: 'the water in the liquid counts', test: (v) => { let r; try { r = admixWater(v); } catch { return false; } return r.wa >= 0.02 * r.all; } },
  ],

  stem: 'A strong concrete has {C} kg of cement in each cubic meter and a water-cement ratio of {w} by mass. A liquid admixture that makes the concrete flow is added, {a} L for each 100 kg of cement. The liquid has a density of {d} kg/L, and {s}% of its mass is solid matter. The rest is water, and it counts as mixing water. The aggregates are saturated with dry surfaces.',

  figure: null,
  model: admixWater,
  live: null,

  items: [
    {
      ask: 'How much water must be weighed for a batch of {V} m³?',
      pick: 'W', unit: 'kg', sig: 3,
      distractors: [
        { name: 'ignored', value: (v, r) => r.all },
        { name: 'added', value: (v, r) => r.all + r.wa },
        { name: 'wholeLiquid', value: (v, r) => r.all - r.La * v.d },
        { name: 'solidsAsWater', value: (v, r) => r.all - (r.La * v.d * v.s) / 100 },
        { name: 'litersOnly', value: (v, r) => r.all - r.La * (1 - v.s / 100) },
        { name: 'oneCubicMeter', value: (v, r) => r.W / v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.004 * r.W,
    },
  ],

  solution: (v, r) => [
    `All water in the batch: ${v.C}(${v.w})(${v.V}) = ${g(r.all)} kg.`,
    `Liquid: ${v.a}(${v.C}/100)(${v.V}) = ${g(r.La)} L. Its water weighs ${g(r.La)}(${v.d})(1 − ${v.s / 100}) = ${g(r.wa)} kg.`,
    `Weigh ${g(r.all)} − ${g(r.wa)} = ${say(r.W)} kg. If the water in the liquid is forgotten, the water-cement ratio becomes ${((r.all + r.wa) / (v.C * v.V)).toFixed(3)}, and the concrete is weaker.`,
  ],

  refs: ['Construction materials: concrete mixes with admixtures'],

  // Hand-solved: 450(0.35)(6) = 945; 2(4.5)(6) = 54 L; 54(1.1)(0.65) = 38.61; 906.39.
  reference_instance: { vars: { C: 450, w: 0.35, a: 2, d: 1.1, s: 35, V: 6 }, answers: ['906'] },

  status: 'verified',
  bank_version: null,
};
