// HGE-SOIL-TEXTURE-001 — soil with some gravel: sand and clay in the finer part, activity of the clay.
// Situation. Original scenario and wording (ROADMAP §3).
import { soilTexture } from '../../../js/models/soilTexture.js';
import { figSoilTexture } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-TEXTURE-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.grain-size',
  archetype: 'Soil with some gravel: sand and clay in the finer part, activity of the clay',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p2: { min: 70, max: 95, step: 1, unit: '%' },
    p05: { min: 35, max: 65, step: 1, unit: '%' },
    p002: { min: 8, max: 30, step: 1, unit: '%' },
    LL: { min: 34, max: 70, step: 1, unit: '%' },
    PL: { min: 16, max: 30, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'sand and silt are both 15% of the soil or more', test: (v) => v.p2 - v.p05 >= 15 && v.p05 - v.p002 >= 15 },
    { rule: 'the activity is 0.4 to 2', test: (v) => { let r; try { r = soilTexture(v); } catch { return false; } return r.act >= 0.4 && r.act <= 2; } },
    { rule: 'the plasticity index is 8% or more', test: (v) => v.LL - v.PL >= 8 },
  ],

  stem: 'A soil has some gravel. Tests on the whole soil show that {p2}% of its mass is finer than 2 mm, {p05}% is finer than 0.05 mm and {p002}% is finer than 0.002 mm. To name its texture (USDA), the gravel is left out: sand is 2 to 0.05 mm, silt is 0.05 to 0.002 mm and clay is finer than 0.002 mm, each as a percent of the part finer than 2 mm. The liquid limit, tested on the part finer than 0.425 mm, is {LL}% and the plastic limit is {PL}%.',

  figure: figSoilTexture,
  model: soilTexture,
  live: null,

  items: [
    {
      ask: 'Determine the percent of sand in the part finer than 2 mm.',
      pick: 'sand', unit: '%', sig: 3,
      distractors: [
        { name: 'leftGravelIn', value: (v, r) => v.p2 - v.p05 },
        { name: 'gaveSilt', value: (v, r) => r.silt },
        { name: 'countedGravelAsSand', value: (v, r) => 100 - v.p05 },
        { name: 'gaveFines', value: (v, r) => (100 * v.p05) / v.p2 },
        { name: 'dividedByFines', value: (v, r) => (100 * (v.p2 - v.p05)) / v.p05 },
        { name: 'multipliedByShare', value: (v, r) => ((v.p2 - v.p05) * v.p2) / 100 },
      ],
      valid: (x) => x < 98,
    },
    {
      ask: 'Determine the percent of clay in the part finer than 2 mm.',
      pick: 'clay', unit: '%', sig: 3,
      distractors: [
        { name: 'leftGravelIn', value: (v, r) => v.p002 },
        { name: 'gaveSilt', value: (v, r) => r.silt },
        { name: 'dividedByFines', value: (v, r) => (100 * v.p002) / v.p05 },
        { name: 'multipliedByShare', value: (v, r) => (v.p002 * v.p2) / 100 },
        { name: 'leftOutSand', value: (v, r) => (100 * v.p002) / (100 - v.p2 + v.p05) },
        { name: 'gaveFines', value: (v, r) => (100 * v.p05) / v.p2 },
      ],
      valid: (x) => x < 98,
    },
    {
      ask: 'Take the activity as the plasticity index over the percent of clay in the part finer than 2 mm. What is the activity?',
      pick: 'act', unit: '', sig: 3,
      distractors: [
        { name: 'leftGravelIn', value: (v, r) => r.PI / v.p002 },
        { name: 'usedLiquidLimit', value: (v, r) => v.LL / r.clay },
        { name: 'usedPlasticLimit', value: (v, r) => v.PL / r.clay },
        { name: 'inverted', value: (v, r) => r.clay / r.PI },
        { name: 'usedFines', value: (v, r) => (r.PI * v.p2) / (100 * v.p05) },
        { name: 'usedSilt', value: (v, r) => r.PI / r.silt },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `Sand in the whole soil: ${v.p2} − ${v.p05} = ${v.p2 - v.p05}%.`,
    `Without the gravel only ${v.p2}% of the soil is left, so sand = 100(${v.p2 - v.p05})/${v.p2} = ${say(r.sand)}%.`,
    `Clay = 100(${v.p002})/${v.p2} = ${say(r.clay)}%.`,
    `Plasticity index: ${v.LL} − ${v.PL} = ${r.PI}%.`,
    `Activity = ${r.PI}/${g(r.clay)} = ${say(r.act)}.`,
  ],

  refs: ['Soil mechanics: textural classification with gravel left out, activity of clays'],

  // Hand-solved: 32/80 = 40.0%; 20/80 = 25.0%; 20/25 = 0.800.
  reference_instance: { vars: { p2: 80, p05: 48, p002: 20, LL: 42, PL: 22 }, answers: ['40.0', '25.0', '0.800'] },

  status: 'verified',
  bank_version: null,
};
