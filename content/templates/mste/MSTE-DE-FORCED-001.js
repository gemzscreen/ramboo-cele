// MSTE-DE-FORCED-001 — forced vibration without damping: steady amplitude.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { forcedSteady } from '../../../js/models/forcedSteady.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-FORCED-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Forced vibration without damping: steady amplitude',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    m: { min: 100, max: 400, step: 20, unit: 'kg' },
    k: { min: 100, max: 500, step: 20, unit: 'kN/m' },
    F: { min: 200, max: 900, step: 50, unit: 'N' },
    w: { min: 12, max: 35, step: 1, unit: 'rad/s' },
  },
  constraints: [
    { rule: 'the machine runs at 0.35 to 0.8 of its natural frequency', test: (v) => v.w / Math.sqrt((1000 * v.k) / v.m) >= 0.35 && v.w / Math.sqrt((1000 * v.k) / v.m) <= 0.8 },
    { rule: 'the amplitude is at least 1 mm', test: (v) => { let r; try { r = forcedSteady(v); } catch { return false; } return r.X >= 1; } },
  ],

  stem: 'A machine of {m} kg stands on springs with a total stiffness of {k} kN/m. It is driven by an upright force of {F} sin({w}t) N, with t in seconds. Its movement follows my″ + ky = F sin ωt. The free vibration has died out, and the damping is so small that it may be left out.',

  figure: null,
  model: forcedSteady,
  live: null,

  items: [
    {
      ask: 'Determine the amplitude of the steady movement of the machine.',
      pick: 'X', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveStaticDeflection', value: (v, r) => r.st },
        { name: 'addedInertia', value: (v, r) => v.F / (v.k + (v.m * v.w ** 2) / 1000) },
        { name: 'leftOutSpring', value: (v, r) => (1000 * v.F) / (v.m * v.w ** 2) },
        { name: 'usedRatioNotSquared', value: (v, r) => r.st / (1 - v.w / r.wn) },
        { name: 'usedFullSwing', value: (v, r) => 2 * r.X },
        { name: 'squaredTheMagnifier', value: (v, r) => r.X ** 2 / r.st },
      ],
    },
  ],

  solution: (v, r) => [
    `Try y = X sin ωt. Then y″ = −ω²y, and the equation gives X(k − mω²) = F.`,
    `mω² = ${v.m}(${v.w})² = ${g(v.m * v.w ** 2)} N/m, and k = ${1000 * v.k} N/m.`,
    `X = ${v.F}/(${1000 * v.k} − ${g(v.m * v.w ** 2)}) = ${g(r.X / 1000)} m = ${say(r.X)} mm.`,
    `The same force, applied slowly, would move the machine only ${g(r.st)} mm. The natural frequency is ${g(r.wn)} rad/s.`,
  ],

  refs: ['Differential equations: particular solution for a sine load'],

  // Hand-solved: 500/(180 000 − 80 000) = 0.005 m.
  reference_instance: { vars: { m: 200, k: 180, F: 500, w: 20 }, answers: ['5.00'] },

  status: 'verified',
  bank_version: null,
};
