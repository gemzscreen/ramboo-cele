// PSAD-FTG-PILECAP-001 — cap on six piles with a moment: largest and least pile load, moment in the cap.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileCap } from '../../../js/models/pileCap.js';
import { figPileCap } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-PILECAP-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Cap on six piles with a moment: largest and least pile load, moment in the cap',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 2400, max: 6000, step: 100, unit: 'kN' },
    M: { min: 200, max: 900, step: 25, unit: 'kN·m' },
    s: { min: 1.1, max: 1.6, step: 0.1, unit: 'm' },
    c: { min: 0.4, max: 0.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the moment changes a pile load by 10 to 60%', test: (v) => { const x = (6 * v.M) / (4 * v.s * v.P); return x >= 0.1 && x <= 0.6; } },
    { rule: 'the outer piles are clear of the column', test: (v) => v.s >= v.c / 2 + 0.6 },
  ],

  stem: 'A square column {c} m on a side stands at the center of a rigid cap on six equal vertical piles. The piles are in three parallel lines of two, and the lines are {s} m apart, with the middle line under the center of the column. The factored load on the piles is {P} kN, including the weight of the cap, and a factored moment of {M} kN·m tilts the cap toward one of the outer lines.',

  figure: figPileCap,
  model: pileCap,
  live: null,

  items: [
    {
      ask: 'Determine the largest load on a pile.',
      pick: 'most', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveAverage', value: (v, r) => r.avg },
        { name: 'usedTwoPiles', value: (v, r) => r.avg + v.M / (2 * v.s) },
        { name: 'usedSixPiles', value: (v, r) => r.avg + v.M / (6 * v.s) },
        { name: 'usedOneArm', value: (v, r) => r.avg + v.M / v.s },
        { name: 'gaveLeast', value: (v, r) => r.least },
      ],
    },
    {
      ask: 'Determine the least load on a pile.',
      pick: 'least', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveAverage', value: (v, r) => r.avg },
        { name: 'usedTwoPiles', value: (v, r) => r.avg - v.M / (2 * v.s) },
        { name: 'usedSixPiles', value: (v, r) => r.avg - v.M / (6 * v.s) },
        { name: 'gaveLargest', value: (v, r) => r.most },
        { name: 'usedEightPiles', value: (v, r) => r.avg - v.M / (8 * v.s) },
      ],
    },
    {
      ask: 'Determine the factored moment in the cap at the face of the column, on the more loaded side. Neglect the weight of the cap in this moment.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedColumnCenter', value: (v, r) => 2 * r.most * v.s },
        { name: 'usedOnePile', value: (v, r) => r.Mu / 2 },
        { name: 'usedAverageLoad', value: (v, r) => 2 * r.avg * r.arm },
        { name: 'usedFarFace', value: (v, r) => 2 * r.most * (v.s + v.c / 2) },
        { name: 'usedThreePiles', value: (v, r) => 1.5 * r.Mu },
      ],
    },
  ],

  solution: (v, r) => [
    `Average load: ${v.P}/6 = ${g(r.avg)} kN.`,
    `Only the four outer piles are away from the axis: Σx² = 4(${v.s})² = ${g(4 * v.s ** 2)} m². The moment adds or takes away Mx/Σx² = ${v.M}(${v.s})/${g(4 * v.s ** 2)} = ${g(r.turn)} kN.`,
    `Largest: ${g(r.avg)} + ${g(r.turn)} = ${say(r.most)} kN. Least: ${g(r.avg)} − ${g(r.turn)} = ${say(r.least)} kN.`,
    `The outer line is ${v.s} − ${v.c}/2 = ${g(r.arm)} m from the face of the column: M<sub>u</sub> = 2(${g(r.most)})(${g(r.arm)}) = ${say(r.Mu)} kN·m.`,
  ],

  refs: ['Pile loads in a rigid cap: P/n ± Mx/Σx²', 'NSCP 2015 Section 413.2.7 — critical section for moment in footings and pile caps'],

  // Hand-solved: 700 + 630(1.2)/5.76 = 831.25; 700 − 131.25 = 568.75; 2(831.25)(0.95) = 1579.4.
  reference_instance: { vars: { P: 4200, M: 630, s: 1.2, c: 0.5 }, answers: ['831', '569', '1580'] },

  status: 'verified',
  bank_version: null,
};
