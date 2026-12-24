// MSTE-NM-MIDPOINT-001 — tank with an inflow and an outlet: depth by one step of the midpoint method.
// Single item. Original scenario and wording (ROADMAP §3).
import { midpointTank } from '../../../js/models/midpointTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-MIDPOINT-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.numerical-ode',
  archetype: 'Tank with an inflow and an outlet: depth by one step of the midpoint method',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 1, max: 3, step: 0.2, unit: 'm/h' },
    b: { min: 0.4, max: 1.2, step: 0.1, unit: '' },
    h0: { min: 0.5, max: 2.5, step: 0.25, unit: 'm' },
    s: { min: 0.5, max: 1.5, step: 0.5, unit: 'h' },
  },
  constraints: [
    { rule: 'the factor is not 1', test: (v) => v.b !== 1 },
    { rule: 'the depth changes clearly', test: (v) => { let r; try { r = midpointTank(v); } catch { return false; } return Math.abs(r.h - v.h0) >= 0.3 && Math.abs(r.h - r.he) >= 0.045 * r.h && r.h >= 0.4; } },
  ],

  stem: 'Water runs into a tank with vertical sides at a steady rate and leaves through an outlet at the bottom. The depth h in meters follows dh/dt = {a} − {b}√h, with t in hours. At the start the depth is {h0} m.',

  figure: null,
  model: midpointTank,
  live: null,

  items: [
    {
      ask: 'Estimate the depth after {s} h with one step of the midpoint method.',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'euler', value: (v, r) => r.he },
        { name: 'halfway', value: (v, r) => r.hm },
        { name: 'changeOnly', value: (v, r) => Math.abs(r.k2 * v.s) },
        { name: 'meanOfBoth', value: (v, r) => (r.he + r.h) / 2 },
        { name: 'halfStep', value: (v, r) => v.h0 + (r.k2 * v.s) / 2 },
        { name: 'noOutlet', value: (v, r) => v.h0 + v.a * v.s },
        { name: 'bothAdded', value: (v, r) => r.he + r.h - v.h0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.02 * r.h,
    },
  ],

  solution: (v, r) => [
    `First slope: ${v.a} − ${v.b}√${v.h0} = ${g(r.k1)} m/h.`,
    `Halfway through the step: h = ${v.h0} + ${g(r.k1)}(${g(v.s / 2)}) = ${g(r.hm)} m. Slope there: ${v.a} − ${v.b}√${g(r.hm)} = ${g(r.k2)} m/h.`,
    `Use this second slope for the whole step from the start: h = ${v.h0} + ${g(r.k2)}(${v.s}) = ${say(r.h)} m. One Euler step would give ${g(r.he)} m.`,
  ],

  refs: ['Numerical methods: midpoint method for differential equations'],

  // Hand-solved: k1 = 1.2, halfway 1.6, k2 = 2 - 0.8(1.26491) = 0.98807: 1.988 m.
  reference_instance: { vars: { a: 2, b: 0.8, h0: 1, s: 1 }, answers: ['1.99'] },

  status: 'verified',
  bank_version: null,
};
