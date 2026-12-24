// HGE-CLASS-LIME-001 — clay subgrade treated with lime: group index before and after, lime for a square meter.
// Situation. Original scenario and wording (ROADMAP §3).
import { limeSubgrade } from '../../../js/models/limeSubgrade.js';
import { figLimeLayer } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CLASS-LIME-001',
  subject: 'HGE',
  topic: 'Soils Classification',
  topic_id: 'hge.soils-classification',
  subtopic_id: 'hge.soils-classification.aashto',
  archetype: 'Clay subgrade treated with lime: group index before and after, lime for a square meter',
  format: 'situation',
  board_frequency: '2/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    F: { min: 60, max: 90, step: 1, unit: '%' },
    LL: { min: 50, max: 70, step: 1, unit: '%' },
    PL: { min: 20, max: 28, step: 1, unit: '%' },
    LL2: { min: 42, max: 48, step: 1, unit: '%' },
    PL2: { min: 28, max: 34, step: 1, unit: '%' },
    t: { min: 150, max: 250, step: 10, unit: 'mm' },
    g: { min: 1450, max: 1700, step: 10, unit: 'kg/m³' },
    c: { min: 3, max: 7, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the clay is highly plastic and clearly better after the lime', test: (v) => v.LL - v.PL >= 24 && v.LL2 - v.PL2 >= 11 && v.LL2 - v.PL2 <= 18 },
  ],

  stem: 'In a clay subgrade, {F}% of the soil passes the No. 200 sieve. Its liquid limit is {LL}% and its plastic limit is {PL}%. After lime was mixed in, a test gave a liquid limit of {LL2}% and a plastic limit of {PL2}%, with the same fines. The top {t} mm is treated with {c}% of lime by mass of dry soil, and the soil alone, without the lime, has a dry density of {g} kg/m³ in the layer. Use GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10), and give it before it is rounded to a whole number.',

  figure: figLimeLayer,
  model: limeSubgrade,
  live: null,

  items: [
    {
      ask: 'Determine the group index of the clay without lime.',
      pick: 'G1', unit: '', sig: 3,
      distractors: [
        { name: 'usedPlasticLimit', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL - 40)) + 0.01 * (v.F - 15) * (v.PL - 10) },
        { name: 'firstPartOnly', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL - 40)) },
        { name: 'secondPartOnly', value: (v, r) => 0.01 * (v.F - 15) * (r.PI - 10) },
        { name: 'leftOutTen', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL - 40)) + 0.01 * (v.F - 15) * r.PI },
        { name: 'usedLiquidLimit', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL - 40)) + 0.01 * (v.F - 15) * (v.LL - 10) },
        { name: 'sameFines', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL - 40) + 0.01 * (r.PI - 10)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G1) >= 0.03 * r.G1,
    },
    {
      ask: 'Determine the group index of the soil with lime.',
      pick: 'G2', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutTen', value: (v, r) => r.G2 + 0.1 * (v.F - 15) },
        { name: 'firstPartOnly', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL2 - 40)) },
        { name: 'oldLiquidLimit', value: (v, r) => r.G2 + 0.005 * (v.F - 35) * (v.LL - v.LL2) },
        { name: 'oldIndex', value: (v, r) => r.G2 + 0.01 * (v.F - 15) * (r.PI - r.PI2) },
        { name: 'gaveFall', value: (v, r) => r.G1 - r.G2 },
        { name: 'usedPlasticLimit', value: (v, r) => (v.F - 35) * (0.2 + 0.005 * (v.LL2 - 40)) + 0.01 * (v.F - 15) * (v.PL2 - 10) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G2) >= 0.03 * r.G2,
    },
    {
      ask: 'How much lime does each square meter of the subgrade need?',
      pick: 'm', unit: 'kg', sig: 3,
      distractors: [
        { name: 'perHundredMillimeters', value: (v, r) => (v.g * v.c) / 1000 },
        { name: 'perCubicMeter', value: (v, r) => (v.g * v.c) / 100 },
        { name: 'ofTheMixture', value: (v, r) => (r.m * 100) / (100 + v.c) },
        { name: 'halfOnly', value: (v, r) => r.m / 2 },
        { name: 'usedUnitWeight', value: (v, r) => (r.m * 9.81) / 10 },
        { name: 'doubled', value: (v, r) => 2 * r.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.03 * r.m,
    },
  ],

  solution: (v, r) => [
    `PI = ${v.LL} − ${v.PL} = ${r.PI}. GI = (${v.F} − 35)[0.2 + 0.005(${v.LL} − 40)] + 0.01(${v.F} − 15)(${r.PI} − 10) = ${g((v.F - 35) * (0.2 + 0.005 * (v.LL - 40)))} + ${g(0.01 * (v.F - 15) * (r.PI - 10))} = ${say(r.G1)}.`,
    `PI = ${v.LL2} − ${v.PL2} = ${r.PI2}. GI = ${g((v.F - 35) * (0.2 + 0.005 * (v.LL2 - 40)))} + ${g(0.01 * (v.F - 15) * (r.PI2 - 10))} = ${say(r.G2)}. A smaller group index means a better subgrade, so the pavement may be thinner.`,
    `Dry soil: ${v.t / 1000}(${v.g}) = ${g((v.t * v.g) / 1000)} kg for each square meter. Lime: ${g(v.c / 100)}(${g((v.t * v.g) / 1000)}) = ${say(r.m)} kg.`,
  ],

  refs: ['AASHTO M 145: group index'],

  // Hand-solved: 11 + 12; 9.2 + 1.2; 16.
  reference_instance: { vars: { F: 75, LL: 55, PL: 25, LL2: 46, PL2: 34, t: 200, g: 1600, c: 5 }, answers: ['23.0', '10.4', '16.0'] },

  status: 'verified',
  bank_version: null,
};
