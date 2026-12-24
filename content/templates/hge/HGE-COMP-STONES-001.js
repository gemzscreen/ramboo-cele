// HGE-COMP-STONES-001 — fill with stones: largest dry unit weight and best water content with the stones, relative compaction.
// Situation. Original scenario and wording (ROADMAP §3).
import { stonyFill } from '../../../js/models/stonyFill.js';
import { figStonySoil } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-STONES-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.proctor',
  archetype: 'Fill with stones: largest dry unit weight and best water content with the stones, relative compaction',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 10, max: 30, step: 1, unit: '%' },
    gf: { min: 17, max: 19.5, step: 0.1, unit: 'kN/m³' },
    wf: { min: 9, max: 17, step: 0.5, unit: '%' },
    G: { min: 2.6, max: 2.7, step: 0.01, unit: '' },
    ws: { min: 0.5, max: 1.5, step: 0.5, unit: '%' },
    gd: { min: 17, max: 20.4, step: 0.1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the laboratory soil is 74 to 92% saturated', test: (v) => { const S = (v.wf * 2.7) / ((9.81 * 2.7) / v.gf - 1); return S >= 74 && S <= 92; } },
    { rule: 'the relative compaction is 90 to 99%', test: (v) => { let r; try { r = stonyFill(v); } catch { return false; } return r.R >= 90 && r.R <= 99 && r.g >= 1.025 * v.gf; } },
  ],

  stem: 'The laboratory compacted only the finer part of a soil, without its stones. It found a maximum dry unit weight of {gf} kN/m³ at an optimum water content of {wf}%. In the fill, {p}% of the dry mass is stones with a bulk specific gravity of {G} (dry), and the stones hold {ws}% of water. The finer soil fills all the space between the stones. Water weighs 9.81 kN/m³.',

  figure: figStonySoil,
  model: stonyFill,
  live: null,

  items: [
    {
      ask: 'Determine the largest dry unit weight to be expected of the soil with its stones.',
      pick: 'g', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'meanByMass', value: (v, r) => (v.p * 9.81 * v.G + (100 - v.p) * v.gf) / 100 },
        { name: 'leftOutStones', value: (v, r) => v.gf },
        { name: 'swappedParts', value: (v, r) => 100 / ((100 - v.p) / (9.81 * v.G) + v.p / v.gf) },
        { name: 'stonesOnly', value: (v, r) => 9.81 * v.G },
        { name: 'finePartOnly', value: (v, r) => ((100 - v.p) * v.gf) / 100 },
        { name: 'leftOutUnitWeight', value: (v, r) => (100 * v.gf) / (100 - v.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.g) >= 0.1,
    },
    {
      ask: 'What is the best water content of the soil with its stones?',
      pick: 'w', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutStones', value: (v, r) => v.wf },
        { name: 'added', value: (v, r) => v.wf + v.ws },
        { name: 'fineOnly', value: (v, r) => ((100 - v.p) * v.wf) / 100 },
        { name: 'swappedParts', value: (v, r) => ((100 - v.p) * v.ws + v.p * v.wf) / 100 },
        { name: 'mean', value: (v, r) => (v.wf + v.ws) / 2 },
        { name: 'dividedByFine', value: (v, r) => (100 * v.wf) / (100 - v.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.1,
    },
    {
      ask: 'In the fill, a field test on the whole soil found {gd} kN/m³, dry. What is the relative compaction?',
      pick: 'R', unit: '%', sig: 3,
      distractors: [
        { name: 'leftOutStones', value: (v, r) => (100 * v.gd) / v.gf },
        { name: 'meanByMass', value: (v, r) => (1e4 * v.gd) / (v.p * 9.81 * v.G + (100 - v.p) * v.gf) },
        { name: 'inverted', value: (v, r) => (100 * r.g) / v.gd },
        { name: 'leftOutUnitWeight', value: (v, r) => (v.gd * (100 - v.p)) / v.gf },
        { name: 'againstStones', value: (v, r) => (100 * v.gd) / (9.81 * v.G) },
        { name: 'withWater', value: (v, r) => (r.R * (100 + r.w)) / 100 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.4,
    },
  ],

  solution: (v, r) => [
    `Take 100 kN of dry soil. The stones fill ${v.p}/[9.81(${v.G})] = ${g(v.p / 9.81 / v.G)} m³ and the finer part ${100 - v.p}/${v.gf} = ${g((100 - v.p) / v.gf)} m³. γ<sub>d</sub> = 100/${g(100 / r.g)} = ${say(r.g)} kN/m³.`,
    `w = ${v.p / 100}(${v.ws}) + ${g((100 - v.p) / 100)}(${v.wf}) = ${say(r.w)}%.`,
    `R = ${v.gd}/${g(r.g)} = ${say(r.R)}%. Against the laboratory value without stones it would seem to be ${g((100 * v.gd) / v.gf)}%, and a poor layer could pass.`,
  ],

  refs: ['Compaction: correction for oversize particles (ASTM D4718)'],

  // Hand-solved: 100/5.21378; 11.4; 18.4/19.18.
  reference_instance: { vars: { p: 20, gf: 18, wf: 14, G: 2.65, ws: 1, gd: 18.4 }, answers: ['19.2', '11.4', '95.9'] },

  status: 'verified',
  bank_version: null,
};
