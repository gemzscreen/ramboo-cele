// HGE-SOIL-UNCONF-001 — unconfined compression test with area correction.
// Situation. Original scenario and wording (ROADMAP §3).
import { unconfinedCompression } from '../../../js/models/unconfinedCompression.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-SOIL-UNCONF-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Unconfined compression test on clay: corrected area, compressive and shear strength',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 36, max: 76, step: 2, unit: 'mm' },
    H: { min: 76, max: 152, step: 4, unit: 'mm' },
    dH: { min: 6, max: 24, step: 1, unit: 'mm' },
    P: { min: 80, max: 900, step: 10, unit: 'N' },
  },
  constraints: [
    { rule: 'height 2 to 2.5 times the diameter', test: (v) => v.H >= 2 * v.D && v.H <= 2.5 * v.D },
    { rule: 'strain at failure between 7% and 16%', test: (v) => v.dH / v.H >= 0.07 && v.dH / v.H <= 0.16 },
    { rule: 'unconfined strength between 60 and 300 kPa', test: (v) => { const r = unconfinedCompression(v); return r.qu >= 60 && r.qu <= 300; } },
  ],

  stem: 'A cylinder of saturated clay {D} mm in diameter and {H} mm high, trimmed from a tube sample, is loaded along its axis with nothing holding its sides. '
    + 'It fails under a load of {P} N after shortening by {dH} mm. The volume does not change during the test.',

  figure: null,
  model: unconfinedCompression,
  live: null,

  items: [
    {
      ask: 'Determine the average cross-sectional area of the specimen at failure.',
      pick: 'A', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'gaveTheOriginalArea', value: (v, r) => r.A0 },
        { name: 'multipliedInsteadOfDividing', value: (v, r) => r.A0 * (1 - r.strain) },
        { name: 'appliedTheStrainTwice', value: (v, r) => r.A0 / (1 - r.strain) ** 2 },
        { name: 'usedHalfTheStrain', value: (v, r) => r.A0 / (1 - r.strain / 2) },
        { name: 'appliedStrainToTheDiameterAsWell', value: (v, r) => r.A0 * (1 + r.strain) ** 2 },
      ],
    },
    {
      ask: 'Determine the unconfined compressive strength.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedTheOriginalArea', value: (v, r) => (v.P / r.A0) * 1000 },
        { name: 'gaveTheShearStrength', value: (v, r) => r.cu },
        { name: 'usedTheReducedArea', value: (v, r) => (v.P / (r.A0 * (1 - r.strain))) * 1000 },
        { name: 'doubledTheStrength', value: (v, r) => 2 * r.qu },
        { name: 'appliedTheStrainTwice', value: (v, r) => r.qu * (1 - r.strain) },
      ],
    },
    {
      ask: 'Determine the undrained shear strength of the clay.',
      pick: 'cu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTheCompressiveStrength', value: (v, r) => r.qu },
        { name: 'usedTheOriginalArea', value: (v, r) => (v.P / r.A0) * 500 },
        { name: 'tookOneThird', value: (v, r) => r.qu / 3 },
        { name: 'tookOneQuarter', value: (v, r) => r.qu / 4 },
        { name: 'usedTheReducedArea', value: (v, r) => (v.P / (r.A0 * (1 - r.strain))) * 500 },
      ],
    },
  ],

  solution: (v, r) => [
    `Original area: A<sub>0</sub> = π(${v.D})²/4 = ${g(r.A0)} mm². Axial strain at failure: ε = ${v.dH}/${v.H} = ${g(r.strain)}.`,
    `The volume is constant, so the specimen grows wider as it shortens: A = A<sub>0</sub>/(1 − ε) = ${g(r.A0)}/(1 − ${g(r.strain)}) = ${say(r.A)} mm².`,
    `Unconfined compressive strength: q<sub>u</sub> = P/A = ${v.P}/${g(r.A)} = ${g(r.qu / 1000)} MPa = ${f(r.qu)} kPa.`,
    `The Mohr circle starts at zero, because the sides carry no stress, and has a diameter of q<sub>u</sub>. For saturated clay without drainage φ = 0, so c<sub>u</sub> = q<sub>u</sub>/2 = ${f(r.cu)} kPa.`,
  ],

  refs: ['Corrected area at constant volume: A = A0/(1 − ε)', 'Unconfined compression, φ = 0: cu = qu/2'],

  // Hand-solved: A0 = 1963.5; strain 0.1; A = 2181.7; qu = 240/2181.7 = 0.11001 MPa; cu = 55.0 kPa.
  reference_instance: { vars: { D: 50, H: 100, dH: 10, P: 240 }, answers: ['2180', '110', '55.0'] },

  status: 'verified',
  bank_version: null,
};
