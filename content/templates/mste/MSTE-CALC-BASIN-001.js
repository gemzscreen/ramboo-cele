// MSTE-CALC-BASIN-001 — related rates: water that rises in a basin with sloping sides.
// Single item. Original scenario and wording (ROADMAP §3).
import { troughRise } from '../../../js/models/troughRise.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-BASIN-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Related rates: water that rises in a basin with sloping sides',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 0.8, max: 3, step: 0.2, unit: 'm' },
    z: { min: 0.5, max: 1.5, step: 0.25, unit: '' },
    L: { min: 8, max: 30, step: 1, unit: 'm' },
    h: { min: 0.5, max: 1.5, step: 0.1, unit: 'm' },
    Q: { min: 0.4, max: 3, step: 0.1, unit: 'm³/min' },
  },
  constraints: [
    { rule: 'the water rises 5 to 100 mm in a minute', test: (v) => { let r; try { r = troughRise(v); } catch { return false; } return r.s >= 5 && r.s <= 100; } },
  ],

  stem: 'A settling basin is {L} m long. Its bottom is {b} m wide and both long sides slope outward {z} horizontal to 1 vertical, while the two ends are vertical. Muddy water flows in at {Q} m³/min and nothing leaves the basin.',

  figure: null,
  model: troughRise,
  live: null,

  items: [
    {
      ask: 'How fast does the water rise when it is {h} m deep?',
      pick: 's', unit: 'mm/min', sig: 3,
      distractors: [
        { name: 'usedBottomWidth', value: (v, r) => (1000 * v.Q) / (v.L * v.b) },
        { name: 'countedOneSide', value: (v, r) => (1000 * v.Q) / (v.L * (v.b + v.z * v.h)) },
        { name: 'dividedByWetEnd', value: (v, r) => (1000 * v.Q) / (v.b * v.h + v.z * v.h * v.h) / v.L },
        { name: 'usedSlopeInverted', value: (v, r) => (1000 * v.Q) / (v.L * (v.b + (2 * v.h) / v.z)) },
        { name: 'leftOutDepth', value: (v, r) => (1000 * v.Q) / (v.L * (v.b + 2 * v.z)) },
        { name: 'usedSlopedLength', value: (v, r) => (1000 * v.Q) / (v.L * (v.b + 2 * v.h * Math.hypot(1, v.z))) },
        { name: 'halvedIt', value: (v, r) => r.s / 2 },
        { name: 'dividedByTopHalf', value: (v, r) => (2000 * v.Q) / (v.L * r.T) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
  ],

  solution: (v, r) => [
    `Volume at depth h: V = ${v.L}(${v.b}h + ${v.z}h²).`,
    `dV/dt = ${v.L}(${v.b} + ${2 * v.z}h)(dh/dt). The bracket is the width of the surface: ${v.b} + ${2 * v.z}(${v.h}) = ${g(r.T)} m.`,
    `dh/dt = ${v.Q}/(${v.L} × ${g(r.T)}) = ${g(r.s / 1000)} m/min = ${say(r.s)} mm/min.`,
  ],

  refs: ['Calculus: related rates'],

  // Hand-solved: 0.6/20 = 0.030 m/min.
  reference_instance: { vars: { b: 1.2, z: 0.5, L: 10, h: 0.8, Q: 0.6 }, answers: ['30.0'] },

  status: 'verified',
  bank_version: null,
};
