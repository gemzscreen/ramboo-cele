// MSTE-SAFE-LIFELINE-001 — horizontal lifeline that stops a fall at its middle: pull in the line.
// Single item. Original scenario and wording (ROADMAP §3).
import { levelLifeline } from '../../../js/models/levelLifeline.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-LIFELINE-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Horizontal lifeline that stops a fall at its middle: pull in the line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 6, max: 16, step: 0.5, unit: 'm' },
    s: { min: 0.4, max: 1.4, step: 0.05, unit: 'm' },
    F: { min: 3, max: 6, step: 0.2, unit: 'kN' },
  },
  constraints: [
    { rule: 'a common sag', test: (v) => v.s >= 0.045 * v.L && v.s <= 0.13 * v.L },
  ],

  stem: 'A lifeline runs between two posts {L} m apart, at the same height. A worker whose lanyard is hooked to the middle of the line falls. When the force of the lanyard on the line reaches its largest value of {F} kN, the middle of the line is {s} m lower than its ends. The two halves of the line are straight then.',

  figure: null,
  model: levelLifeline,
  live: null,

  items: [
    {
      ask: 'What is the pull in the line at that moment?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halfLeftOut', value: (v, r) => 2 * r.T },
        { name: 'halfOfTheForce', value: (v, r) => v.F / 2 },
        { name: 'wholeForce', value: (v, r) => v.F },
        { name: 'spreadLoad', value: (v, r) => (v.F * v.L) / (8 * v.s) },
        { name: 'onePostOnly', value: (v, r) => r.T * Math.SQRT2 },
        { name: 'wholeSpanEachSide', value: (v, r) => 1.5 * r.T },
        { name: 'spreadHalf', value: (v, r) => (0.75 * v.F * v.L) / (4 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Each half of the line is √(${g(v.L / 2)}² + ${v.s}²) = ${g(r.l)} m long, and it drops ${v.s} m.`,
    `At the middle, the two halves hold the force together: 2T(${v.s}/${g(r.l)}) = ${v.F}, so T = ${v.F}(${g(r.l)})/(2 × ${v.s}) = ${say(r.T)} kN.`,
    `This is ${formatSig(r.T / v.F, 2)} times the force on the worker. A line that is pulled tighter sags less and pulls harder on its posts.`,
  ],

  refs: ['Statics: concurrent forces', 'Occupational safety: horizontal lifelines'],

  // Hand-solved: root of (20.25 + 0.36) = 4.539824; 6(4.539824)/1.2 = 22.69912.
  reference_instance: { vars: { L: 9, s: 0.6, F: 6 }, answers: ['22.7'] },

  status: 'verified',
  bank_version: null,
};
