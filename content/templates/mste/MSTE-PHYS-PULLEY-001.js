// MSTE-PHYS-PULLEY-001 — block on a rough table pulled by a hanging mass: tension in the cord.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { blockAndWeight } from '../../../js/models/blockAndWeight.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-PHYS-PULLEY-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Block on a rough table pulled by a hanging mass: tension in the cord',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m1: { min: 10, max: 40, step: 2, unit: 'kg' },
    m2: { min: 6, max: 30, step: 2, unit: 'kg' },
    mu: { min: 0.1, max: 0.35, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'acceleration between 1 and 6 m/s²', test: (v) => { const a = (9.81 * (v.m2 - v.mu * v.m1)) / (v.m1 + v.m2); return a >= 1 && a <= 6; } },
    { rule: 'the masses differ', test: (v) => v.m1 !== v.m2 },
  ],

  stem: 'A {m1} kg block slides on a level table. A light cord runs from it, level, over a smooth light pulley at the edge to a {m2} kg mass that hangs freely. The coefficient of kinetic friction between the block and the table is {mu}. The mass is moving down. Use g = 9.81 m/s².',

  figure: null,
  model: blockAndWeight,
  live: null,

  items: [
    {
      ask: 'Determine the tension in the cord.',
      pick: 'T', unit: 'N', sig: 3,
      distractors: [
        { name: 'gaveWeightOfTheMass', value: (v, r) => 9.81 * v.m2 },
        { name: 'leftOutFriction', value: (v, r) => (9.81 * v.m1 * v.m2) / (v.m1 + v.m2) },
        { name: 'gaveFriction', value: (v, r) => r.friction },
        { name: 'addedTheAcceleration', value: (v, r) => v.m2 * (9.81 + r.a) },
        { name: 'gaveNetForceOnTheBlock', value: (v, r) => v.m1 * r.a },
      ],
    },
  ],

  solution: (v, r) => [
    `Friction on the block: ${v.mu}(${v.m1})(9.81) = ${g(r.friction)} N.`,
    `Both move with the same acceleration: a = [${v.m2}(9.81) − ${g(r.friction)}]/(${v.m1} + ${v.m2}) = ${g(r.a)} m/s².`,
    `Hanging mass: ${v.m2}(9.81) − T = ${v.m2}(${g(r.a)}), so T = ${f(r.T)} N.`,
  ],

  refs: ['Newton’s second law for connected bodies'],

  // Hand-solved: a = (98.1 - 31.392)/26 = 2.56569; T = 10(7.24431) = 72.44.
  reference_instance: { vars: { m1: 16, m2: 10, mu: 0.2 }, answers: ['72.4'] },

  status: 'verified',
  bank_version: null,
};
