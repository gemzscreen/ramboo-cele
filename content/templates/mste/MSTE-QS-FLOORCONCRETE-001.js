// MSTE-QS-FLOORCONCRETE-001 — concrete floor with beams in both directions: volume without counting the crossings twice.
// Single item. Original scenario and wording (ROADMAP §3).
import { slabAndBeams } from '../../../js/models/slabAndBeams.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-FLOORCONCRETE-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.concrete-rebar-formwork',
  archetype: 'Concrete floor with beams in both directions: volume without counting the crossings twice',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 15, max: 30, step: 1, unit: 'm' },
    W: { min: 9, max: 18, step: 1, unit: 'm' },
    t: { min: 100, max: 150, step: 10, unit: 'mm' },
    b: { min: 250, max: 400, step: 50, unit: 'mm' },
    h: { min: 450, max: 700, step: 50, unit: 'mm' },
    n: { min: 3, max: 4, step: 1, unit: '' },
    k: { min: 4, max: 7, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the panels are 3 to 6.5 m', test: (v) => v.W / (v.n - 1) >= 3 && v.W / (v.n - 1) <= 6.5 && v.L / (v.k - 1) >= 3 && v.L / (v.k - 1) <= 6.5 },
  ],

  stem: 'A concrete floor measures {L} m by {W} m over its outside edges. The slab is {t} mm thick. {n} beams run along the whole length, and {k} beams run along the whole width. All the beams are {b} mm wide and {h} mm deep, measured from the top of the slab, and the outer ones are flush with the edges.',

  figure: null,
  model: slabAndBeams,
  live: null,

  items: [
    {
      ask: 'How much concrete does the floor need, without waste?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'wholeDepth', value: (v, r) => r.Vs + (r.l * v.b * v.h) / 1e6 },
        { name: 'slabOnly', value: (v, r) => r.Vs },
        { name: 'beamsOnly', value: (v, r) => r.Vb },
        { name: 'oneDirection', value: (v, r) => r.Vs + (v.n * v.L * v.b * (v.h - v.t)) / 1e6 },
        { name: 'otherDirection', value: (v, r) => r.Vs + (v.k * v.W * v.b * (v.h - v.t)) / 1e6 },
        { name: 'crossingsAndDepth', value: (v, r) => r.Vs + ((v.n * v.L + v.k * v.W) * v.b * v.h) / 1e6 },
        { name: 'crossingsTwice', value: (v, r) => r.Vs + ((v.n * v.L + v.k * v.W) * v.b * (v.h - v.t)) / 1e6 },
        { name: 'crossingsAdded', value: (v, r) => r.Vs + ((v.n * v.L + v.k * v.W + (v.n * v.k * v.b) / 1000) * v.b * (v.h - v.t)) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.02 * r.V,
    },
  ],

  solution: (v, r) => [
    `Slab: ${v.L}(${v.W})(${v.t / 1000}) = ${g(r.Vs)} m³.`,
    `Beams: ${v.n}(${v.L}) + ${v.k}(${v.W}) = ${v.n * v.L + v.k * v.W} m. The ${v.n * v.k} crossings would be counted twice, so take off ${v.n * v.k}(${v.b / 1000}) = ${g((v.n * v.k * v.b) / 1000)} m, which leaves ${g(r.l)} m. Below the slab each beam is ${v.h - v.t} mm deep.`,
    `V = ${g(r.Vs)} + ${g(r.l)}(${v.b / 1000})(${(v.h - v.t) / 1000}) = ${g(r.Vs)} + ${g(r.Vb)} = ${say(r.V)} m³.`,
  ],

  refs: ['Quantity surveying: concrete of slabs and beams'],

  // Hand-solved: 20 x 12 x 0.12 = 28.8; 3(20) + 5(12) - 15(0.3) = 115.5 m; x 0.3 x 0.38 = 13.167; 41.967.
  reference_instance: { vars: { L: 20, W: 12, t: 120, b: 300, h: 500, n: 3, k: 5 }, answers: ['42.0'] },

  status: 'verified',
  bank_version: null,
};
