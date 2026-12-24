// MSTE-CM-DEWATER-001 — flooded pit with water still coming in: time to pump it out.
// Single item. Original scenario and wording (ROADMAP §3).
import { pitPumping } from '../../../js/models/pitPumping.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-DEWATER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Flooded pit with water still coming in: time to pump it out',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A: { min: 150, max: 800, step: 10, unit: 'm²' },
    h: { min: 0.8, max: 3, step: 0.1, unit: 'm' },
    n: { min: 2, max: 4, step: 1, unit: 'pumps' },
    q: { min: 12, max: 35, step: 1, unit: 'L/s' },
    i: { min: 5, max: 30, step: 1, unit: 'L/s' },
  },
  constraints: [
    { rule: 'the inflow takes a fifth to a half of the pumps', test: (v) => v.i >= 0.2 * v.n * v.q && v.i <= 0.5 * v.n * v.q },
    { rule: 'it takes 1 to 30 hours', test: (v) => { let r; try { r = pitPumping(v); } catch { return false; } return r.t >= 1 && r.t <= 30; } },
  ],

  stem: 'After a storm, a foundation pit with upright sides and a plan area of {A} m² holds {h} m of water. Groundwater keeps flowing in at a steady {i} L/s. {n} pumps start together, and each moves {q} L/s.',

  figure: null,
  model: pitPumping,
  live: null,

  items: [
    {
      ask: 'In how many hours is the pit empty?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'leftOutInflow', value: (v, r) => r.V / (3.6 * v.n * v.q) },
        { name: 'addedInflow', value: (v, r) => r.V / (3.6 * (v.n * v.q + v.i)) },
        { name: 'onePump', value: (v, r) => r.V / (3.6 * v.q) },
        { name: 'inflowTwice', value: (v, r) => r.V / (3.6 * Math.max(v.n * v.q - 2 * v.i, 0.4 * r.N)) },
        { name: 'halfOnly', value: (v, r) => r.t / 2 },
        { name: 'inflowAlone', value: (v, r) => r.V / (3.6 * v.i) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Water: ${v.A}(${v.h}) = ${g(r.V)} m³ = ${g(1000 * r.V)} L.`,
    `The volume of water falls by ${v.n}(${v.q}) − ${v.i} = ${r.N} L/s.`,
    `Time: ${g(1000 * r.V)}/${r.N} = ${g((1000 * r.V) / r.N)} s = ${say(r.t)} h. After that, ${Math.ceil(v.i / v.q) === 1 ? 'one pump is' : `${Math.ceil(v.i / v.q)} pumps are`} enough to keep the pit dry.`,
  ],

  refs: ['Construction methods: dewatering'],

  // Hand-solved: 540/(3.6 x 30).
  reference_instance: { vars: { A: 300, h: 1.8, n: 2, q: 20, i: 10 }, answers: ['5.00'] },

  status: 'verified',
  bank_version: null,
};
