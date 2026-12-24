// MSTE-PHYS-MIRROR-001 — safety mirror at a road bend: height of the image.
// Single item. Original scenario and wording (ROADMAP §3).
import { roadMirror } from '../../../js/models/roadMirror.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-MIRROR-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.waves',
  archetype: 'Safety mirror at a road bend: height of the image',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 1.2, max: 3.6, step: 0.2, unit: 'm' },
    d: { min: 8, max: 25, step: 1, unit: 'm' },
    h: { min: 1.5, max: 3.8, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the mirror formula matters', test: (v) => v.R / 2 >= 0.045 * v.d },
  ],

  stem: 'A convex safety mirror at a blind bend is part of a sphere with a radius of {R} m. A truck {h} m high stands {d} m in front of the mirror, near its axis.',

  figure: null,
  model: roadMirror,
  live: null,

  items: [
    {
      ask: 'How high is the image of the truck?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'radiusForFocus', value: (v, r) => (1000 * v.h * v.R) / (v.d + v.R) },
        { name: 'hollowMirror', value: (v, r) => (1000 * v.h * r.f) / (v.d - r.f) },
        { name: 'farAway', value: (v, r) => (1000 * v.h * r.f) / v.d },
        { name: 'quarterRadius', value: (v, r) => (1000 * v.h * (v.R / 4)) / (v.d + v.R / 4) },
        { name: 'imagePlace', value: (v, r) => 1000 * r.q },
        { name: 'radiusFarAway', value: (v, r) => (1000 * v.h * v.R) / v.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The focus of a convex mirror lies behind it, at half the radius: f = −${g(r.f)} m.`,
    `1/q = −1/${g(r.f)} − 1/${v.d}, so q = −${g(r.q)} m. The image is ${g(r.q)} m behind the mirror and upright.`,
    `Height: ${v.h}(${g(r.q)}/${v.d}) = ${g(r.y / 1000)} m = ${say(r.y)} mm. The small image makes the truck look farther away than it is.`,
  ],

  refs: ['Physics: curved mirrors'],

  // Hand-solved: 3/20.
  reference_instance: { vars: { R: 2, d: 19, h: 3 }, answers: ['150'] },

  status: 'verified',
  bank_version: null,
};
