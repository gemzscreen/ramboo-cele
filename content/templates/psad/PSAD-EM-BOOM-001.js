// PSAD-EM-BOOM-001 — boom held by a level rope: pull, hinge reaction, compression near the top.
// Situation. Original scenario and wording (ROADMAP §3).
import { tiedBoom } from '../../../js/models/tiedBoom.js';
import { figTiedBoom } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-BOOM-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Boom held by a level rope: pull, hinge reaction, compression near the top',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 5, max: 12, step: 1, unit: 'm' },
    q: { min: 35, max: 65, step: 5, unit: '°' },
    W: { min: 4, max: 14, step: 1, unit: 'kN' },
    Q: { min: 15, max: 60, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the weight is 10 to 50% of the load', test: (v) => v.W >= 0.1 * v.Q && v.W <= 0.5 * v.Q },
    { rule: 'sine and cosine differ', test: (v) => v.q !== 45 },
  ],

  stem: 'A straight uniform boom {L} m long is hinged at its foot beside a wall and leans away from the wall at {q}° above the horizontal. A level rope runs from the top of the boom to the wall. The boom weighs {W} kN and a load of {Q} kN hangs from its top. Neglect the weight of the rope.',

  figure: figTiedBoom,
  model: tiedBoom,
  live: null,

  items: [
    {
      ask: 'Determine the pull in the rope.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => v.Q / Math.tan((v.q * Math.PI) / 180) },
        { name: 'putWeightAtTop', value: (v, r) => (v.Q + v.W) / Math.tan((v.q * Math.PI) / 180) },
        { name: 'invertedSlope', value: (v, r) => (v.Q + v.W / 2) * Math.tan((v.q * Math.PI) / 180) },
        { name: 'usedCosine', value: (v, r) => (v.Q + v.W / 2) * Math.cos((v.q * Math.PI) / 180) },
        { name: 'usedSine', value: (v, r) => (v.Q + v.W / 2) / Math.sin((v.q * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the total reaction at the hinge.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveVerticalOnly', value: (v, r) => v.W + v.Q },
        { name: 'addedBoth', value: (v, r) => r.T + v.W + v.Q },
        { name: 'leftOutWeight', value: (v, r) => Math.hypot(r.T, v.Q) },
        { name: 'tookItAlongBoom', value: (v, r) => (v.W + v.Q) / Math.sin((v.q * Math.PI) / 180) },
        { name: 'gaveHorizontalOnly', value: (v, r) => r.T },
        { name: 'subtractedPull', value: (v, r) => Math.abs(v.W + v.Q - r.T) },
      ],
    },
    {
      ask: 'Determine the compression in the boom just below its top.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutRope', value: (v, r) => v.Q * Math.sin((v.q * Math.PI) / 180) },
        { name: 'leftOutLoad', value: (v, r) => r.T * Math.cos((v.q * Math.PI) / 180) },
        { name: 'swappedSineAndCosine', value: (v, r) => v.Q * Math.cos((v.q * Math.PI) / 180) + r.T * Math.sin((v.q * Math.PI) / 180) },
        { name: 'gaveFoot', value: (v, r) => r.N + v.W * Math.sin((v.q * Math.PI) / 180) },
        { name: 'combinedAtRightAngle', value: (v, r) => Math.hypot(r.T, v.Q) },
        { name: 'subtractedRope', value: (v, r) => Math.abs(v.Q * Math.sin((v.q * Math.PI) / 180) - r.T * Math.cos((v.q * Math.PI) / 180)) },
      ],
    },
  ],

  solution: (v, r) => [
    `Moments about the hinge, with the length of the boom canceling out: T sin ${v.q}° = ${v.Q} cos ${v.q}° + ${v.W}(½) cos ${v.q}°.`,
    `T = (${v.Q} + ${v.W}/2)/tan ${v.q}° = ${say(r.T)} kN.`,
    `The hinge carries ${g(r.T)} kN level and ${v.W} + ${v.Q} = ${v.W + v.Q} kN upward. Together: √(${g(r.T)}² + ${v.W + v.Q}²) = ${say(r.R)} kN, at ${g(r.dir)}° above the horizontal. This is not along the boom, because the weight of the boom acts between its two ends.`,
    `Just below the top, take the parts of the load and the pull along the boom: ${v.Q} sin ${v.q}° + ${g(r.T)} cos ${v.q}° = ${say(r.N)} kN of compression.`,
  ],

  refs: ['Engineering mechanics: equilibrium of a rigid body in a plane'],

  // Hand-solved: 33/tan 50° = 27.7; √(27.69² + 36²) = 45.4; 22.98 + 17.80 = 40.8.
  reference_instance: { vars: { L: 8, q: 50, W: 6, Q: 30 }, answers: ['27.7', '45.4', '40.8'] },

  status: 'verified',
  bank_version: null,
};
