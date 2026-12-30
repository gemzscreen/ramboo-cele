// PSAD-EM-STEPLADDER-001 — step ladder with a tie: force on the floor, pull in the tie, force in the hinge.
// Situation. Original scenario and wording (ROADMAP §3).
import { stepLadder } from '../../../js/models/stepLadder.js';
import { figStepLadder } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-STEPLADDER-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Step ladder with a tie: force on the floor, pull in the tie, force in the hinge',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 0.6, max: 1, step: 0.05, unit: 'kN' },
    a: { min: 0.5, max: 0.9, step: 0.1, unit: 'm' },
    h: { min: 2, max: 3.2, step: 0.2, unit: 'm' },
    t: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    y: { min: 1, max: 2.4, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the person stands above the tie and below the top', test: (v) => v.y >= v.t + 0.3 && v.y <= v.h - 0.4 },
  ],

  stem: 'A step ladder stands on a smooth, level floor, with its front leg on the left. Its two equal legs are hinged together at the top, {h} m above the floor, and their feet are {a} m to the left and to the right of the point below the hinge. A level tie rod joins the legs {t} m above the floor. A person who weighs {W} kN stands on the front leg, {y} m above the floor. Neglect the weight of the ladder.',

  figure: figStepLadder,
  model: stepLadder,
  live: null,

  items: [
    {
      ask: 'Determine the force of the floor on the foot of the front leg.',
      pick: 'RA', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveRear', value: (v, r) => r.RB },
        { name: 'sharedEqually', value: (v, r) => v.W / 2 },
        { name: 'usedRatioOfHeight', value: (v, r) => (v.W * v.y) / v.h },
        { name: 'usedRemainder', value: (v, r) => v.W * (1 - v.y / v.h) },
        { name: 'gaveWhole', value: (v, r) => v.W },
        { name: 'usedTie', value: (v, r) => v.W * (1 - v.t / (2 * v.h)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.RA) >= 0.05 * Math.abs(r.RA),
    },
    {
      ask: 'Determine the pull in the tie rod.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHeightOfTie', value: (v, r) => (r.RB * v.a) / v.t },
        { name: 'usedWholeHeight', value: (v, r) => (r.RB * v.a) / v.h },
        { name: 'usedFrontFoot', value: (v, r) => (r.RA * v.a) / (v.h - v.t) },
        { name: 'usedWholeSpread', value: (v, r) => (2 * r.RB * v.a) / (v.h - v.t) },
        { name: 'invertedRatio', value: (v, r) => (r.RB * (v.h - v.t)) / (2 * v.a) },
        { name: 'usedHalfWeight', value: (v, r) => (v.W * v.a) / (2 * (v.h - v.t)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.05 * Math.abs(r.T),
    },
    {
      ask: 'Determine the resultant force in the hinge at the top.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveRearFoot', value: (v, r) => r.RB },
        { name: 'addedParts', value: (v, r) => r.RB + r.T },
        { name: 'gaveTie', value: (v, r) => r.T },
        { name: 'usedFrontFoot', value: (v, r) => Math.hypot(r.RA, r.T) },
        { name: 'subtractedSquares', value: (v, r) => Math.sqrt(Math.max(r.RB * r.RB - r.T * r.T, 0)) },
        { name: 'usedHalfWeight', value: (v, r) => Math.hypot(v.W / 2, r.T) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
  ],

  solution: (v, r) => [
    `The person is ${v.a}(${v.y}/${v.h}) = ${g((v.a * v.y) / v.h)} m from the front foot, measured level. Moments about the front foot: R<sub>B</sub>(${2 * v.a}) = ${v.W}(${g((v.a * v.y) / v.h)}), so the floor carries R<sub>B</sub> = ${g(r.RB)} kN at the rear foot and R<sub>A</sub> = ${v.W} − ${g(r.RB)} = ${say(r.RA)} kN at the front foot.`,
    `Take the rear leg alone. Moments about the hinge: T(${v.h} − ${v.t}) = ${g(r.RB)}(${v.a}), so T = ${say(r.T)} kN.`,
    `On the rear leg the hinge must balance the floor, ${g(r.RB)} kN upright, and the tie, ${g(r.T)} kN level: √(${g(r.RB)}² + ${g(r.T)}²) = ${say(r.H)} kN.`,
  ],

  refs: ['Statics: frames with hinges'],

  // Hand-solved: 0.533; 0.107; 0.287.
  reference_instance: { vars: { W: 0.8, a: 0.6, h: 2.4, t: 0.9, y: 1.6 }, answers: ['0.533', '0.107', '0.287'] },

  status: 'verified',
  bank_version: null,
};
