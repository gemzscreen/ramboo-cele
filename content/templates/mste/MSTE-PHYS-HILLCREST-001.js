// MSTE-PHYS-HILLCREST-001 — car on the crest of a hill: speed at which it still presses on the road with a part of its weight.
// Single item. Original scenario and wording (ROADMAP §3).
import { crestSpeed } from '../../../js/models/crestSpeed.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-HILLCREST-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Car on the crest of a hill: speed at which it still presses on the road with a part of its weight',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 60, max: 600, step: 10, unit: 'm' },
    s: { min: 40, max: 80, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A road runs over a hill. Its crest is an arc with a radius of {R} m in the vertical plane. For good contact, a car on the crest should still press on the road with {s}% of its weight.',

  figure: null,
  model: crestSpeed,
  live: null,

  items: [
    {
      ask: 'What is the largest speed at the crest?',
      pick: 'V', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'noContact', value: (v, r) => 3.6 * Math.sqrt(9.81 * v.R) },
        { name: 'ofShare', value: (v, r) => 3.6 * Math.sqrt((9.81 * v.R * v.s) / 100) },
        { name: 'metersPerSecond', value: (v, r) => r.V / 3.6 },
        { name: 'noRoot', value: (v, r) => 3.6 * Math.sqrt(9.81 * v.R) * (1 - v.s / 100) },
        { name: 'diameter', value: (v, r) => r.V * Math.SQRT2 },
        { name: 'moreThanWeight', value: (v, r) => 3.6 * Math.sqrt(9.81 * v.R * (1 + v.s / 100)) },
        { name: 'half', value: (v, r) => r.V / Math.SQRT2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `The car moves on a circle, so its weight minus the push of the road is mv²/R.`,
    `mg − ${v.s / 100}mg = mv²/R, so v = √[9.81(1 − ${v.s / 100})(${v.R})] = ${g(r.V / 3.6)} m/s = ${say(r.V)} km/h.`,
    `The mass drops out. The brakes and the steering lose grip in the same share as the push of the road. On most roads the sight distance over the hill allows even less speed.`,
  ],

  refs: ['Physics: motion on a circle'],

  // Hand-solved: 100 m, 50%: 79.73.
  reference_instance: { vars: { R: 100, s: 50 }, answers: ['79.7'] },

  status: 'verified',
  bank_version: null,
};
