// PSAD-CODE-SIGNWIND-001 — wind on a sign board on two posts: force, moment at the foot of a post, plastic modulus.
// Situation. Original scenario and wording (ROADMAP §3).
import { billboardWind } from '../../../js/models/billboardWind.js';
import { figSignBoard } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-SIGNWIND-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.wind-loads',
  archetype: 'Wind on a sign board on two posts: force, moment at the foot of a post, plastic modulus',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 5, max: 12, step: 0.5, unit: 'm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    c: { min: 2, max: 7, step: 0.5, unit: 'm' },
    q: { min: 1.2, max: 2.8, step: 0.1, unit: 'kPa' },
    Cf: { min: 1.6, max: 1.8, step: 0.05, unit: '' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the board is wider than high', test: (v) => v.b >= 1.5 * v.h },
    { rule: 'the plastic modulus is 300 to 3000 thousand mm³', test: (v) => { let r; try { r = billboardWind(v); } catch { return false; } return r.Z >= 300 && r.Z <= 3000; } },
  ],

  stem: 'A solid sign board {b} m wide and {h} m high stands on two equal steel posts, fixed at the ground. The bottom edge of the board is {c} m above the ground. For strength design the wind has a velocity pressure of {q} kPa at the board. The gust effect factor is 0.85 and the force coefficient of the board is {Cf}. Take the wind force at the center of the board, shared equally by the posts. Neglect the wind on the posts and all weights. The steel has F<sub>y</sub> = {Fy} MPa, and the posts are compact and do not buckle sideways.',

  figure: figSignBoard,
  model: billboardWind,
  live: null,

  items: [
    {
      ask: 'Determine the wind force on the board.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutGustFactor', value: (v, r) => r.F / 0.85 },
        { name: 'leftOutForceCoefficient', value: (v, r) => r.F / v.Cf },
        { name: 'usedPressureOnly', value: (v, r) => v.q * v.b * v.h },
        { name: 'dividedByGustFactor', value: (v, r) => r.F / 0.85 ** 2 },
        { name: 'usedAreaDownToGround', value: (v, r) => (r.F * (v.c + v.h)) / v.h },
        { name: 'usedLoadFactor', value: (v, r) => 1.6 * r.F },
      ],
    },
    {
      ask: 'Determine the bending moment at the foot of one post.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedOnePost', value: (v, r) => 2 * r.M },
        { name: 'usedArmToBottomEdge', value: (v, r) => (r.F * v.c) / 2 },
        { name: 'usedArmToTop', value: (v, r) => (r.F * (v.c + v.h)) / 2 },
        { name: 'usedHalfOfWholeHeight', value: (v, r) => (r.F * (v.c + v.h)) / 4 },
        { name: 'addedWholeAndHalf', value: (v, r) => (r.F * (v.c + v.h)) / 2 + (r.F * v.h) / 4 },
        { name: 'leftOutGustFactor', value: (v, r) => r.M / 0.85 },
      ],
    },
    {
      ask: 'Determine the least plastic section modulus of one post, with φ = 0.90.',
      pick: 'Z', unit: '10³ mm³', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => 0.9 * r.Z },
        { name: 'usedPhiTwice', value: (v, r) => r.Z / 0.9 },
        { name: 'usedTwoThirdsOfYield', value: (v, r) => (1000 * r.M) / (0.66 * v.Fy) },
        { name: 'usedBothPosts', value: (v, r) => 2 * r.Z },
        { name: 'usedSixTenthsOfYield', value: (v, r) => (1000 * r.M) / (0.6 * v.Fy) },
        { name: 'usedArmToBottomEdge', value: (v, r) => (r.Z * v.c) / (v.c + v.h / 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Wind force: F = qGC<sub>f</sub>A = ${v.q}(0.85)(${v.Cf})(${v.b})(${v.h}) = ${say(r.F)} kN.`,
    `The center of the board is ${v.c} + ${v.h}/2 = ${g(v.c + v.h / 2)} m above the ground. Each post takes half: M = (${g(r.F)}/2)(${g(v.c + v.h / 2)}) = ${say(r.M)} kN·m.`,
    `φF<sub>y</sub>Z = M: Z = ${g(r.M)}(10⁶)/[0.90(${v.Fy})] = ${say(r.Z)} × 10³ mm³.`,
  ],

  refs: ['NSCP 2015 Section 207E: solid freestanding signs, F = qGC_fA', 'NSCP 2015 Section 506.2: flexure, yielding'],

  // Hand-solved: 1.8(0.85)(1.8)(32) = 88.13; 44.06(7) = 308.4; 308.4/0.2232 = 1382.
  reference_instance: { vars: { b: 8, h: 4, c: 5, q: 1.8, Cf: 1.8, Fy: 248 }, answers: ['88.1', '308', '1380'] },

  status: 'verified',
  bank_version: null,
};
