// HGE-FLOW-PITOT-001 — pitot tube in a water pipe: velocity on the axis, discharge, reading for another discharge.
// Situation. Original scenario and wording (ROADMAP §3).
import { pitotPipe } from '../../../js/models/pitotPipe.js';
import { figPitotPipe } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-PITOT-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Pitot tube in a water pipe: velocity on the axis, discharge, reading for another discharge',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 20, max: 80, step: 5, unit: 'mm' },
    D: { min: 200, max: 400, step: 50, unit: 'mm' },
    k: { min: 0.8, max: 0.86, step: 0.02, unit: '' },
    Q2: { min: 80, max: 400, step: 10, unit: 'L/s' },
  },
  constraints: [
    { rule: 'the second flow is 1.2 to 1.7 times the first', test: (v) => { let r; try { r = pitotPipe(v); } catch { return false; } return v.Q2 >= 1.2 * r.Q && v.Q2 <= 1.7 * r.Q; } },
  ],

  stem: 'A Pitot-static tube points upstream on the axis of a water pipe with an inside diameter of {D} mm. The opening at its nose and the small holes in its side are joined to the two legs of a U-tube with mercury (specific gravity 13.6) under water, and the mercury levels differ by {r} mm. The coefficient of the tube is 1.0. The mean velocity in the pipe is {k} times the velocity on the axis.',

  figure: figPitotPipe,
  model: pitotPipe,
  live: null,

  items: [
    {
      ask: 'Determine the velocity on the axis of the pipe.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedWholeMercury', value: (v, r) => r.V * Math.sqrt(13.6 / 12.6) },
        { name: 'usedWaterReading', value: (v, r) => Math.sqrt((19.62 * v.r) / 1000) },
        { name: 'leftOutTwo', value: (v, r) => r.V / Math.SQRT2 },
        { name: 'gaveMean', value: (v, r) => r.V * v.k },
        { name: 'addedOne', value: (v, r) => r.V * Math.sqrt(14.6 / 12.6) },
        { name: 'dividedByFactor', value: (v, r) => r.V / v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Determine the discharge.',
      pick: 'Q', unit: 'L/s', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.Q / v.k },
        { name: 'usedHalf', value: (v, r) => (0.5 * r.Q) / v.k },
        { name: 'dividedByFactor', value: (v, r) => r.Q / v.k / v.k },
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.Q },
        { name: 'usedSquarePipe', value: (v, r) => (4 * r.Q) / Math.PI },
        { name: 'factorTwice', value: (v, r) => r.Q * v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.05 * Math.abs(r.Q),
    },
    {
      ask: 'Determine the reading of the gauge when the pipe carries {Q2} L/s.',
      pick: 'r2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedLinear', value: (v, r) => (v.r * v.Q2) / r.Q },
        { name: 'usedSquareRoot', value: (v, r) => v.r * Math.sqrt(v.Q2 / r.Q) },
        { name: 'leftOutFactor', value: (v, r) => r.r2 * v.k * v.k },
        { name: 'usedWholeMercury', value: (v, r) => (r.r2 * 12.6) / 13.6 },
        { name: 'invertedRatio', value: (v, r) => v.r * (r.Q / v.Q2) ** 2 },
        { name: 'usedCube', value: (v, r) => v.r * (v.Q2 / r.Q) ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r2) >= 0.04 * r.r2,
    },
  ],

  solution: (v, r) => [
    `Water stands over the mercury in both legs, so ${v.r} mm of mercury equals ${v.r / 1000}(13.6 − 1) = ${g(0.0126 * v.r)} m of water. V = √(2 × 9.81 × ${g(0.0126 * v.r)}) = ${say(r.V)} m/s.`,
    `Mean velocity: ${v.k}(${g(r.V)}) = ${g(v.k * r.V)} m/s. Q = ${g(v.k * r.V)}(${g(r.A)}) = ${g(r.Q / 1000)} m³/s = ${say(r.Q)} L/s.`,
    `The reading grows with the square of the discharge: ${v.r}(${v.Q2}/${g(r.Q)})² = ${say(r.r2)} mm.`,
  ],

  refs: ['Hydraulics: Pitot tube, velocity distribution in a pipe'],

  // Hand-solved: 3.14; 182; 75.3.
  reference_instance: { vars: { r: 40, D: 300, k: 0.82, Q2: 260 }, answers: ['3.14', '182', '81.4'] },

  status: 'verified',
  bank_version: null,
};
