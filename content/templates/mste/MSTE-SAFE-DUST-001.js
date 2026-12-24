// MSTE-SAFE-DUST-001 — dust in a shift: longest time at a saw.
// Single item. Original scenario and wording (ROADMAP §3).
import { dustShift } from '../../../js/models/dustShift.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-DUST-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Dust in a shift: longest time at a saw',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c1: { min: 9, max: 20, step: 0.5, unit: 'mg/m³' },
    c2: { min: 0.5, max: 1.5, step: 0.1, unit: 'mg/m³' },
    L: { min: 3, max: 5, step: 0.5, unit: 'mg/m³' },
  },
  constraints: [
    { rule: 'the time is 1 to 5 hours', test: (v) => { let r; try { r = dustShift(v); } catch { return false; } return r.t >= 1 && r.t <= 5; } },
  ],

  stem: 'A worker cuts concrete blocks with a saw for part of an 8-hour shift. The air at the saw holds {c1} mg/m³ of total dust, and at the other work {c2} mg/m³. The safety plan allows a mean of {L} mg/m³ over the 8 hours. The worker wears no mask.',

  figure: null,
  model: dustShift,
  live: null,

  items: [
    {
      ask: 'What is the longest time the worker may spend at the saw in one shift?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'leftOutOtherDust', value: (v, r) => (8 * v.L) / v.c1 },
        { name: 'gaveOtherTime', value: (v, r) => 8 - r.t },
        { name: 'leftOutDifferenceBelow', value: (v, r) => (8 * (v.L - v.c2)) / v.c1 },
        { name: 'usedLimitBelow', value: (v, r) => (8 * (v.L - v.c2)) / (v.c1 - v.L) },
        { name: 'usedSum', value: (v, r) => (8 * v.L) / (v.c1 + v.c2) },
        { name: 'leftOutDifferenceAbove', value: (v, r) => (8 * v.L) / (v.c1 - v.c2) },
        { name: 'usedHalfShift', value: (v, r) => r.t / 2 },
        { name: 'usedTenHours', value: (v, r) => 1.25 * r.t },
      ],
      valid: (x, v, r) => x > 0 && x < 8 && Math.abs(x - r.t) >= 0.05 * r.t,
    },
  ],

  solution: (v, r) => [
    `With t hours at the saw and 8 − t hours elsewhere, the mean over the shift is [${v.c1}t + ${v.c2}(8 − t)]/8.`,
    `Set it equal to ${v.L}: ${v.c1}t + ${v.c2}(8 − t) = ${8 * v.L}.`,
    `t = (${8 * v.L} − ${g(8 * v.c2)})/(${v.c1} − ${v.c2}) = ${say(r.t)} hours. Wet cutting should come first, because it lowers the dust itself. A mask is the last line of defense. Silica in the dust has its own, much lower limit.`,
  ],

  refs: ['Occupational health: time-weighted average exposure'],

  // Hand-solved: 8(3)/11 = 2.18.
  reference_instance: { vars: { c1: 12, c2: 1, L: 4 }, answers: ['2.18'] },

  status: 'verified',
  bank_version: null,
};
