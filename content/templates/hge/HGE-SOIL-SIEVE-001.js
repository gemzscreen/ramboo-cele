// HGE-SOIL-SIEVE-001 — sieve analysis: percent passing, percent of sand, D30 from the semilog curve.
// Situation. Original scenario and wording (ROADMAP §3).
import { sieveCurve } from '../../../js/models/sieveCurve.js';
import { figSieves } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SIEVE-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.grain-size',
  archetype: 'Sieve analysis: percent passing, percent of sand, D30 from the semilog curve',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m4: { min: 20, max: 80, step: 5, unit: 'g' },
    m10: { min: 40, max: 110, step: 5, unit: 'g' },
    m40: { min: 90, max: 180, step: 5, unit: 'g' },
    m100: { min: 90, max: 170, step: 5, unit: 'g' },
    m200: { min: 25, max: 70, step: 5, unit: 'g' },
  },
  constraints: [
    { rule: 'at least 15 g in the pan', test: (v) => { let r; try { r = sieveCurve(v); } catch { return false; } return r.pan >= 15; } },
    { rule: '30% falls well between the No. 100 and No. 40 sieves', test: (v) => { let r; try { r = sieveCurve(v); } catch { return false; } return r.part >= 0.2 && r.part <= 0.8; } },
  ],

  stem: 'A sample of 500 g of dry soil is shaken through a set of sieves. The masses retained are {m4} g on the No. 4 (4.75 mm), {m10} g on the No. 10 (2.00 mm), {m40} g on the No. 40 (0.425 mm), {m100} g on the No. 100 (0.150 mm) and {m200} g on the No. 200 (0.075 mm). The rest is in the pan. Take sand as the soil between the No. 4 and the No. 200 sieves. Between two sieves, take the grain-size curve as a straight line on a plot with the grain size on a logarithmic scale.',

  figure: figSieves,
  model: sieveCurve,
  live: null,

  items: [
    {
      ask: 'Determine the percentage of the sample that passes the No. 40 sieve.',
      pick: 'P40', unit: '%', sig: 3,
      distractors: [
        { name: 'gavePercentKept', value: (v, r) => 100 - r.P40 },
        { name: 'leftOutTheSieveItself', value: (v, r) => r.P40 + v.m40 / 5 },
        { name: 'gaveNextSieve', value: (v, r) => r.P100 },
        { name: 'usedOnlyThatSieve', value: (v, r) => 100 - v.m40 / 5 },
        { name: 'gaveKeptOnThatSieve', value: (v, r) => v.m40 / 5 },
      ],
    },
    {
      ask: 'Determine the percentage of sand in the sample.',
      pick: 'sand', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutCoarseSand', value: (v, r) => r.sand - v.m10 / 5 },
        { name: 'leftOutFineSand', value: (v, r) => r.sand - v.m200 / 5 },
        { name: 'gavePassingNumberFour', value: (v, r) => 100 - v.m4 / 5 },
        { name: 'usedMediumAndFineOnly', value: (v, r) => (v.m100 + v.m200) / 5 },
        { name: 'gaveKeptOnNumberForty', value: (v, r) => r.sand - (v.m100 + v.m200) / 5 },
      ],
    },
    {
      ask: 'Determine the grain size D<sub>30</sub>, for which 30% of the sample is finer.',
      pick: 'D30', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedArithmeticScale', value: (v, r) => 0.15 + 0.275 * r.part },
        { name: 'gaveCoarserSieve', value: (v, r) => 0.425 },
        { name: 'gaveFinerSieve', value: (v, r) => 0.15 },
        { name: 'reversedThePart', value: (v, r) => 0.425 * (0.15 / 0.425) ** r.part },
        { name: 'usedAverageOfSieves', value: (v, r) => 0.2875 },
      ],
    },
  ],

  solution: (v, r) => [
    `Retained on the No. 40 and above: ${v.m4} + ${v.m10} + ${v.m40} = ${g(v.m4 + v.m10 + v.m40)} g. Passing the No. 40: 100 − ${g(v.m4 + v.m10 + v.m40)}/5 = ${say(r.P40)}%.`,
    `Sand: (${v.m10} + ${v.m40} + ${v.m100} + ${v.m200})/500 = ${say(r.sand)}%.`,
    `Passing the No. 100: ${g(r.P40)} − ${v.m100}/5 = ${g(r.P100)}%. So D<sub>30</sub> is between 0.150 and 0.425 mm.`,
    `On the log scale: D<sub>30</sub> = 0.150(0.425/0.150)<sup>x</sup> with x = (30 − ${g(r.P100)})/(${g(r.P40)} − ${g(r.P100)}) = ${g(r.part)}. D<sub>30</sub> = ${say(r.D30)} mm.`,
  ],

  refs: ['Grain-size curve: percent passing against the logarithm of the grain size'],

  // Hand-solved: 225/5 = 45.0; 425/5 = 85.0; 0.15(2.8333)^(11/26) = 0.2331.
  reference_instance: { vars: { m4: 40, m10: 80, m40: 155, m100: 130, m200: 60 }, answers: ['45.0', '85.0', '0.233'] },

  status: 'verified',
  bank_version: null,
};
