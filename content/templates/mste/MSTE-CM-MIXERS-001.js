// MSTE-CM-MIXERS-001 — site mixers for a pour with a time limit: number needed.
// Single item. Original scenario and wording (ROADMAP §3).
import { mixerCount } from '../../../js/models/mixerCount.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-MIXERS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Site mixers for a pour with a time limit: number needed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 40, max: 160, step: 4, unit: 'm³' },
    H: { min: 6, max: 10, step: 1, unit: 'h' },
    b: { min: 200, max: 500, step: 50, unit: 'L' },
    c: { min: 3, max: 6, step: 0.5, unit: 'min' },
    e: { min: 70, max: 90, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'a number of mixers for a real site', test: (v) => { let r; try { r = mixerCount(v); } catch { return false; } return r.N >= 3 && r.N <= 9; } },
    { rule: 'not on the edge of another number', test: (v) => { let r; try { r = mixerCount(v); } catch { return false; } return r.x - Math.floor(r.x) >= 0.08 && r.x - Math.floor(r.x) <= 0.92; } },
  ],

  stem: 'No truck mixer can reach a mountain site, so the concrete is mixed there. {V} m³ must be placed in {H} hours. One batch of a site mixer gives {b} L of mixed concrete and takes {c} minutes with filling and emptying. The mixers work {e}% of the time.',

  figure: null,
  model: mixerCount,
  live: null,

  items: [
    {
      ask: 'What is the least number of mixers?',
      pick: 'N', unit: 'mixers', sig: 3, decimals: 0,
      distractors: [
        { name: 'noLoss', value: (v, r) => Math.ceil((r.x * v.e) / 100 - 1e-9) },
        { name: 'roundedDown', value: (v, r) => Math.floor(r.x) },
        { name: 'lossTwice', value: (v, r) => Math.ceil((r.x * 100) / v.e) },
        { name: 'oneMore', value: (v, r) => r.N + 1 },
        { name: 'twoMore', value: (v, r) => r.N + 2 },
        { name: 'cycleHalf', value: (v, r) => Math.ceil(r.x / 2) },
        { name: 'oneFifth', value: (v, r) => Math.ceil(r.x * 1.5) },
      ],
      valid: (x, v, r) => Math.abs(x - Math.round(x)) < 1e-9 && x >= 1 && Math.abs(x - r.N) >= 1,
    },
  ],

  solution: (v, r) => [
    `One mixer gives ${g(60 / v.c)} batches in an hour without a stop: ${v.b / 1000}(${g(60 / v.c)})(${v.e / 100}) = ${g(r.o)} m³/h.`,
    `In ${v.H} hours one mixer gives ${g(r.o * v.H)} m³. ${v.V}/${g(r.o * v.H)} = ${g(r.x)}, so ${r.N} mixers are needed.`,
    `One more is often kept ready, because a pour that stops halfway leaves a cold joint.`,
  ],

  refs: ['Construction management: output of mixers'],

  // Hand-solved: 100 m3 in 8 h, 300 L in 4 min, 80%: 3.47, so 4.
  reference_instance: { vars: { V: 100, H: 8, b: 300, c: 4, e: 80 }, answers: ['4'] },

  status: 'verified',
  bank_version: null,
};
