// MSTE-DE-DAMPED-001 — damped free vibration: time of one complete cycle.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { dampedSway } from '../../../js/models/dampedSway.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-DE-DAMPED-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Damped free vibration: time of one complete cycle',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1, max: 4, step: 0.5, unit: '1/s' },
    b: { min: 8, max: 60, step: 2, unit: '1/s²' },
  },
  constraints: [
    { rule: 'damping changes the time by 2% or more', test: (v) => { const q = Math.sqrt(1 - (v.a * v.a) / (4 * v.b)); return q <= 0.975 && q >= 0.6; } },
  ],

  stem: 'A machine stands on springs with a damper. After a knock, its movement y follows the differential equation y″ + {a}y′ + {b}y = 0, with time in seconds. The machine moves up and down while the motion dies out.',

  figure: null,
  model: dampedSway,
  live: null,

  items: [
    {
      ask: 'Determine the time of one complete cycle, up and down and back to the same side.',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutDamping', value: (v, r) => (2 * Math.PI) / Math.sqrt(v.b) },
        { name: 'gaveHalfASwing', value: (v, r) => r.T / 2 },
        { name: 'gaveFrequency', value: (v, r) => r.wd },
        { name: 'leftOutQuarter', value: (v, r) => v.b > v.a * v.a ? (2 * Math.PI) / Math.sqrt(v.b - v.a * v.a) : 3 * r.T },
        { name: 'gaveSwingsPerSecond', value: (v, r) => 1 / r.T },
        { name: 'addedDamping', value: (v, r) => (2 * Math.PI) / Math.sqrt(v.b + (v.a * v.a) / 4) },
      ],
    },
  ],

  solution: (v, r) => [
    `Characteristic equation: m² + ${v.a}m + ${v.b} = 0, so m = −${v.a / 2} ± i√(${v.b} − ${v.a}²/4) = −${v.a / 2} ± ${g(r.wd)}i.`,
    `The motion is e<sup>−${v.a / 2}t</sup> times a sine and a cosine of ${g(r.wd)}t.`,
    `Time of one cycle: 2π/${g(r.wd)} = ${say(r.T)} s.`,
  ],

  refs: ['Linear equation with complex roots: damped frequency √(b − a²/4)'],

  // Hand-solved: √(22 − 2.25) = 4.4441; 2π/4.4441 = 1.414.
  reference_instance: { vars: { a: 3, b: 22 }, answers: ['1.41'] },

  status: 'verified',
  bank_version: null,
};
