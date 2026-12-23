// HGE-DYN-REYNOLDS-001 — oil pipe tested with a water model at one Reynolds number: velocity, flow, pressure drop.
// Situation. Original scenario and wording (ROADMAP §3).
import { reynoldsPipe } from '../../../js/models/reynoldsPipe.js';
import { figPipeModel } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-REYNOLDS-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.similitude',
  archetype: 'Oil pipe tested with a water model at one Reynolds number: velocity, flow, pressure drop',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D1: { min: 400, max: 900, step: 50, unit: 'mm' },
    V1: { min: 1, max: 2.5, step: 0.25, unit: 'm/s' },
    n1: { min: 5, max: 25, step: 5, unit: '' },
    s: { min: 0.82, max: 0.92, step: 0.02, unit: '' },
    D2: { min: 75, max: 150, step: 25, unit: 'mm' },
    dp: { min: 0.5, max: 20, step: 0.5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the model water runs at 0.5 to 4 m/s and not at the speed of the oil', test: (v) => { let r; try { r = reynoldsPipe(v); } catch { return false; } return r.V2 >= 0.5 && r.V2 <= 4 && Math.abs(r.V2 / v.V1 - 1) >= 0.1; } },
    { rule: 'the model is 8 to 30 m long, by the friction of a smooth pipe', test: (v) => { const u = (v.V1 * v.D1) / (v.D2 * v.n1); const f = 0.316 / (u * v.D2 * 1000) ** 0.25; const len = (2 * v.dp * v.D2) / (1000 * u * u * f); return len >= 8 && len <= 30; } },
    { rule: 'the pressure drops are possible', test: (v) => { let r; try { r = reynoldsPipe(v); } catch { return false; } return r.dp1 >= 0.5 && r.dp1 <= 60; } },
  ],

  stem: 'A smooth pipe {D1} mm in diameter will carry oil at {V1} m/s. The oil has a kinematic viscosity of {n1} × 10⁻⁶ m²/s and a specific gravity of {s}. A smooth model of the pipe, to scale in all its lengths and {D2} mm in diameter, is tested with water of 1.0 × 10⁻⁶ m²/s at the same Reynolds number.',

  figure: figPipeModel,
  model: reynoldsPipe,
  live: null,

  items: [
    {
      ask: 'Determine the velocity of the water in the model.',
      pick: 'V2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedFroude', value: (v, r) => v.V1 * Math.sqrt(v.D2 / v.D1) },
        { name: 'leftOutViscosity', value: (v, r) => (v.V1 * v.D1) / v.D2 },
        { name: 'leftOutScale', value: (v, r) => v.V1 / v.n1 },
        { name: 'invertedScale', value: (v, r) => (v.V1 * v.D2 * v.n1) / v.D1 },
        { name: 'keptVelocity', value: (v, r) => v.V1 },
      ],
    },
    {
      ask: 'Determine the flow of water needed for the test.',
      pick: 'Q2', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedOilVelocity', value: (v, r) => (Math.PI * v.D2 ** 2 * v.V1) / 4000 },
        { name: 'leftOutQuarter', value: (v, r) => 4 * r.Q2 },
        { name: 'usedSquareArea', value: (v, r) => (v.D2 ** 2 * r.V2) / 1000 },
        { name: 'usedRadiusTwice', value: (v, r) => r.Q2 / 4 },
      ],
    },
    {
      ask: 'The pressure drops by {dp} kPa along the model. Determine the drop along the oil pipe.',
      pick: 'dp1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDensity', value: (v, r) => r.dp1 / v.s },
        { name: 'usedPlainVelocities', value: (v, r) => (v.dp * v.s * v.V1) / r.V2 },
        { name: 'inverted', value: (v, r) => (v.dp * r.V2 ** 2) / (v.s * v.V1 ** 2) },
        { name: 'usedScaleOfLengths', value: (v, r) => (v.dp * v.D1) / v.D2 },
        { name: 'keptDrop', value: (v, r) => v.dp * v.s },
      ],
    },
  ],

  solution: (v, r) => [
    `Same Reynolds number: V<sub>m</sub>(${v.D2})/1.0 = ${v.V1}(${v.D1})/${v.n1}, so V<sub>m</sub> = ${say(r.V2)} m/s.`,
    `Q = (π/4)(${v.D2 / 1000})²(${g(r.V2)})(1000) = ${say(r.Q2)} L/s.`,
    `At one Reynolds number, smooth pipes to scale have the same Δp/(ρV²).`,
    `Δp = ${v.dp}(${v.s})(${v.V1}/${g(r.V2)})² = ${say(r.dp1)} kPa.`,
  ],

  refs: ['Dimensional analysis: Reynolds similarity and the pressure coefficient'],

  // Hand-solved: 2(600)/[100(10)] = 1.2; 7.854(1.2) = 9.42; 3(0.86)(2/1.2)² = 7.17.
  reference_instance: { vars: { D1: 600, V1: 2, n1: 10, s: 0.86, D2: 100, dp: 3 }, answers: ['1.20', '9.42', '7.17'] },

  status: 'verified',
  bank_version: null,
};
