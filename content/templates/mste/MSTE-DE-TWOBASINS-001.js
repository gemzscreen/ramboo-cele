// MSTE-DE-TWOBASINS-001 — two basins in a row with clean water flowing through: salt in the second one.
// Single item. Original scenario and wording (ROADMAP §3).
import { secondBasin } from '../../../js/models/secondBasin.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-TWOBASINS-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Two basins in a row with clean water flowing through: salt in the second one',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 60, max: 300, step: 20, unit: 'm³' },
    Q: { min: 15, max: 60, step: 5, unit: 'm³/h' },
    M: { min: 60, max: 300, step: 20, unit: 'kg' },
    t: { min: 1, max: 9, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the time is 0.4 to 2.2 times the time to fill a basin', test: (v) => { let r; try { r = secondBasin(v); } catch { return false; } return r.x >= 0.4 && r.x <= 2.2 && Math.abs(r.x - 1) >= 0.1; } },
  ],

  stem: 'Two basins of {V} m³ each are full and stand in a row. {M} kg of salt has been mixed into the first one, and the second holds clean water. Now {Q} m³/h of clean water flows into the first basin, on into the second and out of it. Both basins stay full and well mixed.',

  figure: null,
  model: secondBasin,
  live: null,

  items: [
    {
      ask: 'How much salt is in the second basin after {t} hours?',
      pick: 'm2', unit: 'kg', sig: 3,
      distractors: [
        { name: 'firstBasin', value: (v, r) => r.m1 },
        { name: 'leftFirst', value: (v, r) => v.M - r.m1 },
        { name: 'likeOneTank', value: (v, r) => v.M * Math.exp(-r.x) * (1 - Math.exp(-r.x)) },
        { name: 'noOutflow', value: (v, r) => v.M * r.x },
        { name: 'squared', value: (v, r) => v.M * Math.exp(-2 * r.x) },
        { name: 'bothBasins', value: (v, r) => r.m1 + r.m2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m2) >= 0.03 * r.m2,
    },
  ],

  solution: (v, r) => [
    `First basin: dm₁/dt = −(Q/V)m₁, so m₁ = ${v.M}e^−kt with k = ${v.Q}/${v.V} = ${g(v.Q / v.V)} per hour.`,
    `Second basin: dm₂/dt + km₂ = km₁ = ${v.M}ke^−kt. The integrating factor e^kt gives m₂ = ${v.M}kte^−kt.`,
    `kt = ${g(r.x)}. m₂ = ${v.M}(${g(r.x)})e^−${g(r.x)} = ${say(r.m2)} kg. The second basin holds the most salt after V/Q = ${g(r.tm)} h.`,
  ],

  refs: ['Differential equations: first-order linear equations, mixing in series'],

  // Hand-solved: kt = 1.5: 300 e^-1.5 = 66.94.
  reference_instance: { vars: { V: 100, Q: 50, M: 200, t: 3 }, answers: ['66.9'] },

  status: 'verified',
  bank_version: null,
};
