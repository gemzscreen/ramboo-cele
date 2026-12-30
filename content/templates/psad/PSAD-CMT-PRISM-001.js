// PSAD-CMT-PRISM-001 — hollow-block prism: strength on the gross area, corrected strength on the net area, absorption.
// Situation. Original scenario and wording (ROADMAP §3).
import { masonryPrism } from '../../../js/models/masonryPrism.js';
import { figPrism } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-PRISM-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.masonry-testing',
  archetype: 'Hollow-block prism: strength on the gross area, corrected strength on the net area, absorption',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 250, max: 700, step: 10, unit: 'kN' },
    net: { min: 50, max: 70, step: 2, unit: '%' },
    k: { min: 1.07, max: 1.15, step: 0.08, unit: '' },
    Wd: { min: 10, max: 17, step: 0.2, unit: 'kg' },
    Ws: { min: 11, max: 19, step: 0.2, unit: 'kg' },
  },
  constraints: [
    { rule: 'corrected strength from 7 to 18 MPa', test: (v) => { const x = (1000 * v.P * v.k) / (800 * v.net); return x >= 7 && x <= 18; } },
    { rule: 'absorption from 5% to 14%', test: (v) => v.Ws >= 1.05 * v.Wd && v.Ws <= 1.14 * v.Wd },
  ],

  stem: 'An ungrouted prism of hollow concrete blocks, 200 mm thick and 400 mm long, is crushed in a testing machine. The largest load is {P} kN. The net area of the blocks is {net}% of the gross area. For the height-to-thickness ratio of this prism, the strength is multiplied by {k}. One block from the same lot has a mass of {Wd} kg when oven-dry and {Ws} kg after it is soaked for a day.',

  figure: figPrism,
  model: masonryPrism,
  live: null,

  items: [
    {
      ask: 'Determine the compressive stress on the gross area at the largest load.',
      pick: 'fg', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedNetArea', value: (v, r) => r.fn },
        { name: 'multipliedByNetRatio', value: (v, r) => (r.fg * v.net) / 100 },
        { name: 'addedCorrection', value: (v, r) => r.fg * v.k },
        { name: 'usedVoidArea', value: (v, r) => (100 * r.fg) / (100 - v.net) },
      ],
    },
    {
      ask: 'Determine the prism strength on the net area, with the correction.',
      pick: 'fm', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutCorrection', value: (v, r) => r.fn },
        { name: 'dividedByCorrection', value: (v, r) => r.fn / v.k },
        { name: 'usedGrossArea', value: (v, r) => r.fg * v.k },
        { name: 'usedVoidArea', value: (v, r) => (100 * r.fg * v.k) / (100 - v.net) },
        { name: 'usedCorrectionTwice', value: (v, r) => r.fm * v.k },
      ],
    },
    {
      ask: 'Determine the absorption of the block.',
      pick: 'absorption', unit: '%', sig: 3,
      distractors: [
        { name: 'usedSoakedMass', value: (v, r) => (100 * (v.Ws - v.Wd)) / v.Ws },
        { name: 'gaveMassOfWater', value: (v, r) => v.Ws - v.Wd },
        { name: 'gaveRatioOfMasses', value: (v, r) => (100 * v.Wd) / v.Ws },
        { name: 'usedMeanMass', value: (v, r) => (200 * (v.Ws - v.Wd)) / (v.Ws + v.Wd) },
      ],
    },
  ],

  solution: (v, r) => [
    `Gross area: 200(400) = 80,000 mm². Stress: ${v.P}(10³)/80,000 = ${say(r.fg)} MPa.`,
    `Net area: ${v.net / 100}(80,000) = ${g(r.An)} mm². Strength before correction: ${v.P}(10³)/${g(r.An)} = ${g(r.fn)} MPa.`,
    `Corrected: ${v.k}(${g(r.fn)}) = ${say(r.fm)} MPa.`,
    `Absorption: 100(${v.Ws} − ${v.Wd})/${v.Wd} = ${say(r.absorption)}%.`,
  ],

  refs: ['Prism test of masonry: strength on the net area with a height-to-thickness correction', 'Absorption of concrete masonry units, percent of the oven-dry mass'],

  // Hand-solved: 420,000/80,000 = 5.25; /0.52 = 10.096; × 1.15 = 11.61; 1.4/15 = 9.33%.
  reference_instance: { vars: { P: 420, net: 52, k: 1.15, Wd: 15, Ws: 16.4 }, answers: ['5.25', '11.6', '9.33'] },

  status: 'verified',
  bank_version: null,
};
