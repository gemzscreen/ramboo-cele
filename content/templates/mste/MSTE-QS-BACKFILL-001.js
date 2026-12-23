// MSTE-QS-BACKFILL-001 — pipe trench: loose soil to haul away after the backfill.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { trenchBackfill } from '../../../js/models/trenchBackfill.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-BACKFILL-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.earthwork',
  archetype: 'Pipe trench: loose soil to haul away after the backfill',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 60, max: 300, step: 10, unit: 'm' },
    b: { min: 1.1, max: 1.8, step: 0.1, unit: 'm' },
    h: { min: 1.8, max: 2.8, step: 0.1, unit: 'm' },
    t: { min: 0.1, max: 0.2, step: 0.05, unit: 'm' },
    D: { min: 0.5, max: 1, step: 0.05, unit: 'm' },
    s: { min: 15, max: 35, step: 5, unit: '%' },
    k: { min: 4, max: 12, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'there is room beside and over the pipe', test: (v) => v.b >= v.D + 0.5 && v.h >= v.D + v.t + 0.6 },
    { rule: 'a clear part of the soil is left', test: (v) => { let r; try { r = trenchBackfill(v); } catch { return false; } return r.left >= 0.05 * r.dig; } },
  ],

  stem: 'A trench {L} m long, {b} m wide and {h} m deep, with vertical braced sides, is dug for a storm drain. The drain lies on a sand bed {t} m thick and has an outside diameter of {D} m. The rest of the trench is filled again with the soil from the trench. When compacted, this soil takes {k}% less volume than in its natural place. When loose, it takes {s}% more volume than in its natural place.',

  figure: null,
  model: trenchBackfill,
  live: null,

  items: [
    {
      ask: 'What volume of loose soil is left to haul away?',
      pick: 'left', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutSwell', value: (v, r) => r.dig - r.need },
        { name: 'leftOutShrinkage', value: (v, r) => (r.dig - r.fill) * (1 + v.s / 100) },
        { name: 'leftOutBoth', value: (v, r) => r.dig - r.fill },
        { name: 'tookPipeOnly', value: (v, r) => ((v.L * Math.PI * v.D * v.D) / 4) * (1 + v.s / 100) },
        { name: 'leftOutBed', value: (v, r) => (r.dig - (r.fill + v.L * v.b * v.t) / (1 - v.k / 100)) * (1 + v.s / 100) },
        { name: 'hauledEverything', value: (v, r) => r.dig * (1 + v.s / 100) },
        { name: 'multipliedByShrinkage', value: (v, r) => (r.dig - r.fill * (1 - v.k / 100)) * (1 + v.s / 100) },
      ],
      valid: (x) => x > 2,
    },
  ],

  solution: (v, r) => [
    `Trench: ${v.L}(${v.b})(${v.h}) = ${g(r.dig)} m³ in its natural place.`,
    `Space to fill with soil: ${v.L}[${v.b}(${v.h} − ${v.t}) − π(${v.D})²/4] = ${g(r.fill)} m³ compacted.`,
    `Natural soil needed for it: ${g(r.fill)}/${g(1 - v.k / 100)} = ${g(r.need)} m³.`,
    `Left over: ${g(r.dig)} − ${g(r.need)} = ${g(r.dig - r.need)} m³ in its natural place, or ${g(r.dig - r.need)}(${g(1 + v.s / 100)}) = ${say(r.left)} m³ loose.`,
  ],

  refs: ['Quantity surveying: trench excavation, backfill and disposal'],

  // Hand-solved: 300; 100[1.5(1.8) − 0.28274] = 241.73; /0.9 = 268.58; 31.415(1.25) = 39.3.
  reference_instance: { vars: { L: 100, b: 1.5, h: 2, t: 0.2, D: 0.6, s: 25, k: 10 }, answers: ['39.3'] },

  status: 'verified',
  bank_version: null,
};
