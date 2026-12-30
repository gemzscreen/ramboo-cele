// MSTE-CM-CRUSHERLOOP-001 — crusher with a screen that sends coarse pieces back: rock that passes through the crusher.
// Single item. Original scenario and wording (ROADMAP §3).
import { crusherLoop } from '../../../js/models/crusherLoop.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-CRUSHERLOOP-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Crusher with a screen that sends coarse pieces back: rock that passes through the crusher',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    F: { min: 40, max: 250, step: 5, unit: 't/h' },
    p: { min: 45, max: 80, step: 1, unit: '%' },
    e: { min: 80, max: 96, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A quarry plant must deliver {F} t/h of stone that passes its screen. Of the rock that leaves the crusher, {p}% is small enough for the screen. The screen lets only {e}% of these small pieces fall through. Everything else goes back to the crusher and passes through it again. The plant runs steadily.',

  figure: null,
  model: crusherLoop,
  live: null,

  items: [
    {
      ask: 'How much rock passes through the crusher in an hour?',
      pick: 'X', unit: 't/h', sig: 3,
      distractors: [
        { name: 'perfectScreen', value: (v, r) => (100 * v.F) / v.p },
        { name: 'screenOnly', value: (v, r) => (100 * v.F) / v.e },
        { name: 'comesBack', value: (v, r) => r.B },
        { name: 'onceBack', value: (v, r) => v.F * (2 - (v.p * v.e) / 10000) },
        { name: 'firstShare', value: (v, r) => v.F * (1 + (100 - v.p) / 100) },
        { name: 'twice', value: (v, r) => r.X + v.F },
        { name: 'backOnly', value: (v, r) => v.F + (v.F * (100 - v.p)) / v.p / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.X) >= 0.03 * r.X,
    },
  ],

  solution: (v, r) => [
    `The part of the crushed rock that becomes finished stone is ${v.p / 100}(${v.e / 100}) = ${g((v.p * v.e) / 10000)}.`,
    `In a steady state the finished stone equals this part of the rock X that goes through the crusher: X = ${v.F}/${g((v.p * v.e) / 10000)} = ${say(r.X)} t/h.`,
    `${g(r.B)} t/h come back on the belt. The crusher and the belts must be chosen for ${say(r.X)} t/h and not for ${v.F} t/h.`,
  ],

  refs: ['Construction management: aggregate plant'],

  // Hand-solved: 90 t/h, 60%, 90%: 166.67.
  reference_instance: { vars: { F: 90, p: 60, e: 90 }, answers: ['167'] },

  status: 'verified',
  bank_version: null,
};
