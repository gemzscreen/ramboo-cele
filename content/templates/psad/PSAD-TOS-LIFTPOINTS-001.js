// PSAD-TOS-LIFTPOINTS-001 — precast beam lifted on two slings: moment at a sling, moment at the middle, best place of the slings.
// Situation. Original scenario and wording (ROADMAP §3).
import { liftPoints } from '../../../js/models/liftPoints.js';
import { figLiftPoints } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-LIFTPOINTS-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Precast beam lifted on two slings: moment at a sling, moment at the middle, best place of the slings',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 9, max: 20, step: 0.5, unit: 'm' },
    a: { min: 1, max: 3, step: 0.1, unit: 'm' },
    w: { min: 3, max: 12, step: 0.5, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the slings are nearer to the ends than the best place', test: (v) => v.a >= 0.09 * v.L && v.a <= 0.17 * v.L },
  ],

  stem: 'A precast concrete beam is {L} m long, has the same section over its whole length and weighs {w} kN/m. A crane lifts it slowly with two upright slings, each {a} m from an end of the beam.',

  figure: figLiftPoints,
  model: liftPoints,
  live: null,

  items: [
    {
      ask: 'Determine the bending moment at a sling, without its sign.',
      pick: 'S', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.S },
        { name: 'eighth', value: (v, r) => r.S / 4 },
        { name: 'slingForce', value: (v, r) => (v.w * v.L * v.a) / 2 },
        { name: 'twoThirds', value: (v, r) => (2 * r.S) / 3 },
        { name: 'threeHalves', value: (v, r) => 1.5 * r.S },
        { name: 'half', value: (v, r) => r.S / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'Determine the bending moment at the middle of the beam.',
      pick: 'C', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'simpleBeam', value: (v, r) => (v.w * v.L * v.L) / 8 },
        { name: 'betweenSlings', value: (v, r) => (v.w * (v.L - 2 * v.a) ** 2) / 8 },
        { name: 'endsAdded', value: (v, r) => (v.w * (v.L - 2 * v.a) ** 2) / 8 + r.S },
        { name: 'endsTwice', value: (v, r) => (v.w * (v.L - 2 * v.a) ** 2) / 8 - 2 * r.S },
        { name: 'slingForceOnly', value: (v, r) => (v.w * v.L * (v.L - 2 * v.a)) / 4 },
        { name: 'fixedEnds', value: (v, r) => (v.w * (v.L - 2 * v.a) ** 2) / 24 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'At which distance from the ends should the slings be, so that both moments are equal in size?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'quarter', value: (v, r) => v.L / 4 },
        { name: 'fifth', value: (v, r) => v.L / 5 },
        { name: 'third', value: (v, r) => v.L / 3 },
        { name: 'eighth', value: (v, r) => v.L / 8 },
        { name: 'sixth', value: (v, r) => v.L / 6 },
        { name: 'rootOfHalf', value: (v, r) => (v.L * (1 - Math.SQRT1_2)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
  ],

  solution: (v, r) => [
    `The part outside a sling is a cantilever: ${v.w}(${v.a})²/2 = ${say(r.S)} kN·m, with tension on top.`,
    `Each sling carries ${v.w}(${v.L})/2 = ${g((v.w * v.L) / 2)} kN. At the middle: ${g((v.w * v.L) / 2)}(${g(v.L / 2)} − ${v.a}) − ${v.w}(${g(v.L / 2)})²/2 = ${say(r.C)} kN·m, with tension at the bottom.`,
    `wb²/2 = wL²/8 − wLb/2 gives b² + Lb − L²/4 = 0, so b = L(√2 − 1)/2 = 0.207L = ${say(r.b)} m. Both moments are then ${g(r.E)} kN·m, only ${g((100 * r.E) / r.C)}% of the middle moment with the slings where they are now. A beam with most of its bars at the bottom is better lifted nearer to its ends, as long as the top does not crack at the slings.`,
  ],

  refs: ['Theory of structures: determinate beams'],

  // Hand-solved: 12 m, 1.4 m, 5 kN/m: 4.9; 48; 2.4853.
  reference_instance: { vars: { L: 12, a: 1.4, w: 5 }, answers: ['4.90', '48.0', '2.49'] },

  status: 'verified',
  bank_version: null,
};
