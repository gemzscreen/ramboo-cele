// MSTE-SAFE-WINDPANEL-001 — panel on a crane rope in the wind: sideways drift.
// Single item. Original scenario and wording (ROADMAP §3).
import { panelInWind } from '../../../js/models/panelInWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-WINDPANEL-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Panel on a crane rope in the wind: sideways drift',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 300, max: 1200, step: 50, unit: 'kg' },
    A: { min: 5, max: 14, step: 1, unit: 'm²' },
    V: { min: 25, max: 36, step: 1, unit: 'km/h' },
    c: { min: 1.1, max: 1.4, step: 0.1, unit: '' },
    L: { min: 8, max: 25, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the rope leans 3 to 25 degrees', test: (v) => { let r; try { r = panelInWind(v); } catch { return false; } return r.a >= 3 && r.a <= 25; } },
  ],

  stem: 'Use g = 9.81 m/s². A crane holds a facade panel at rest. The panel has a mass of {m} kg and an area of {A} m² and hangs on {L} m of rope. A steady wind of {V} km/h blows straight at it. The wind pressure is q = 0.613V² in pascals with V in m/s, and the force on the panel is {c}qA. Leave out the weight of the rope and the wind on it.',

  figure: null,
  model: panelInWind,
  live: null,

  items: [
    {
      ask: 'How far does the wind push the lower end of the rope to the side?',
      pick: 's', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedKmPerHour', value: (v, r) => v.L * Math.sin(Math.atan((r.F * 12.96) / r.W)) },
        { name: 'leftOutCoefficient', value: (v, r) => v.L * Math.sin(Math.atan(r.F / v.c / r.W)) },
        { name: 'usedMassAsWeight', value: (v, r) => v.L * Math.sin(Math.atan(r.F / v.m)) },
        { name: 'gaveDrop', value: (v, r) => v.L - Math.sqrt(v.L * v.L - r.s * r.s) },
        { name: 'usedHalfForce', value: (v, r) => v.L * Math.sin(Math.atan(r.F / 2 / r.W)) },
        { name: 'doubledForce', value: (v, r) => v.L * Math.sin(Math.atan((2 * r.F) / r.W)) },
        { name: 'usedFirstPower', value: (v, r) => v.L * Math.sin(Math.atan((r.F * 3.6) / r.W)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `V = ${v.V}/3.6 = ${g(v.V / 3.6)} m/s, q = 0.613(${g(v.V / 3.6)})² = ${g(r.q)} Pa and F = ${v.c}(${g(r.q)})(${v.A}) = ${g(r.F)} N.`,
    `The weight is ${v.m}(9.81) = ${g(r.W)} N. The rope leans in the direction of the resultant: tan θ = ${g(r.F)}/${g(r.W)}, θ = ${g(r.a)}°.`,
    `Drift: ${v.L} sin ${g(r.a)}° = ${say(r.s)} m. In gusts the panel swings further, so cranes stop lifting large panels at quite low wind speeds.`,
  ],

  refs: ['Construction safety: crane work in the wind', 'Statics: concurrent forces'],

  // Hand-solved: 1.61.
  reference_instance: { vars: { m: 800, A: 8, V: 43.2, c: 1.2, L: 15 }, answers: ['1.61'] },

  status: 'verified',
  bank_version: null,
};
