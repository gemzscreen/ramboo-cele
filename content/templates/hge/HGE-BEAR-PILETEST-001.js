// HGE-BEAR-PILETEST-001 — load test of a pile: shortening of the pile, settlement of the offset line, failure load.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileTest } from '../../../js/models/pileTest.js';
import { figPileTest } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-PILETEST-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Load test of a pile: shortening of the pile, settlement of the offset line, failure load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 300, max: 450, step: 50, unit: 'mm' },
    L: { min: 10, max: 24, step: 1, unit: 'm' },
    E: { min: 24, max: 29, step: 1, unit: 'GPa' },
    P1: { min: 1000, max: 2400, step: 100, unit: 'kN' },
    P2: { min: 1200, max: 2800, step: 100, unit: 'kN' },
    s1: { min: 6, max: 16, step: 0.5, unit: 'mm' },
    s2: { min: 22, max: 50, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'one load step', test: (v) => v.P2 - v.P1 >= 200 && v.P2 - v.P1 <= 400 },
    { rule: 'the stress in the pile is 7 to 16 MPa', test: (v) => 1000 * v.P1 >= 7 * v.b * v.b && 1000 * v.P2 <= 16 * v.b * v.b },
    { rule: 'the lines cross well between the readings', test: (v) => { let r; try { r = pileTest(v); } catch { return false; } return v.s1 >= 1.05 * r.d1 && v.s1 <= 0.93 * r.o1 && v.s2 >= 1.2 * r.o2 && r.Pf >= v.P1 + 0.15 * (v.P2 - v.P1) && r.Pf <= v.P1 + 0.8 * (v.P2 - v.P1); } },
  ],

  stem: 'A square concrete pile with a side of {b} mm and a length of {L} m is tested. E = {E} GPa. Its head sinks {s1} mm under {P1} kN and {s2} mm under the next load of {P2} kN. By the offset method, the pile fails at the load for which the settlement of the head reaches PL/(AE) + 4 mm + b/120, with b in millimeters. Take the settlement between the two readings as a straight line.',

  figure: figPileTest,
  model: pileTest,
  live: null,

  items: [
    {
      ask: 'By how much would the pile shorten under {P1} kN if the whole load reached its toe?',
      pick: 'd1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'halfLoad', value: (v, r) => r.d1 / 2 },
        { name: 'roundPile', value: (v, r) => (4 * r.d1) / Math.PI },
        { name: 'secondLoad', value: (v, r) => r.c * v.P2 },
        { name: 'measured', value: (v, r) => v.s1 },
        { name: 'withOffset', value: (v, r) => r.o1 },
        { name: 'growingFriction', value: (v, r) => (2 * r.d1) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d1) >= 0.03 * r.d1,
    },
    {
      ask: 'What settlement of the head would mean failure at {P1} kN?',
      pick: 'o1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noFixedPart', value: (v, r) => r.d1 + v.b / 120 },
        { name: 'noWidth', value: (v, r) => r.d1 + 4 },
        { name: 'offsetOnly', value: (v, r) => r.o },
        { name: 'secondLoad', value: (v, r) => r.o2 },
        { name: 'tenPercent', value: (v, r) => v.b / 10 },
        { name: 'addedReading', value: (v, r) => v.s1 + r.o },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.o1) >= 0.03 * r.o1,
    },
    {
      ask: 'Determine the failure load of the pile.',
      pick: 'Pf', unit: 'kN', sig: 3,
      distractors: [
        { name: 'first', value: (v, r) => v.P1 },
        { name: 'second', value: (v, r) => v.P2 },
        { name: 'middle', value: (v, r) => (v.P1 + v.P2) / 2 },
        { name: 'levelLine', value: (v, r) => v.P1 + (r.o1 - v.s1) / r.k },
        { name: 'fromSecond', value: (v, r) => v.P2 - (r.o1 - v.s1) / (r.k - r.c) },
        { name: 'fixedOffset', value: (v, r) => v.P1 + ((r.o1 - v.s1) * (v.P2 - v.P1)) / v.s2 },
        { name: 'slopesAdded', value: (v, r) => v.P1 + (r.o1 - v.s1) / (r.k + r.c) },
        { name: 'secondLimit', value: (v, r) => v.P1 + (r.o2 - v.s1) / r.k },
        { name: 'noOffset', value: (v, r) => (v.P1 * r.o1) / v.s1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pf) >= 0.012 * r.Pf,
    },
  ],

  solution: (v, r) => [
    `PL/(AE) = ${v.P1}(1000)(${1000 * v.L})/[${v.b}²(${1000 * v.E})] = ${say(r.d1)} mm.`,
    `The offset is 4 + ${v.b}/120 = ${g(r.o)} mm. The limit at this load is ${g(r.d1)} + ${g(r.o)} = ${say(r.o1)} mm. The measured ${v.s1} mm is less, so the pile has not failed yet.`,
    `Between the readings the head sinks (${v.s2} − ${v.s1})/${v.P2 - v.P1} = ${g(r.k)} mm for each kN, and the limit grows by ${g(r.d1)}/${v.P1} = ${g(r.c)} mm for each kN. The rest of ${g(r.o1)} − ${v.s1} = ${g(r.o1 - v.s1)} mm is used up after ${g(r.o1 - v.s1)}/(${g(r.k)} − ${g(r.c)}) = ${g(r.Pf - v.P1)} kN. The failure load is ${v.P1} + ${g(r.Pf - v.P1)} = ${say(r.Pf)} kN. For design it is divided by a safety factor of about 2.`,
  ],

  refs: ['Foundation engineering: pile load test, offset method (Davisson)'],

  // Hand-solved: 400 mm, 18 m, 25 GPa: c = 0.0045; 1600 kN: 7.2; 7.2 + 7.3333 = 14.5333; k = 24/300 = 0.08: 1600 + 4.5333/0.0755.
  reference_instance: { vars: { b: 400, L: 18, E: 25, P1: 1600, P2: 1900, s1: 10, s2: 34 }, answers: ['7.20', '14.5', '1660'] },

  status: 'verified',
  bank_version: null,
};
