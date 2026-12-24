// MSTE-CALC-CAMERA-001 — related rates: a camera on the ground follows a hoist.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cameraTilt } from '../../../js/models/cameraTilt.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-CAMERA-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.differentiation-applications',
  archetype: 'Related rates: a camera on the ground follows a hoist',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 15, max: 60, step: 1, unit: 'm' },
    v: { min: 0.5, max: 3, step: 0.1, unit: 'm/s' },
    h: { min: 10, max: 80, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the height is not close to the distance', test: (v) => Math.abs(v.h - v.d) >= 0.15 * v.d && v.h <= 2.5 * v.d },
  ],

  stem: 'A construction hoist rises straight up at a constant {v} m/s. A camera at the level of the foot of the hoist and {d} m away from it turns to keep it in view.',

  figure: null,
  model: cameraTilt,
  live: null,

  items: [
    {
      ask: 'How fast does the angle of the camera above the ground change when the hoist is {h} m up?',
      pick: 'w', unit: '°/s', sig: 3,
      distractors: [
        { name: 'leftOutHeight', value: (v, r) => ((v.v / v.d) * 180) / Math.PI },
        { name: 'usedLineOfSightOnce', value: (v, r) => ((v.v / Math.sqrt(r.R)) * 180) / Math.PI },
        { name: 'usedHeightOnTop', value: (v, r) => (((v.v * v.h) / r.R) * 180) / Math.PI },
        { name: 'gaveMeanRate', value: (v, r) => (r.th * v.v) / v.h },
        { name: 'usedHeightForDistance', value: (v, r) => ((v.v / v.h) * 180) / Math.PI },
        { name: 'doubledTheRate', value: (v, r) => 2 * r.w },
        { name: 'tookHalf', value: (v, r) => r.w / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.05 * r.w,
    },
  ],

  solution: (v, r) => [
    `tan θ = h/${v.d}. Take the derivative by time: sec² θ(dθ/dt) = (dh/dt)/${v.d}.`,
    `With sec² θ = (${v.d}² + h²)/${v.d}², dθ/dt = ${v.d}(dh/dt)/(${v.d}² + h²).`,
    `At h = ${v.h} m: ${v.d}(${v.v})/${r.R} = ${g((v.v * v.d) / r.R)} rad/s = ${say(r.w)}°/s.`,
    `The camera turns fastest at the start, and it turns more and more slowly as the hoist rises.`,
  ],

  refs: ['Calculus: related rates'],

  // Hand-solved: 30(2.2)/2500 = 0.0264 rad/s = 1.51°/s.
  reference_instance: { vars: { d: 30, v: 2.2, h: 40 }, answers: ['1.51'] },

  status: 'verified',
  bank_version: null,
};
