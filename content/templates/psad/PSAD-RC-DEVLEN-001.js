// PSAD-RC-DEVLEN-001 — top bars in tension: confinement term, development length, Class B lap splice.
// Situation. Original scenario and wording (ROADMAP §3).
import { developmentLength } from '../../../js/models/developmentLength.js';
import { figBarSpacing } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-RC-DEVLEN-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.development-splices',
  archetype: 'Top bars in tension: confinement term, development length, Class B lap splice',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    db: { min: 25, max: 28, step: 3, unit: 'mm' },
    cover: { min: 65, max: 80, step: 5, unit: 'mm' },
    spacing: { min: 80, max: 140, step: 5, unit: 'mm' },
    fc: { min: 21, max: 35, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the confinement term is below its limit of 2.5', test: (v) => developmentLength(v).ratio <= 2.45 },
    { rule: 'cover and half the spacing differ', test: (v) => Math.abs(v.cover - v.spacing / 2) >= 5 },
  ],

  stem: 'The top bars of a reinforced concrete beam are {db} mm Grade 420 deformed bars, uncoated, with more than 300 mm of fresh concrete cast below them. They are {spacing} mm apart, center to center, and the center of each outer bar is {cover} mm from the nearest concrete face. The concrete is normal weight with a strength of {fc} MPa. Use the general equation of NSCP 2015, ℓ<sub>d</sub> = f<sub>y</sub>ψ<sub>t</sub>ψ<sub>e</sub>ψ<sub>s</sub>d<sub>b</sub>/(1.1λ(√f′<sub>c</sub>)[(c<sub>b</sub> + K<sub>tr</sub>)/d<sub>b</sub>]), with K<sub>tr</sub> = 0 and ψ<sub>t</sub> = 1.3 for top bars.',

  figure: figBarSpacing,
  model: developmentLength,
  live: null,

  items: [
    {
      ask: 'Determine the confinement term (c<sub>b</sub> + K<sub>tr</sub>)/d<sub>b</sub>.',
      pick: 'ratio', unit: '', sig: 3,
      distractors: [
        { name: 'usedTheOtherDistance', value: (v, r) => Math.max(v.cover, v.spacing / 2) / v.db },
        { name: 'usedFullSpacing', value: (v, r) => v.spacing / v.db },
        { name: 'subtractedBarRadius', value: (v, r) => (r.cb - v.db / 2) / v.db },
        { name: 'usedClearSpacing', value: (v, r) => (v.spacing - v.db) / v.db },
        { name: 'usedTheLimit', value: (v, r) => 2.5 },
      ],
    },
    {
      ask: 'Determine the required development length in tension.',
      pick: 'ld', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutTopBarFactor', value: (v, r) => r.ld / 1.3 },
        { name: 'leftOutConfinementTerm', value: (v, r) => r.ld * r.ratio },
        { name: 'usedTheLimit', value: (v, r) => (r.ld * r.ratio) / 2.5 },
        { name: 'usedSmallBarFactor', value: (v, r) => 0.8 * r.ld },
        { name: 'usedTheOtherDistance', value: (v, r) => (r.ld * r.cb) / Math.max(v.cover, v.spacing / 2) },
      ],
    },
    {
      ask: 'Determine the length of a Class B tension lap splice of these bars.',
      pick: 'lap', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedClassA', value: (v, r) => r.ld },
        { name: 'appliedFactorTwice', value: (v, r) => 1.3 * r.lap },
        { name: 'usedFortyDiameters', value: (v, r) => 40 * v.db },
        { name: 'leftOutConfinementTerm', value: (v, r) => r.lap * r.ratio },
      ],
    },
  ],

  solution: (v, r) => [
    `c<sub>b</sub> is the smaller of the distance to the face, ${v.cover} mm, and half the spacing, ${g(v.spacing / 2)} mm: c<sub>b</sub> = ${g(r.cb)} mm. The term is ${g(r.cb)}/${v.db} = ${f(r.ratio)}, below the limit of 2.5.`,
    `Factors: 1.3 for top bars, 1.0 for uncoated bars, 1.0 for bars larger than 20 mm, λ = 1.0.`,
    `Development length: 420(1.3)(1.0)(1.0)(${v.db})/[1.1(1.0)(√${v.fc})(${g(r.ratio)})] = ${f(r.ld)} mm, above the least of 300 mm.`,
    `A Class B splice is 1.3 times as long: 1.3(${g(r.ld)}) = ${f(r.lap)} mm.`,
  ],

  refs: ['NSCP 2015 Sections 425.4.2.3 and 425.4.2.4 — development of deformed bars in tension', 'NSCP 2015 Section 425.5.2.1 — lap splices in tension'],

  // Hand-solved: cb = 55, 55/25 = 2.20; ld = 420(1.3)(25)/(1.1 × 5.2915 × 2.2) = 1066; 1.3 ld = 1386.
  reference_instance: { vars: { db: 25, cover: 65, spacing: 110, fc: 28 }, answers: ['2.20', '1070', '1390'] },

  status: 'verified',
  bank_version: null,
};
