// MSTE-CALC-CHAIN-001 — winch that winds up a heavy chain with a block at its end: work.
// Single item. Original scenario and wording (ROADMAP §3).
import { chainWinch } from '../../../js/models/chainWinch.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CHAIN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Winch that winds up a heavy chain with a block at its end: work',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 30, max: 80, step: 5, unit: 'm' },
    w: { min: 3, max: 10, step: 0.5, unit: 'kg/m' },
    m: { min: 80, max: 300, step: 10, unit: 'kg' },
    h: { min: 15, max: 60, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'at least 10 m of the chain still hang', test: (v) => v.h <= v.L - 10 && v.h >= 0.4 * v.L },
  ],

  stem: 'A winch stands at the top of a deep shaft. {L} m of chain hang from it, with a concrete block of {m} kg at the lower end. The chain has a mass of {w} kg per metre. The winch slowly winds up {h} m of the chain. Neglect friction and use g = 9.81 m/s².',

  figure: null,
  model: chainWinch,
  live: null,

  items: [
    {
      ask: 'How much work does the winch do?',
      pick: 'W', unit: 'kJ', sig: 3,
      distractors: [
        { name: 'leftOutChain', value: (v, r) => (9.81 * v.m * v.h) / 1000 },
        { name: 'leftOutBlock', value: (v, r) => r.W - (9.81 * v.m * v.h) / 1000 },
        { name: 'wholeChainAllTheWay', value: (v, r) => (9.81 * (v.m + v.w * v.L) * v.h) / 1000 },
        { name: 'onlyWoundPart', value: (v, r) => (9.81 * (v.m * v.h + (v.w * v.h * v.h) / 2)) / 1000 },
        { name: 'wholeChainWound', value: (v, r) => (9.81 * (v.m * v.L + (v.w * v.L * v.L) / 2)) / 1000 },
        { name: 'leftOutGravity', value: (v, r) => r.W / 9.81 },
        { name: 'finalPull', value: (v, r) => (9.81 * (v.m + v.w * (v.L - v.h)) * v.h) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `When y metres are wound up, ${v.L} − y metres still hang. The pull is 9.81[${v.m} + ${v.w}(${v.L} − y)] newtons.`,
    `W = ∫ from 0 to ${v.h} of the pull dy = 9.81[${v.m}(${v.h}) + ${v.w}(${v.L} × ${v.h} − ${v.h}²/2)] = ${g(1000 * r.W)} J = ${say(r.W)} kJ.`,
    `Check: the pull falls evenly from ${g(9.81 * (v.m + v.w * v.L))} N to ${g(9.81 * (v.m + v.w * (v.L - v.h)))} N, so the work is their mean times ${v.h} m.`,
  ],

  refs: ['Integral calculus: work of a changing force'],

  // Hand-solved: 121.6.
  reference_instance: { vars: { L: 60, w: 4, m: 150, h: 40 }, answers: ['122'] },

  status: 'verified',
  bank_version: null,
};
