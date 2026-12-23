// HGE-DYN-BEND-001 — reducing bend of 90 degrees: outlet pressure and force of the water.
// Situation. Original scenario and wording (ROADMAP §3).
import { reducingBend } from '../../../js/models/reducingBend.js';
import { figPipeBend } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-BEND-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Reducing bend of 90 degrees: outlet pressure and force of the water',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D1: { min: 250, max: 400, step: 50, unit: 'mm' },
    D2: { min: 150, max: 300, step: 50, unit: 'mm' },
    Q: { min: 80, max: 300, step: 10, unit: 'L/s' },
    p1: { min: 120, max: 300, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the outlet is 50 or 100 mm narrower', test: (v) => v.D1 - v.D2 >= 50 && v.D1 - v.D2 <= 100 },
    { rule: 'the outlet velocity is 3 to 8 m/s', test: (v) => { let r; try { r = reducingBend(v); } catch { return false; } return r.V2 >= 3 && r.V2 <= 8; } },
    { rule: 'the pressure falls by at least 3%', test: (v) => { let r; try { r = reducingBend(v); } catch { return false; } return r.p2 <= 0.97 * v.p1; } },
  ],

  stem: 'A pipe bend turns a flow of fresh water through 90° in a level plane and narrows from {D1} mm to {D2} mm in diameter. The discharge is {Q} L/s and the gauge pressure at the inlet is {p1} kPa. Neglect the head lost in the bend.',

  figure: figPipeBend,
  model: reducingBend,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at the outlet.',
      pick: 'p2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedVelocityTerm', value: (v, r) => 2 * v.p1 - r.p2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.p2 - v.p1 },
        { name: 'tookInletPressure', value: (v, r) => v.p1 },
        { name: 'leftOutInletVelocity', value: (v, r) => v.p1 - r.V2 ** 2 / 2 },
        { name: 'usedAreaRatio', value: (v, r) => (v.p1 * r.A2) / r.A1 },
      ],
    },
    {
      ask: 'Determine the force of the water on the bend in the direction of the incoming flow.',
      pick: 'Fx', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPressure', value: (v, r) => (v.Q * r.V1) / 1000 },
        { name: 'leftOutMomentum', value: (v, r) => v.p1 * r.A1 },
        { name: 'subtractedMomentum', value: (v, r) => v.p1 * r.A1 - (v.Q * r.V1) / 1000 },
        { name: 'usedOutletSide', value: (v, r) => r.Fy },
        { name: 'addedBothSides', value: (v, r) => r.Fx + r.Fy },
      ],
    },
    {
      ask: 'Determine the resultant force of the water on the bend.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'addedForces', value: (v, r) => r.Fx + r.Fy },
        { name: 'usedInletForceTwice', value: (v, r) => Math.SQRT2 * r.Fx },
        { name: 'leftOutPressure', value: (v, r) => ((v.Q / 1000) * Math.hypot(r.V1, r.V2)) },
        { name: 'subtractedForces', value: (v, r) => r.Fx - r.Fy },
        { name: 'usedInletPressureTwice', value: (v, r) => Math.hypot(r.Fx, v.p1 * r.A2 + (v.Q * r.V2) / 1000) },
      ],
    },
  ],

  solution: (v, r) => [
    `V₁ = ${g(v.Q / 1000)}/${g(r.A1)} = ${g(r.V1)} m/s and V₂ = ${g(v.Q / 1000)}/${g(r.A2)} = ${g(r.V2)} m/s.`,
    `Energy, with ρ = 1 in units of Mg/m³: p₂ = ${v.p1} + (${g(r.V1)}² − ${g(r.V2)}²)/2 = ${say(r.p2)} kPa.`,
    `Along the incoming flow the water loses all its momentum: F<sub>x</sub> = p₁A₁ + ρQV₁ = ${v.p1}(${g(r.A1)}) + ${g(v.Q / 1000)}(${g(r.V1)}) = ${say(r.Fx)} kN.`,
    `Across it, against the outflow: F<sub>y</sub> = p₂A₂ + ρQV₂ = ${g(r.p2)}(${g(r.A2)}) + ${g(v.Q / 1000)}(${g(r.V2)}) = ${g(r.Fy)} kN.`,
    `R = √(${g(r.Fx)}² + ${g(r.Fy)}²) = ${say(r.R)} kN. An anchor block has to resist this force.`,
  ],

  refs: ['Momentum equation for steady flow', 'Energy equation without losses'],

  // Hand-solved: V 2.1221, 4.7746; p₂ 170.85; 12.7235 + 0.3183 = 13.042; 5.3675 + 0.7162 = 6.0837; R 14.39.
  reference_instance: { vars: { D1: 300, D2: 200, Q: 150, p1: 180 }, answers: ['171', '13.0', '14.4'] },

  status: 'verified',
  bank_version: null,
};
