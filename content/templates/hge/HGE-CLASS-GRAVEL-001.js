// HGE-CLASS-GRAVEL-001 — coarse soil with plastic fines: fines, gravel in the coarse part, plasticity index on the A-line.
// Situation. Original scenario and wording (ROADMAP §3).
import { coarseSoil } from '../../../js/models/coarseSoil.js';
import { figSieveStack } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CLASS-GRAVEL-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.uscs',
  archetype: 'Coarse soil with plastic fines: fines, gravel in the coarse part, plasticity index on the A-line',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Mt: { min: 900, max: 1500, step: 50, unit: 'g' },
    M4: { min: 200, max: 700, step: 10, unit: 'g' },
    M2: { min: 200, max: 700, step: 10, unit: 'g' },
    LL: { min: 30, max: 48, step: 1, unit: '%' },
  },
  constraints: [
    { rule: '14 to 45% of the soil is fines', test: (v) => v.Mt - v.M4 - v.M2 >= 0.14 * v.Mt && v.Mt - v.M4 - v.M2 <= 0.45 * v.Mt },
    { rule: 'gravel and sand clearly differ', test: (v) => Math.abs(v.M4 - v.M2) >= 0.1 * (v.M4 + v.M2) },
  ],

  stem: 'A dry sample of soil with a mass of {Mt} g is washed and shaken through a No. 4 sieve (4.75 mm) and a No. 200 sieve (0.075 mm). The No. 4 sieve retains {M4} g. Another {M2} g passes it and is retained on the No. 200 sieve. The part that passes the No. 40 sieve has a liquid limit of {LL}%. The soil is to be classified in the Unified Soil Classification System, where the A-line is PI = 0.73(LL − 20).',

  figure: figSieveStack,
  model: coarseSoil,
  live: null,

  items: [
    {
      ask: 'Determine the percentage of fines in the soil.',
      pick: 'fines', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveCoarse', value: (v, r) => r.coarse },
        { name: 'gaveSand', value: (v, r) => r.sand },
        { name: 'countedSandAsFines', value: (v, r) => 100 - r.gravel },
        { name: 'tookShareOfCoarse', value: (v, r) => (100 * r.fines) / r.coarse },
        { name: 'gaveGravel', value: (v, r) => r.gravel },
      ],
    },
    {
      ask: 'What percentage of the coarse fraction is gravel?',
      pick: 'share', unit: '%', sig: 3,
      distractors: [
        { name: 'tookWholeSample', value: (v, r) => r.gravel },
        { name: 'gaveSandShare', value: (v, r) => 100 - r.share },
        { name: 'tookSandShareOfSample', value: (v, r) => r.sand },
        { name: 'usedSandAsBase', value: (v, r) => (100 * v.M4) / v.M2 },
        { name: 'leftOutSandFromBase', value: (v, r) => (100 * v.M4) / (v.Mt - v.M2) },
      ],
      valid: (x) => x < 100,
    },
    {
      ask: 'What plasticity index would put the fines exactly on the A-line?',
      pick: 'pA', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutTwenty', value: (v, r) => 0.73 * v.LL },
        { name: 'leftOutSlope', value: (v, r) => v.LL - 20 },
        { name: 'usedULine', value: (v, r) => 0.9 * (v.LL - 8) },
        { name: 'usedPlasticLimit', value: (v, r) => v.LL - r.pA },
        { name: 'usedOtherSlope', value: (v, r) => 0.63 * (v.LL - 20) },
        { name: 'usedLimitOfSilt', value: (v, r) => 7 },
      ],
    },
  ],

  solution: (v, r) => [
    `Fines pass the No. 200 sieve: ${v.Mt} − ${v.M4} − ${v.M2} = ${v.Mt - v.M4 - v.M2} g, or ${say(r.fines)}% of the sample. It is less than half, so the soil is coarse-grained.`,
    `The coarse fraction is ${v.M4} + ${v.M2} = ${v.M4 + v.M2} g. Gravel: ${v.M4}/${v.M4 + v.M2} = ${say(r.share)}% of it, so the first letter is ${r.share > 50 ? 'G' : 'S'}.`,
    `On the A-line: PI = 0.73(${v.LL} − 20) = ${say(r.pA)}%.`,
    `With more than 12% fines, the soil is ${r.share > 50 ? 'GC' : 'SC'} if its plasticity index is on or above the A-line, and ${r.share > 50 ? 'GM' : 'SM'} if it is below the line.`,
  ],

  refs: ['Unified Soil Classification System (ASTM D2487)'],

  // Hand-solved: 200/1000 = 20%; 480/800 = 60%; 0.73(24) = 17.52.
  reference_instance: { vars: { Mt: 1000, M4: 480, M2: 320, LL: 44 }, answers: ['20.0', '60.0', '17.5'] },

  status: 'verified',
  bank_version: null,
};
