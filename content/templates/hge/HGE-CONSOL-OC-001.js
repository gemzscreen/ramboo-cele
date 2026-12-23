// HGE-CONSOL-OC-001 — preloaded clay: overconsolidation ratio, settlement, final void ratio.
// Situation. Original scenario and wording (ROADMAP §3).
import { preloadedClay } from '../../../js/models/preloadedClay.js';
import { figPreloadedClay } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-OC-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.primary-consolidation',
  archetype: 'Preloaded clay: overconsolidation ratio, settlement, final void ratio',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 2, max: 6, step: 0.5, unit: 'm' },
    e0: { min: 0.8, max: 1.2, step: 0.05, unit: '' },
    s0: { min: 60, max: 110, step: 10, unit: 'kPa' },
    pc: { min: 90, max: 180, step: 10, unit: 'kPa' },
    dq: { min: 60, max: 150, step: 10, unit: 'kPa' },
    Cc: { min: 0.28, max: 0.44, step: 0.02, unit: '' },
    Cr: { min: 0.04, max: 0.07, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'overconsolidation ratio from 1.3 to 2', test: (v) => v.pc >= 1.3 * v.s0 && v.pc <= 2 * v.s0 },
    { rule: 'the final stress is at least 1.25 times the past stress', test: (v) => v.s0 + v.dq >= 1.25 * v.pc },
    { rule: 'the settlement is 60 to 300 mm', test: (v) => { let r; try { r = preloadedClay(v); } catch { return false; } return r.S >= 60 && r.S <= 300; } },
  ],

  stem: 'A clay layer {H} m thick lies between two layers of sand and has a void ratio of {e0}. The effective vertical stress at its middle is now {s0} kPa, but a consolidation test shows that the most it has ever carried is {pc} kPa. A wide fill will add {dq} kPa to the whole layer. The compression index is {Cc} and the recompression index is {Cr}. Use the stress at the middle for the whole layer, and find the values at the end of primary consolidation.',

  figure: figPreloadedClay,
  model: preloadedClay,
  live: null,

  items: [
    {
      ask: 'Determine the overconsolidation ratio of the clay before the fill.',
      pick: 'OCR', unit: '', sig: 3,
      distractors: [
        { name: 'invertedRatio', value: (v, r) => v.s0 / v.pc },
        { name: 'usedFinalStress', value: (v, r) => (v.s0 + v.dq) / v.pc },
        { name: 'usedAddedStress', value: (v, r) => v.dq / v.s0 },
        { name: 'usedTotalOverPresent', value: (v, r) => (v.s0 + v.dq) / v.s0 },
      ],
    },
    {
      ask: 'Determine the settlement of the clay layer.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookNormallyConsolidated', value: (v, r) => (1000 * v.H * v.Cc * Math.log10((v.s0 + v.dq) / v.s0)) / (1 + v.e0) },
        { name: 'leftOutRecompression', value: (v, r) => (1000 * v.H * r.de2) / (1 + v.e0) },
        { name: 'usedRecompressionOnly', value: (v, r) => (1000 * v.H * v.Cr * Math.log10((v.s0 + v.dq) / v.s0)) / (1 + v.e0) },
        { name: 'leftOutVoidRatio', value: (v, r) => 1000 * v.H * (r.de1 + r.de2) },
        { name: 'usedNaturalLog', value: (v, r) => r.S * Math.LN10 },
      ],
    },
    {
      ask: 'Determine the void ratio of the clay after the consolidation.',
      pick: 'e', unit: '', sig: 3,
      distractors: [
        { name: 'addedChange', value: (v, r) => v.e0 + r.de1 + r.de2 },
        { name: 'tookNormallyConsolidated', value: (v, r) => v.e0 - v.Cc * Math.log10((v.s0 + v.dq) / v.s0) },
        { name: 'usedNaturalLog', value: (v, r) => v.e0 - Math.LN10 * (r.de1 + r.de2) },
        { name: 'usedStrainAsChange', value: (v, r) => v.e0 - r.S / (1000 * v.H) / (1 + v.e0) },
        { name: 'subtractedTwice', value: (v, r) => v.e0 - 2 * (r.de1 + r.de2) },
      ],
    },
  ],

  solution: (v, r) => [
    `OCR = ${v.pc}/${v.s0} = ${say(r.OCR)}, so the clay is overconsolidated.`,
    `The final stress is ${v.s0} + ${v.dq} = ${v.s0 + v.dq} kPa, more than ${v.pc} kPa. The clay follows the recompression line up to ${v.pc} kPa and the virgin line after that.`,
    `Δe = ${v.Cr} log(${v.pc}/${v.s0}) + ${v.Cc} log(${v.s0 + v.dq}/${v.pc}) = ${g(r.de1)} + ${g(r.de2)} = ${g(r.de1 + r.de2)}.`,
    `S = HΔe/(1 + e₀) = ${1000 * v.H}(${g(r.de1 + r.de2)})/${g(1 + v.e0)} = ${say(r.S)} mm.`,
    `Final void ratio: ${v.e0} − ${g(r.de1 + r.de2)} = ${say(r.e)}.`,
  ],

  refs: ['Primary consolidation settlement of overconsolidated clay'],

  // Hand-solved: 120/80 = 1.50; 0.010565 + 0.054456 = 0.065022; 4000(0.065022)/1.9 = 136.9; 0.9 − 0.0650 = 0.835.
  reference_instance: { vars: { H: 4, e0: 0.9, s0: 80, pc: 120, dq: 90, Cc: 0.36, Cr: 0.06 }, answers: ['1.50', '137', '0.835'] },

  status: 'verified',
  bank_version: null,
};
