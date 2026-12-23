// HGE-FLOW-VENTURI-001 — horizontal Venturi meter: pressure head, throat velocity, discharge.
// Situation. Original scenario and wording (ROADMAP §3).
import { venturiMeter } from '../../../js/models/venturiMeter.js';
import { figVenturi } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-VENTURI-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Horizontal Venturi meter: pressure head, throat velocity, discharge',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D1: { min: 150, max: 350, step: 50, unit: 'mm' },
    D2: { min: 60, max: 200, step: 10, unit: 'mm' },
    dp: { min: 10, max: 80, step: 2, unit: 'kPa' },
    C: { min: 0.95, max: 0.99, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'throat 0.4 to 0.7 of the pipe', test: (v) => v.D2 >= 0.4 * v.D1 && v.D2 <= 0.7 * v.D1 },
    { rule: 'throat velocity up to 12 m/s', test: (v) => v.D2 < v.D1 && venturiMeter(v).V2 <= 12 },
  ],

  stem: 'A horizontal Venturi meter measures the flow of water in a pipe {D1} mm in diameter. Its throat is {D2} mm in diameter. The pressure at the throat is {dp} kPa lower than in the pipe. The discharge coefficient of the meter is {C}.',

  figure: figVenturi,
  model: venturiMeter,
  live: null,

  items: [
    {
      ask: 'Express the drop in pressure as a head of water.',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutGravity', value: (v, r) => v.dp },
        { name: 'usedMercury', value: (v, r) => r.h / 13.6 },
        { name: 'multipliedByGravity', value: (v, r) => 9.81 * v.dp },
        { name: 'usedHalfHead', value: (v, r) => r.h / 2 },
        { name: 'usedWaterOverMercury', value: (v, r) => 12.6 * r.h },
      ],
    },
    {
      ask: 'Determine the velocity at the throat if no energy is lost.',
      pick: 'V2', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutPipeVelocity', value: (v, r) => Math.sqrt(2 * v.dp) },
        { name: 'gavePipeVelocity', value: (v, r) => r.V2 * r.beta ** 2 },
        { name: 'usedSquareOfRatio', value: (v, r) => Math.sqrt((2 * v.dp) / (1 - r.beta ** 2)) },
        { name: 'leftOutTwo', value: (v, r) => r.V2 / Math.SQRT2 },
        { name: 'addedPipeVelocity', value: (v, r) => r.V2 * (1 + r.beta ** 2) },
      ],
    },
    {
      ask: 'Determine the actual discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'usedPipeArea', value: (v, r) => (r.Q * v.D1 ** 2) / v.D2 ** 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => 4 * r.Q },
        { name: 'usedPipeVelocityAtThroat', value: (v, r) => r.Q * r.beta ** 2 },
        { name: 'usedSquareOfRatio', value: (v, r) => 1000 * v.C * r.A2 * Math.sqrt((2 * v.dp) / (1 - r.beta ** 2)) },
        { name: 'leftOutPiOverFour', value: (v, r) => (r.Q * 4) / Math.PI },
      ],
    },
  ],

  solution: (v, r) => [
    `Pressure head: h = Δp/γ = ${v.dp}/9.81 = ${say(r.h)} m.`,
    `Continuity: V₁ = V₂(${v.D2}/${v.D1})² = ${g(r.beta ** 2)}V₂. Energy: (V₂² − V₁²)/2g = h.`,
    `Throat velocity: V₂ = √[2(9.81)(${g(r.h)})/(1 − ${g(r.beta)}⁴)] = ${say(r.V2)} m/s.`,
    `Discharge: Q = CA₂V₂ = ${v.C}(π/4)(${v.D2 / 1000})²(${g(r.V2)}) = ${g(r.Q / 1000)} m³/s, or ${formatSig(r.Q, 3)} L/s.`,
  ],

  refs: ['Bernoulli equation and continuity for a Venturi meter'],

  // Hand-solved: 28/9.81 = 2.854; √(56/0.9375) = 7.729; 0.98(0.0078540)(7.729) = 0.05949.
  reference_instance: { vars: { D1: 200, D2: 100, dp: 28, C: 0.98 }, answers: ['2.85', '7.73', '59.5'] },

  status: 'verified',
  bank_version: null,
};
