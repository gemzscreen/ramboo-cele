// PSAD-TOS-CABLEPT-001 — cable with two loads: level pull, sag at the second load, largest pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { cableTwoLoads } from '../../../js/models/cableTwoLoads.js';
import { figCableLoads } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-CABLEPT-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.frames-arches-cables',
  archetype: 'Cable with two loads: level pull, sag at the second load, largest pull',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 3, max: 7, step: 1, unit: 'm' },
    b: { min: 3, max: 8, step: 1, unit: 'm' },
    c: { min: 3, max: 7, step: 1, unit: 'm' },
    P1: { min: 15, max: 60, step: 5, unit: 'kN' },
    P2: { min: 15, max: 60, step: 5, unit: 'kN' },
    y1: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the two loads differ', test: (v) => v.P1 !== v.P2 },
    { rule: 'the sags differ, and are at most a quarter of the span', test: (v) => { let r; try { r = cableTwoLoads(v); } catch { return false; } return Math.abs(r.y2 - v.y1) >= 0.05 * v.y1 && Math.max(r.y2, v.y1) <= (v.a + v.b + v.c) / 4; } },
    { rule: 'the ends pull differently', test: (v) => { let r; try { r = cableTwoLoads(v); } catch { return false; } return Math.abs(r.TA - r.TD) >= 0.02 * r.Tmax; } },
  ],

  stem: 'A light cable hangs between two supports A and D at the same level. It carries a load of {P1} kN at B and a load of {P2} kN at C. Measured horizontally, A to B is {a} m, B to C is {b} m and C to D is {c} m. Point B hangs {y1} m below the supports. Neglect the weight of the cable.',

  figure: figCableLoads,
  model: cableTwoLoads,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal component of the pull in the cable.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedOtherReaction', value: (v, r) => (r.RD * v.a) / v.y1 },
        { name: 'usedLoadForReaction', value: (v, r) => (v.P1 * v.a) / v.y1 },
        { name: 'usedHalfOfLoads', value: (v, r) => ((v.P1 + v.P2) * v.a) / 2 / v.y1 },
        { name: 'invertedSlope', value: (v, r) => (r.RA * v.y1) / v.a },
        { name: 'gaveEndPull', value: (v, r) => r.TA },
      ],
    },
    {
      ask: 'How far below the supports is point C?',
      pick: 'y2', unit: 'm', sig: 3,
      distractors: [
        { name: 'keptSameSag', value: (v, r) => v.y1 },
        { name: 'usedLeftReaction', value: (v, r) => (r.RA * v.c) / r.H },
        { name: 'usedLoad', value: (v, r) => (v.P2 * v.c) / r.H },
        { name: 'scaledByDistance', value: (v, r) => (v.y1 * v.c) / v.a },
        { name: 'leftOutFirstLoad', value: (v, r) => v.y1 + (r.RA * v.b) / r.H },
      ],
    },
    {
      ask: 'Determine the largest pull in the cable.',
      pick: 'Tmax', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveSmallerEnd', value: (v, r) => Math.min(r.TA, r.TD) },
        { name: 'gaveMiddlePart', value: (v, r) => Math.hypot(r.H, r.RA - v.P1) },
        { name: 'addedComponents', value: (v, r) => r.H + Math.max(r.RA, r.RD) },
        { name: 'usedAllLoads', value: (v, r) => Math.hypot(r.H, v.P1 + v.P2) },
        { name: 'gaveLevelPull', value: (v, r) => r.H },
      ],
    },
  ],

  solution: (v, r) => [
    `Moments about D: A<sub>y</sub> = [${v.P1}(${v.b + v.c}) + ${v.P2}(${v.c})]/${v.a + v.b + v.c} = ${g(r.RA)} kN. D<sub>y</sub> = ${v.P1 + v.P2} − ${g(r.RA)} = ${g(r.RD)} kN.`,
    `The cable takes no moment. Moments about B, left part: H(${v.y1}) = ${g(r.RA)}(${v.a}), so H = ${say(r.H)} kN. It is the same in all parts.`,
    `Moments about C, right part: y = ${g(r.RD)}(${v.c})/${g(r.H)} = ${say(r.y2)} m.`,
    `The pull is largest in the steepest part, at the support with the larger reaction: T = √(${g(r.H)}² + ${g(Math.max(r.RA, r.RD))}²) = ${say(r.Tmax)} kN.`,
  ],

  refs: ['Statics: cables with concentrated loads'],

  // Hand-solved: RA 540/15 = 36, H 72; 24(5)/72 = 1.67; √(72² + 36²) = 80.5.
  reference_instance: { vars: { a: 4, b: 6, c: 5, P1: 40, P2: 20, y1: 2 }, answers: ['72.0', '1.67', '80.5'] },

  status: 'verified',
  bank_version: null,
};
