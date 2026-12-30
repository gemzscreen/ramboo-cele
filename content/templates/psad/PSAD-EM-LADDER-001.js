// PSAD-EM-LADDER-001 — ladder on a smooth wall and a rough floor: wall force, floor reaction, least friction.
// Situation. Original scenario and wording (ROADMAP §3).
import { ladderOnWall } from '../../../js/models/ladderOnWall.js';
import { figLadder } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-EM-LADDER-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Ladder on a smooth wall and a rough floor: wall force, floor reaction, least friction',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 4, max: 7, step: 0.5, unit: 'm' },
    theta: { min: 55, max: 72, step: 1, unit: '°' },
    W: { min: 150, max: 300, step: 10, unit: 'N' },
    P: { min: 600, max: 900, step: 20, unit: 'N' },
    s: { min: 2.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the painter stands at 55% to 90% of the length', test: (v) => v.s / v.L >= 0.55 && v.s / v.L <= 0.9 },
  ],

  stem: 'A uniform ladder {L} m long and weighing {W} N leans on a smooth vertical wall at an angle of {theta}° with the level floor. A painter who weighs {P} N stands on it, {s} m from its foot measured along the ladder. Friction at the floor keeps the ladder from slipping.',

  figure: figLadder,
  model: ladderOnWall,
  live: null,

  items: [
    {
      ask: 'Determine the force of the wall on the ladder.',
      pick: 'wall', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutTheLadder', value: (v, r) => (v.P * v.s) / (v.L * Math.tan((v.theta * Math.PI) / 180)) },
        { name: 'usedTheWholeWeightAtMidlength', value: (v, r) => r.N / (2 * Math.tan((v.theta * Math.PI) / 180)) },
        { name: 'invertedTheTangent', value: (v, r) => r.wall * Math.tan((v.theta * Math.PI) / 180) ** 2 },
        { name: 'putPainterAtTheTop', value: (v, r) => (v.W / 2 + v.P) / Math.tan((v.theta * Math.PI) / 180) },
        { name: 'leftOutTheSlope', value: (v, r) => (v.W / 2 + (v.P * v.s) / v.L) },
      ],
    },
    {
      ask: 'Determine the total reaction of the floor on the ladder.',
      pick: 'floor', unit: 'N', sig: 3,
      distractors: [
        { name: 'gaveVerticalPart', value: (v, r) => r.N },
        { name: 'addedTheParts', value: (v, r) => r.N + r.wall },
        { name: 'leftLadderOutOfTheVertical', value: (v, r) => Math.hypot(v.P, r.wall) },
        { name: 'subtractedTheParts', value: (v, r) => r.N - r.wall },
        { name: 'tookDifferenceOfSquares', value: (v, r) => Math.sqrt(Math.abs(r.N ** 2 - r.wall ** 2)) },
      ],
    },
    {
      ask: 'What is the least coefficient of friction at the floor that keeps the ladder in place?',
      pick: 'mu', unit: '', sig: 3,
      distractors: [
        { name: 'dividedByPainterOnly', value: (v, r) => r.wall / v.P },
        { name: 'usedCotangent', value: (v, r) => 1 / Math.tan((v.theta * Math.PI) / 180) },
        { name: 'usedHalfTheCotangent', value: (v, r) => 0.5 / Math.tan((v.theta * Math.PI) / 180) },
        { name: 'dividedByTotalReaction', value: (v, r) => r.wall / r.floor },
        { name: 'invertedTheRatio', value: (v, r) => r.N / r.wall },
      ],
    },
  ],

  solution: (v, r) => [
    `The smooth wall pushes straight out, with a force R at the height ${v.L} sin ${v.theta}°.`,
    `Moments about the foot: R(${v.L} sin ${v.theta}°) = ${v.W}(${v.L}/2)(cos ${v.theta}°) + ${v.P}(${v.s})(cos ${v.theta}°), so R = (${g((v.W * v.L) / 2)} + ${g(v.P * v.s)})/(${v.L} tan ${v.theta}°) = ${f(r.wall)} N.`,
    `The floor carries N = ${v.W} + ${v.P} = ${g(r.N)} N upward and friction F = R = ${g(r.wall)} N toward the wall. Total: √(${g(r.N)}² + ${g(r.wall)}²) = ${f(r.floor)} N.`,
    `Least coefficient: μ = F/N = ${g(r.wall)}/${g(r.N)} = ${f(r.mu)}.`,
  ],

  refs: ['Statics: ΣFx = 0, ΣFy = 0, ΣM = 0 for a rigid body; friction F ≤ μN'],

  // Hand-solved: R = (500 + 2800)/(5 tan 60°) = 381.05; floor √(900² + 381.05²) = 977.3; μ = 0.4234.
  reference_instance: { vars: { L: 5, theta: 60, W: 200, P: 700, s: 4 }, answers: ['381', '977', '0.423'] },

  status: 'verified',
  bank_version: null,
};
