// HGE-SOIL-BLEND-001 — two soils blended for a base course: share of the fine soil, percent passing the No. 4, mass of the coarse soil.
// Situation. Original scenario and wording (ROADMAP §3).
import { soilBlend } from '../../../js/models/soilBlend.js';
import { figSoilBlend } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-BLEND-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.grain-size',
  archetype: 'Two soils blended for a base course: share of the fine soil, percent passing the No. 4, mass of the coarse soil',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a4: { min: 85, max: 100, step: 1, unit: '%' },
    a200: { min: 22, max: 40, step: 1, unit: '%' },
    b4: { min: 30, max: 55, step: 1, unit: '%' },
    b200: { min: 2, max: 5, step: 1, unit: '%' },
    t: { min: 8, max: 14, step: 1, unit: '%' },
    M: { min: 300, max: 1500, step: 50, unit: 't' },
  },
  constraints: [
    { rule: 'the share of the fine soil is 15 to 45%', test: (v) => { let r; try { r = soilBlend(v); } catch { return false; } return r.x >= 15 && r.x <= 45; } },
  ],

  stem: 'A base course is blended from two dry soils. Of the clayey sand A, {a4}% passes the No. 4 sieve and {a200}% the No. 200 sieve. Of the gravel B, {b4}% passes the No. 4 and {b200}% the No. 200. The blend must have {t}% passing the No. 200 sieve.',

  figure: figSoilBlend,
  model: soilBlend,
  live: null,

  items: [
    {
      ask: 'What percent of the blend by dry mass must be soil A?',
      pick: 'x', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveShareOfB', value: (v, r) => 100 - r.x },
        { name: 'leftOutFinesOfB', value: (v, r) => (100 * v.t) / v.a200 },
        { name: 'dividedBySum', value: (v, r) => (100 * v.t) / (v.a200 + v.b200) },
        { name: 'usedRatioOfGaps', value: (v, r) => (100 * (v.t - v.b200)) / (v.a200 - v.t) },
        { name: 'usedDifferenceOnly', value: (v, r) => (100 * (v.t - v.b200)) / v.a200 },
        { name: 'gaveDifference', value: (v, r) => v.a200 - v.t },
        { name: 'usedNo4', value: (v, r) => (100 * v.t) / (v.a4 - v.b4) },
      ],
      valid: (x, v, r) => x > 3 && x < 100 && Math.abs(x - r.x) >= 0.05 * r.x,
    },
    {
      ask: 'What percent of the blend passes the No. 4 sieve?',
      pick: 'p4', unit: '%', sig: 3,
      distractors: [
        { name: 'tookMean', value: (v, r) => (v.a4 + v.b4) / 2 },
        { name: 'swappedShares', value: (v, r) => (r.x * v.b4 + (100 - r.x) * v.a4) / 100 },
        { name: 'gaveRetained', value: (v, r) => 100 - r.p4 },
        { name: 'addedWantedFines', value: (v, r) => v.b4 + v.t },
        { name: 'addedShare', value: (v, r) => v.b4 + r.x },
        { name: 'gaveMeanWithB', value: (v, r) => (r.p4 + v.b4) / 2 },
      ],
      valid: (x, v, r) => x > v.b4 && x < v.a4 && Math.abs(x - r.p4) >= 0.05 * r.p4,
    },
    {
      ask: 'How many tonnes of dry soil B are needed for {M} t of dry blend?',
      pick: 'mB', unit: 't', sig: 3,
      distractors: [
        { name: 'gaveSoilA', value: (v, r) => v.M - r.mB },
        { name: 'tookHalf', value: (v, r) => v.M / 2 },
        { name: 'usedFines', value: (v, r) => (v.M * (100 - v.t)) / 100 },
        { name: 'leftOutFinesOfB', value: (v, r) => (v.M * (v.a200 - v.t)) / v.a200 },
        { name: 'usedNo4', value: (v, r) => (v.M * r.p4) / 100 },
        { name: 'usedRetainedNo4', value: (v, r) => (v.M * (100 - r.p4)) / 100 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.mB) >= 0.05 * Math.abs(r.mB),
    },
  ],

  solution: (v, r) => [
    `Let x be the share of A. Fines in the blend: ${v.a200}x + ${v.b200}(1 − x) = ${v.t}, so x = (${v.t} − ${v.b200})/(${v.a200} − ${v.b200}) = ${g(r.x / 100)}, or ${g(r.x)}%.`,
    `No. 4 sieve: ${v.a4}(${g(r.x / 100)}) + ${v.b4}(${g(1 - r.x / 100)}) = ${g(r.p4)}%.`,
    `Soil B: ${g(1 - r.x / 100)}(${v.M}) = ${say(r.mB)} t.`,
  ],

  refs: ['Soil mechanics: grain size, blending of soils'],

  // Hand-solved: 8/24 = 33.3%; 58.3%; 400 t.
  reference_instance: { vars: { a4: 95, a200: 28, b4: 40, b200: 4, t: 12, M: 600 }, answers: ['33.3', '58.3', '400'] },

  status: 'verified',
  bank_version: null,
};
