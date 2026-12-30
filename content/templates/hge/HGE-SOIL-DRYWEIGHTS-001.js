// HGE-SOIL-DRYWEIGHTS-001 — sand fill judged by its dry unit weights: relative density, relative compaction, dry unit weight for a wanted density.
// Situation. Original scenario and wording (ROADMAP §3).
import { dryWeights } from '../../../js/models/dryWeights.js';
import { figSandStates } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-DRYWEIGHTS-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.relative-density',
  archetype: 'Sand fill judged by its dry unit weights: relative density, relative compaction, dry unit weight for a wanted density',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 13.4, max: 15.2, step: 0.1, unit: 'kN/m³' },
    b: { min: 16.6, max: 18.6, step: 0.1, unit: 'kN/m³' },
    g: { min: 15.5, max: 19.5, step: 0.1, unit: 'kN/m³' },
    w: { min: 4, max: 12, step: 1, unit: '%' },
    D: { min: 70, max: 85, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the two states differ as in real sands', test: (v) => v.b - v.a >= 2.2 && v.b - v.a <= 4 },
    { rule: 'the fill is between loose and dense', test: (v) => { let r; try { r = dryWeights(v); } catch { return false; } return r.R >= 25 && r.R <= v.D - 6; } },
  ],

  stem: 'In the laboratory a clean sand has a dry unit weight of {a} kN/m³ in its loosest state and {b} kN/m³ in its densest state. In a fill of the same sand, a sand cone test gives a moist unit weight of {g} kN/m³ and a water content of {w}%.',

  figure: figSandStates,
  model: dryWeights,
  live: null,

  items: [
    {
      ask: 'Determine the relative density of the fill.',
      pick: 'R', unit: '%', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => (100 * (r.d - v.a)) / (v.b - v.a) },
        { name: 'moistForDry', value: (v, r) => (100 * v.b * (v.g - v.a)) / (v.g * (v.b - v.a)) },
        { name: 'turnedRatio', value: (v, r) => (100 * r.d * (r.d - v.a)) / (v.b * (v.b - v.a)) },
        { name: 'fromDensest', value: (v, r) => 100 - r.R },
        { name: 'looseRatio', value: (v, r) => (100 * v.a * (r.d - v.a)) / (r.d * (v.b - v.a)) },
      ],
      valid: (x, v, r) => x > 0 && x <= 100 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'Determine the relative compaction, with the densest state as 100%.',
      pick: 'C', unit: '%', sig: 3,
      distractors: [
        { name: 'moist', value: (v, r) => (100 * v.g) / v.b },
        { name: 'loosest', value: (v, r) => (100 * v.a) / v.b },
        { name: 'looseToFill', value: (v, r) => (100 * v.a) / r.d },
        { name: 'waterTakenOff', value: (v, r) => (100 * v.g * (1 - (2 * v.w) / 100)) / v.b },
        { name: 'meanState', value: (v, r) => (200 * r.d) / (v.a + v.b) },
        { name: 'eightyPlus', value: (v, r) => 80 + 0.1 * r.R },
      ],
      valid: (x, v, r) => x > 0 && x <= 115 && Math.abs(x - r.C) >= 0.012 * r.C,
    },
    {
      ask: 'Which dry unit weight must the fill reach for a specified relative density of {D}%?',
      pick: 't', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'straightLine', value: (v, r) => v.a + (v.D / 100) * (v.b - v.a) },
        { name: 'shareOfDensest', value: (v, r) => (v.D / 100) * v.b },
        { name: 'fromDensest', value: (v, r) => (v.a * v.b) / (v.b - (1 - v.D / 100) * (v.b - v.a)) },
        { name: 'moist', value: (v, r) => r.t * (1 + v.w / 100) },
        { name: 'densest', value: (v, r) => v.b },
        { name: 'mean', value: (v, r) => (v.a + v.b) / 2 },
        { name: 'fill', value: (v, r) => r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.009 * r.t,
    },
  ],

  solution: (v, r) => [
    `Dry unit weight in the fill: ${v.g}/(1 + ${v.w / 100}) = ${g(r.d)} kN/m³. Relative density compares void ratios, and e + 1 varies as 1/γ<sub>d</sub>. So D<sub>r</sub> = (${v.b}/${g(r.d)})(${g(r.d)} − ${v.a})/(${v.b} − ${v.a}) = ${g(r.R / 100)}, or ${say(r.R)}%.`,
    `R = ${g(r.d)}/${v.b} = ${g(r.C / 100)}, or ${say(r.C)}%. Relative compaction is measured from zero, so even the loosest sand scores ${g((100 * v.a) / v.b)}%. A high value of R does not yet mean a dense sand.`,
    `From the same formula γ<sub>d</sub> = ${v.a}(${v.b})/[${v.b} − ${v.D / 100}(${v.b} − ${v.a})] = ${say(r.t)} kN/m³. The fill has not reached this yet and needs more passes of a vibrating roller.`,
  ],

  refs: ['Soil properties: relative density from dry unit weights'],

  // Hand-solved: 14 and 17.5, 17.28, 8%, 75%: 62.5; 91.429; 16.471.
  reference_instance: { vars: { a: 14, b: 17.5, g: 17.28, w: 8, D: 75 }, answers: ['62.5', '91.4', '16.5'] },

  status: 'verified',
  bank_version: null,
};
