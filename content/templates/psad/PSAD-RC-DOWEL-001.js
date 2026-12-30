// PSAD-RC-DOWEL-001 — column bars in compression: development into the footing, lap splice, depth of the footing.
// Situation. Original scenario and wording (ROADMAP §3).
import { columnDowels } from '../../../js/models/columnDowels.js';
import { figDowelFooting } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-DOWEL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.development-splices',
  archetype: 'Column bars in compression: development into the footing, lap splice, depth of the footing',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    db: { min: 16, max: 32, step: 4, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    fy: { min: 275, max: 415, step: 140, unit: 'MPa' },
    dm: { min: 12, max: 25, step: 1, unit: 'mm' },
    cc: { min: 75, max: 75, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'bars of the mat are sold in this size', test: (v) => [12, 16, 20, 25].includes(v.dm) },
    { rule: 'column bars are sold in this size', test: (v) => [16, 20, 28, 32].includes(v.db) },
  ],

  stem: 'A column carries compression only. Its {db} mm vertical bars run down into the footing and end in 90° bends that rest on the bottom mat of the footing. The mat has {dm} mm bars in both directions, with {cc} mm of concrete cover below. Use f′<sub>c</sub> = {fc} MPa of normal-weight concrete and f<sub>y</sub> = {fy} MPa. In NSCP 2015 the development length in compression is the larger of 0.24f<sub>y</sub>d<sub>b</sub>/√f′<sub>c</sub> and 0.043f<sub>y</sub>d<sub>b</sub>, but at least 200 mm. No reduction is taken for ties or extra steel.',

  figure: figDowelFooting,
  model: columnDowels,
  live: null,

  items: [
    {
      ask: 'Determine the development length of the column bars in compression.',
      pick: 'ldc', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookSmallerFormula', value: (v, r) => r.b },
        { name: 'usedTensionFormula', value: (v, r) => (v.fy * v.db) / ((v.db <= 20 ? 2.1 : 1.7) * Math.sqrt(v.fc)) },
        { name: 'usedHookFormula', value: (v, r) => (0.24 * v.fy * v.db * 0.7) / Math.sqrt(v.fc) },
        { name: 'gaveLapSplice', value: (v, r) => r.lap },
        { name: 'reducedForTies', value: (v, r) => 0.75 * r.ldc },
        { name: 'addedThirtyPercent', value: (v, r) => 1.3 * r.ldc },
      ],
      valid: (x) => x > 150,
    },
    {
      ask: 'Above the footing the bars are spliced by lapping. Determine the length of the lap in compression, 0.071f<sub>y</sub>d<sub>b</sub> but at least 300 mm.',
      pick: 'lap', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedDevelopmentLength', value: (v, r) => r.ldc },
        { name: 'usedClassB', value: (v, r) => 1.3 * r.ldc },
        { name: 'addedThirtyPercent', value: (v, r) => 1.3 * r.lap },
        { name: 'usedLeastValue', value: (v, r) => 300 },
        { name: 'usedOtherCoefficient', value: (v, r) => 0.043 * v.fy * v.db },
        { name: 'reducedForSpirals', value: (v, r) => 0.75 * r.lap },
      ],
    },
    {
      ask: 'The bend does not count for compression. Its inside diameter is 6d<sub>b</sub> for bars up to 25 mm and 8d<sub>b</sub> for larger bars. Determine the least total depth of the footing for these bars.',
      pick: 'T', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutBend', value: (v, r) => r.T - r.bend * v.db },
        { name: 'leftOutMat', value: (v, r) => r.T - 2 * v.dm },
        { name: 'countedOneMatLayer', value: (v, r) => r.T - v.dm },
        { name: 'leftOutCover', value: (v, r) => r.T - v.cc },
        { name: 'gaveDepthToMatOnly', value: (v, r) => r.ldc + r.bend * v.db },
        { name: 'usedLapSplice', value: (v, r) => r.T - r.ldc + r.lap },
        { name: 'countedCoverTwice', value: (v, r) => r.T + v.cc },
      ],
    },
  ],

  solution: (v, r) => [
    `0.24(${v.fy})(${v.db})/√${v.fc} = ${g(r.a)} mm. 0.043(${v.fy})(${v.db}) = ${g(r.b)} mm.`,
    `The larger governs: ℓ<sub>dc</sub> = ${say(r.ldc)} mm.`,
    `Lap in compression: 0.071(${v.fy})(${v.db}) = ${say(r.lap)} mm.`,
    `The bend takes its inside radius and the bar itself: ${r.bend - 1}d<sub>b</sub> + d<sub>b</sub> = ${r.bend}(${v.db}) = ${r.bend * v.db} mm. Depth: ${g(r.ldc)} + ${r.bend * v.db} + 2(${v.dm}) + ${v.cc} = ${say(r.T)} mm. In practice the depth is rounded up to the next 25 or 50 mm, and shear must be checked too.`,
  ],

  refs: ['NSCP 2015 Sections 425.3.1, 425.4.9 and 425.5.5: bends, development length and lap splices in compression'],

  // Hand-solved: 0.24(415)(20)/5 = 398; 0.071(415)(20) = 589; 398.4 + 80 + 32 + 75 = 585.
  reference_instance: { vars: { db: 20, fc: 25, fy: 415, dm: 16, cc: 75 }, answers: ['398', '589', '585'] },

  status: 'verified',
  bank_version: null,
};
