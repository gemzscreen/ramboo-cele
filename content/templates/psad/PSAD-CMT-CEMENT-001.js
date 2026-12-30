// PSAD-CMT-CEMENT-001 — cement tests: density in a flask, mean strength of three cubes, spread of the results.
// Situation. Original scenario and wording (ROADMAP §3).
import { cementTests } from '../../../js/models/cementTests.js';
import { figCementTests } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-CEMENT-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.aggregate-cement-testing',
  archetype: 'Cement tests: density in a flask, mean strength of three cubes, spread of the results',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V1: { min: 0.2, max: 0.9, step: 0.1, unit: 'mL' },
    V2: { min: 20.6, max: 22, step: 0.1, unit: 'mL' },
    P1: { min: 50, max: 90, step: 1, unit: 'kN' },
    P2: { min: 50, max: 90, step: 1, unit: 'kN' },
    P3: { min: 50, max: 90, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'density from 2.95 to 3.2 g/mL', test: (v) => { const x = 64 / (v.V2 - v.V1); return x >= 2.95 && x <= 3.2; } },
    { rule: 'spread from 3% to 8.7% of the mean, the limit of the test standard', test: (v) => { const x = cementTests(v).range; return x >= 3 && x <= 8.7; } },
    { rule: 'no two loads are equal, and the middle one is off the mean', test: (v) => { const p = [v.P1, v.P2, v.P3].sort((a, b) => a - b); return p[0] < p[1] && p[1] < p[2] && Math.abs((3 * p[1]) / (p[0] + p[1] + p[2]) - 1) >= 0.012; } },
  ],

  stem: 'A sample of 64 g of cement is put in a Le Chatelier flask that holds kerosene. The reading of the flask goes from {V1} mL to {V2} mL. Mortar made with the same cement is cast in three cubes, 50 mm on each edge. At 28 days they crush at {P1} kN, {P2} kN and {P3} kN.',

  figure: figCementTests,
  model: cementTests,
  live: null,

  items: [
    {
      ask: 'Determine the density of the cement.',
      pick: 'density', unit: 'g/mL', sig: 3,
      distractors: [
        { name: 'usedSecondReading', value: (v, r) => 64 / v.V2 },
        { name: 'invertedTheRatio', value: (v, r) => (v.V2 - v.V1) / 64 },
        { name: 'addedReadings', value: (v, r) => 64 / (v.V1 + v.V2) },
        { name: 'subtractedVolumeFromMass', value: (v, r) => (64 - (v.V2 - v.V1)) / (v.V2 - v.V1) },
        { name: 'usedHundredGrams', value: (v, r) => 100 / (v.V2 - v.V1) },
      ],
    },
    {
      ask: 'Determine the mean compressive strength of the mortar.',
      pick: 'mean', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveHighest', value: (v, r) => r.high },
        { name: 'gaveLowest', value: (v, r) => r.low },
        { name: 'addedCubes', value: (v, r) => 3 * r.mean },
        { name: 'usedCylinderArea', value: (v, r) => (4 * r.mean) / Math.PI },
        { name: 'usedHundredSquare', value: (v, r) => r.mean / 4 },
        { name: 'usedHalfSum', value: (v, r) => 1.5 * r.mean },
      ],
    },
    {
      ask: 'Determine the range of the three strengths, in percent of the mean.',
      pick: 'range', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveRangeInMPa', value: (v, r) => r.spread },
        { name: 'usedHalfRange', value: (v, r) => r.range / 2 },
        { name: 'usedHighestOverMean', value: (v, r) => 100 * (r.high / r.mean - 1) },
        { name: 'usedLowestUnderMean', value: (v, r) => 100 * (1 - r.low / r.mean) },
        { name: 'doubledRange', value: (v, r) => 2 * r.range },
      ],
    },
  ],

  solution: (v, r) => [
    `Volume of the cement: ${v.V2} − ${v.V1} = ${g(v.V2 - v.V1)} mL. Density: 64/${g(v.V2 - v.V1)} = ${say(r.density)} g/mL.`,
    `Mean load: (${v.P1} + ${v.P2} + ${v.P3})/3 = ${g(2.5 * r.mean)} kN. Mean strength: ${g(2.5 * r.mean)}(10³)/50² = ${say(r.mean)} MPa.`,
    `Range: the strengths go from ${g(r.low)} to ${g(r.high)} MPa, a difference of ${g(r.spread)} MPa. In percent of the mean: 100(${g(r.spread)})/${g(r.mean)} = ${say(r.range)}%.`,
  ],

  refs: ['Density of cement by a Le Chatelier flask: mass over displaced volume', 'Compressive strength of 50 mm mortar cubes'],

  // Hand-solved: 64/20.8 = 3.077; (70 + 75 + 71)/3 = 72 kN, 28.8 MPa; 5/72 = 6.944%.
  reference_instance: { vars: { V1: 0.4, V2: 21.2, P1: 70, P2: 75, P3: 71 }, answers: ['3.08', '28.8', '6.94'] },

  status: 'verified',
  bank_version: null,
};
