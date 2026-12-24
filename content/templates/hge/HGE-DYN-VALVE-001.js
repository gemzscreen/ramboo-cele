// HGE-DYN-VALVE-001 — model of a valve with the same Reynolds number: speed, discharge, pressure drop.
// Situation. Original scenario and wording (ROADMAP §3).
import { valveModel } from '../../../js/models/valveModel.js';
import { figValveModel } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-VALVE-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.similitude',
  archetype: 'Model of a valve with the same Reynolds number: speed, discharge, pressure drop',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 3, max: 8, step: 1, unit: '' },
    V: { min: 1, max: 3.5, step: 0.1, unit: 'm/s' },
    D: { min: 300, max: 900, step: 50, unit: 'mm' },
    a: { min: 5, max: 25, step: 1, unit: 'x10⁻⁶ m²/s' },
    b: { min: 1, max: 1, step: 0.1, unit: 'x10⁻⁶ m²/s' },
    s: { min: 0.8, max: 0.92, step: 0.02, unit: '' },
    p: { min: 5, max: 60, step: 1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the model runs at a speed that a laboratory can reach, and not at the same speed', test: (v) => { let r; try { r = valveModel(v); } catch { return false; } return r.v >= 0.5 && r.v <= 6 && Math.abs(r.v / v.V - 1) >= 0.2; } },
    { rule: 'the pressure drop of the model fits its speed', test: (v) => { let r; try { r = valveModel(v); } catch { return false; } return v.p >= 1 * r.v * r.v && v.p <= 5 * r.v * r.v; } },
  ],

  stem: 'A valve for an oil pipeline is studied with a model that is {n} times smaller. The pipeline has a diameter of {D} mm, and the oil flows at {V} m/s. The oil has a kinematic viscosity of {a} × 10⁻⁶ m²/s and a specific gravity of {s}. The model runs with water, with a kinematic viscosity of {b} × 10⁻⁶ m²/s, at the same Reynolds number.',

  figure: figValveModel,
  model: valveModel,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the water in the model.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutViscosity', value: (v, r) => v.V * v.n },
        { name: 'leftOutScale', value: (v, r) => (v.V * v.b) / v.a },
        { name: 'invertedScale', value: (v, r) => (v.V * v.b) / (v.a * v.n) },
        { name: 'usedFroude', value: (v, r) => v.V / Math.sqrt(v.n) },
        { name: 'invertedViscosity', value: (v, r) => (v.V * v.a) / (v.b * v.n) },
        { name: 'keptSpeed', value: (v, r) => v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.05 * Math.abs(r.v),
    },
    {
      ask: 'Determine the discharge of water that the model needs.',
      pick: 'q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedRealPipe', value: (v, r) => r.q * v.n * v.n },
        { name: 'scaledDiameterOnceOnly', value: (v, r) => r.q * v.n },
        { name: 'usedRealSpeed', value: (v, r) => (r.q * v.V) / r.v },
        { name: 'leftOutQuarter', value: (v, r) => 4 * r.q },
        { name: 'usedRadiusTwice', value: (v, r) => 2 * r.q },
        { name: 'scaledAgain', value: (v, r) => r.q / v.n },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.05 * Math.abs(r.q),
    },
    {
      ask: 'The pressure in the model drops by {p} kPa at the valve. What is the pressure drop at the real valve?',
      pick: 'P', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutGravity', value: (v, r) => r.P / v.s },
        { name: 'usedSpeedRatioOnce', value: (v, r) => (v.p * v.s * v.V) / r.v },
        { name: 'keptPressure', value: (v, r) => v.p },
        { name: 'invertedSpeedRatio', value: (v, r) => v.p * v.s * (r.v / v.V) ** 2 },
        { name: 'onlyUsedGravity', value: (v, r) => v.p * v.s },
        { name: 'multipliedByScale', value: (v, r) => v.p * v.s * v.n },
        { name: 'dividedByGravity', value: (v, r) => r.P / v.s / v.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
  ],

  solution: (v, r) => [
    `Same Reynolds number: v(${v.D}/${v.n})/${v.b} = ${v.V}(${v.D})/${v.a}, so v = ${v.V}(${v.n})(${v.b})/${v.a} = ${say(r.v)} m/s.`,
    `Model pipe: ${g(r.d)} mm. Discharge: (π/4)(${g(r.d / 1000)})²(${g(r.v)})(1000) = ${say(r.q)} L/s.`,
    `With the same Reynolds number the ratio Δp/(ρV²) is the same: Δp = ${v.p}(${v.s})(${v.V}/${g(r.v)})² = ${say(r.P)} kPa.`,
  ],

  refs: ['Hydraulics: dynamic similarity, Reynolds and Euler numbers'],

  // Hand-solved: 2(4)/8 = 1.00; (π/4)(0.1)² = 7.85 L/s; 4(0.9)(4) = 14.4.
  reference_instance: { vars: { n: 4, V: 2, D: 400, a: 8, b: 1, s: 0.9, p: 4 }, answers: ['1.00', '7.85', '14.4'] },

  status: 'verified',
  bank_version: null,
};
