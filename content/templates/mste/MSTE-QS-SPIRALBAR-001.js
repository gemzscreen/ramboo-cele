// MSTE-QS-SPIRALBAR-001 — spiral of a round column: length of bar to order.
// Single item. Original scenario and wording (ROADMAP §3).
import { spiralBar } from '../../../js/models/spiralBar.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-SPIRALBAR-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Spiral of a round column: length of bar to order',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 400, max: 700, step: 50, unit: 'mm' },
    c: { min: 40, max: 50, step: 10, unit: 'mm' },
    b: { min: 10, max: 12, step: 2, unit: 'mm' },
    s: { min: 40, max: 75, step: 5, unit: 'mm' },
    H: { min: 2.8, max: 4.5, step: 0.1, unit: 'm' },
    t: { min: 3, max: 3, step: 1, unit: '' },
  },
  constraints: [
  ],

  stem: 'A round column has a diameter of {D} mm and a clear cover of {c} mm outside the spiral. The spiral is a bar of {b} mm with a pitch of {s} mm between the centers of the turns, over a height of {H} m. In all, {t} more flat turns are added at the two ends for anchorage.',

  figure: null,
  model: spiralBar,
  live: null,

  items: [
    {
      ask: 'What length of bar is needed for one column, without laps?',
      pick: 'l', unit: 'm', sig: 3,
      distractors: [
        { name: 'noExtra', value: (v, r) => (r.n * r.one) },
        { name: 'columnFace', value: (v, r) => (r.n + v.t) * Math.PI * v.D / 1000 },
        { name: 'coverOnce', value: (v, r) => ((r.n + v.t) * Math.PI * (v.D - v.c - v.b)) / 1000 },
        { name: 'radius', value: (v, r) => (r.n * Math.hypot((Math.PI * r.d) / 2, v.s) + (v.t * Math.PI * r.d) / 2) / 1000 },
        { name: 'innerEdge', value: (v, r) => ((r.n + v.t) * Math.PI * (r.d - v.b)) / 1000 },
        { name: 'sixExtra', value: (v, r) => r.l + (v.t * Math.PI * r.d) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.02 * r.l,
    },
  ],

  solution: (v, r) => [
    `The centers of the bar lie on a circle of ${v.D} − 2(${v.c}) − ${v.b} = ${r.d} mm.`,
    `Turns: ${1000 * v.H}/${v.s} = ${g(r.n)}. The length of one turn is √[(π × ${r.d})² + ${v.s}²] = ${g(1000 * r.one)} mm.`,
    `L = ${g(r.n)}(${g(r.one)}) + ${v.t}(π)(${r.d / 1000}) = ${say(r.l)} m. It weighs ${g(r.m)} kg. The pitch adds very little to the length of a turn.`,
  ],

  refs: ['Quantity surveying: spiral reinforcement'],

  // Hand-solved: d = 410; 3000/50 = 60 turns of 1.289024 m = 77.3414; 3(1.288053) = 3.8642; 81.206.
  reference_instance: { vars: { D: 500, c: 40, b: 10, s: 50, H: 3, t: 3 }, answers: ['81.2'] },

  status: 'verified',
  bank_version: null,
};
