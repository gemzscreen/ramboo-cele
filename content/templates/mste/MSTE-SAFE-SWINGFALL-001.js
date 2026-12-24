// MSTE-SAFE-SWINGFALL-001 — worker who slips at the side of the anchor: speed of the swing.
// Single item. Original scenario and wording (ROADMAP §3).
import { swingFall } from '../../../js/models/swingFall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-SWINGFALL-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Worker who slips at the side of the anchor: speed of the swing',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 2, max: 7, step: 0.25, unit: 'm' },
    x: { min: 1.5, max: 6, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'a dangerous angle', test: (v) => v.x >= 0.5 * v.h && v.x <= 1.2 * v.h && Math.abs(v.x - v.h) >= 0.2 },
  ],

  stem: 'A worker on a steel frame has a lifeline to an anchor that is {h} m above the harness, but {x} m to the side. The line is tight. The worker slips and swings below the anchor like a pendulum. Neglect the stretch of the line and the resistance of the air. Use g = 9.81 m/s².',

  figure: null,
  model: swingFall,
  live: null,

  items: [
    {
      ask: 'How fast is the worker at the lowest point, where a column could be in the way?',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'sidewaysAsDrop', value: (v, r) => Math.sqrt(19.62 * v.x) },
        { name: 'heightAsDrop', value: (v, r) => Math.sqrt(19.62 * v.h) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(9.81 * r.y) },
        { name: 'noRoot', value: (v, r) => 9.81 * r.y },
        { name: 'lineAsDrop', value: (v, r) => Math.sqrt(19.62 * r.L) },
        { name: 'sideMinusHeight', value: (v, r) => Math.sqrt(19.62 * (r.L - v.x)) },
        { name: 'twiceDrop', value: (v, r) => Math.sqrt(39.24 * r.y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
  ],

  solution: (v, r) => [
    `The line is √(${v.h}² + ${v.x}²) = ${g(r.L)} m long. At the lowest point the worker hangs this far below the anchor.`,
    `The worker has then dropped ${g(r.L)} − ${v.h} = ${g(r.y)} m.`,
    `mgy = mv²/2, so v = √[2(9.81)(${g(r.y)})] = ${say(r.v)} m/s. A free fall from ${g(r.y)} m gives the same speed. The anchor should therefore be straight above the work.`,
  ],

  refs: ['Safety at heights: swing falls, conservation of energy'],

  // Hand-solved: line 5 m, drop 1 m: sqrt 19.62 = 4.4294.
  reference_instance: { vars: { h: 4, x: 3 }, answers: ['4.43'] },

  status: 'verified',
  bank_version: null,
};
