// MSTE-PHYS-WAVEBEND-001 — long waves that reach shallow water: new direction by refraction.
// Single item. Original scenario and wording (ROADMAP §3).
import { waveBend } from '../../../js/models/waveBend.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-WAVEBEND-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Long waves that reach shallow water: new direction by refraction',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 25, max: 65, step: 1, unit: '°' },
    h1: { min: 8, max: 20, step: 0.5, unit: 'm' },
    h2: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the depth falls clearly', test: (v) => v.h2 <= 0.6 * v.h1 && v.h2 >= 0.15 * v.h1 },
  ],

  stem: 'Long waves cross a bay that is {h1} m deep and come to a flat shelf where the water is only {h2} m deep. The edge of the shelf is straight. In the deep part the waves move at an angle of {q}° to the line that is square to this edge. The speed of long waves is √(gh), where h is the depth of the water, and they bend at the edge in the same way as light.',

  figure: null,
  model: waveBend,
  live: null,

  items: [
    {
      ask: 'At what angle to the same line do the waves move over the shelf?',
      pick: 't', unit: '°', sig: 3,
      distractors: [
        { name: 'depthRatio', value: (v, r) => (Math.asin((v.h2 / v.h1) * Math.sin((v.q * Math.PI) / 180)) * 180) / Math.PI },
        { name: 'angleTimesRatio', value: (v, r) => v.q * r.k },
        { name: 'tangent', value: (v, r) => (Math.atan(r.k * Math.tan((v.q * Math.PI) / 180)) * 180) / Math.PI },
        { name: 'toTheEdge', value: (v, r) => 90 - r.t },
        { name: 'turned', value: (v, r) => v.q - r.t },
        { name: 'noChange', value: (v, r) => v.q },
        { name: 'angleTimesDepth', value: (v, r) => (v.q * v.h2) / v.h1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The waves slow down from √(9.81 × ${v.h1}) = ${g(r.c1)} m/s to √(9.81 × ${v.h2}) = ${g(r.c2)} m/s. Snell’s law: sin θ<sub>2</sub> = (${g(r.c2)}/${g(r.c1)}) sin ${v.q}° = ${g(r.k)}(${g(Math.sin((v.q * Math.PI) / 180))}) = ${g(r.s)}, so θ<sub>2</sub> = ${say(r.t)}°. The waves turn more and more as the water gets shallower. This is why they reach a beach almost square to the shore.`,
  ],

  refs: ['Physics: refraction of waves'],

  // Hand-solved: 40 degrees, 12 to 4 m: 0.642788 x 0.577350 = 0.371114: 21.785.
  reference_instance: { vars: { q: 40, h1: 12, h2: 4 }, answers: ['21.8'] },

  status: 'verified',
  bank_version: null,
};
