// MSTE-PHYS-SCREWJACK-001 — screw jack under a house: force on the handle from the work of one turn.
// Single item. Original scenario and wording (ROADMAP §3).
import { screwJack } from '../../../js/models/screwJack.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-SCREWJACK-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.mechanics',
  archetype: 'Screw jack under a house: force on the handle from the work of one turn',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 20, max: 40, step: 5, unit: 'kN' },
    p: { min: 6, max: 12, step: 1, unit: 'mm' },
    a: { min: 400, max: 800, step: 50, unit: 'mm' },
    n: { min: 18, max: 35, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'one person can push it', test: (v) => { let r; try { r = screwJack(v); } catch { return false; } return r.F >= 80 && r.F <= 500; } },
  ],

  stem: 'A screw jack lifts one corner of a wooden house, which presses on it with {W} kN. One full turn of the screw lifts the load by {p} mm. The screw is turned with a handle {a} mm long, measured from the axis of the screw. Friction is large, and the efficiency is only {n}%.',

  figure: null,
  model: screwJack,
  live: null,

  items: [
    {
      ask: 'What force, square to the handle at its end, lifts the load?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.F0 },
        { name: 'timesEfficiency', value: (v, r) => (r.F0 * v.n) / 100 },
        { name: 'lossOnly', value: (v, r) => (100 * r.F0) / (100 - v.n) },
        { name: 'leftOutPi', value: (v, r) => r.F * Math.PI },
        { name: 'usedDiameter', value: (v, r) => 2 * r.F },
        { name: 'squarePath', value: (v, r) => (100000 * v.W * v.p) / (4 * v.a * v.n) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `In one turn the load rises ${v.p} mm: useful work ${v.W}(1000)(${v.p / 1000}) = ${g(v.W * v.p)} J.`,
    `The end of the handle moves 2π(${v.a / 1000}) = ${g((2 * Math.PI * v.a) / 1000)} m, so the work put in is ${g((2 * Math.PI * v.a) / 1000)}F.`,
    `${v.n / 100}(${g((2 * Math.PI * v.a) / 1000)})F = ${g(v.W * v.p)}, so F = ${say(r.F)} N. The low efficiency is useful here: with less than half, the load cannot turn the screw back by itself.`,
  ],

  refs: ['Physics: work, efficiency, simple machines'],

  // Hand-solved: 400/(3.76991 x 0.25) = 424.4.
  reference_instance: { vars: { W: 40, p: 10, a: 600, n: 25 }, answers: ['424'] },

  status: 'verified',
  bank_version: null,
};
