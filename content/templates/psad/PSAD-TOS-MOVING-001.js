// PSAD-TOS-MOVING-001 — two axles crossing a simple span.
// Situation. Original scenario and wording (ROADMAP §3).
import { movingAxles } from '../../../js/models/movingAxles.js';
import { figMovingAxles } from '../../../js/figures/structures.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-TOS-MOVING-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.influence-lines',
  archetype: 'Moving axles on a simple span: largest reaction, critical position, largest moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 8, max: 20, step: 1, unit: 'm' },
    P1: { min: 60, max: 130, step: 10, unit: 'kN' },
    P2: { min: 20, max: 100, step: 10, unit: 'kN' },
    s: { min: 2.5, max: 5, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'spacing at most 40% of the span', test: (v) => v.s <= 0.4 * v.L },
    { rule: 'the lighter axle is 25% to 75% of the heavier one', test: (v) => v.P2 >= 0.25 * v.P1 && v.P2 <= 0.75 * v.P1 },
    { rule: 'both axles together rule: their moment exceeds that of the heavier axle alone by at least 5%', test: (v) => { const r = movingAxles(v); return r.M >= 1.05 * r.Msingle; } },
  ],

  stem: 'A truck crosses a simply supported bridge girder with a span of {L} m. Its two axles put {P1} kN and {P2} kN on the girder and are {s} m apart. '
    + 'The truck may cross in either direction. Neglect impact and the weight of the girder.',

  figure: figMovingAxles,
  model: movingAxles,
  live: null,

  items: [
    {
      ask: 'Determine the largest reaction that the truck can cause at a support.',
      pick: 'Vmax', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTotalLoad', value: (v, r) => r.R },
        { name: 'putTheLighterAxleAtTheSupport', value: (v, r) => v.P2 + (v.P1 * (v.L - v.s)) / v.L },
        { name: 'splitTheLoadEqually', value: (v, r) => r.R / 2 },
        { name: 'countedTheHeavierAxleOnly', value: (v, r) => v.P1 },
        { name: 'usedSpacingAsArm', value: (v, r) => v.P1 + (v.P2 * v.s) / v.L },
      ],
    },
    {
      ask: 'The moment in the girder is largest when the heavier axle stands at a certain point. How far is this point from the nearer support?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'tookMidspan', value: (v, r) => v.L / 2 },
        { name: 'usedFullDistanceToTheResultant', value: (v, r) => v.L / 2 - r.e },
        { name: 'tookHalfTheSpacing', value: (v, r) => v.L / 2 - v.s / 2 },
        { name: 'usedDistanceFromTheLighterAxle', value: (v, r) => v.L / 2 - (v.s - r.e) / 2 },
        { name: 'tookQuarterOfTheSpacing', value: (v, r) => v.L / 2 - v.s / 4 },
      ],
    },
    {
      ask: 'Determine the largest bending moment that the truck can cause in the girder.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'putTheHeavierAxleAtMidspan', value: (v, r) => (r.R * v.L) / 4 - (v.P2 * v.s) / 2 },
        { name: 'countedTheHeavierAxleOnly', value: (v, r) => r.Msingle },
        { name: 'treatedAsOneLoadAtMidspan', value: (v, r) => (r.R * v.L) / 4 },
        { name: 'usedFullDistanceToTheResultant', value: (v, r) => (r.R * (v.L - 2 * r.e) ** 2) / (4 * v.L) },
        { name: 'centredTheTwoAxles', value: (v, r) => (r.R * (v.L - v.s)) / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `The reaction is largest with the heavier axle just at the support and the other one on the span: R = ${v.P1} + ${v.P2}(${v.L} − ${v.s})/${v.L} = ${f(r.Vmax)} kN.`,
    `Resultant of the axles: ${v.P1} + ${v.P2} = ${r.R} kN, at ${v.P2}(${v.s})/${r.R} = ${g(r.e)} m from the heavier axle.`,
    `The moment under an axle is largest when the middle of the span lies halfway between that axle and the resultant. The heavier axle is then ${v.L}/2 − ${g(r.e)}/2 = ${f(r.x)} m from the nearer support.`,
    `The resultant is then also ${g(r.x)} m from the far support, so the reaction at the nearer support is ${r.R}(${g(r.x)})/${v.L} = ${g((r.R * r.x) / v.L)} kN, and the largest moment is M = ${g((r.R * r.x) / v.L)}(${g(r.x)}) = ${f(r.M)} kN·m. No axle lies between that support and the heavier one.`,
    `Check: the heavier axle alone at midspan gives ${v.P1}(${v.L})/4 = ${g(r.Msingle)} kN·m, which is less.`,
  ],

  refs: ['Influence line of a reaction', 'Absolute maximum moment under a series of moving loads'],

  // Hand-solved: R = 80 + 40(0.7) = 108; e = 120/120 = 1; x = 4.5; M = 120(4.5)/10 x 4.5 = 243.
  reference_instance: { vars: { L: 10, P1: 80, P2: 40, s: 3 }, answers: ['108', '4.50', '243'] },

  status: 'verified',
  bank_version: null,
};
