// PSAD-CODE-LIVE-001 — interior column under several floors: reduced live load, service load, factored load.
// Situation. Original scenario and wording (ROADMAP §3).
import { reducedLiveLoad } from '../../../js/models/reducedLiveLoad.js';
import { figFloorColumn } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-LIVE-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.design-loads',
  archetype: 'Interior column under several floors: reduced live load, service load, factored load',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s1: { min: 5, max: 8, step: 0.5, unit: 'm' },
    s2: { min: 5, max: 8, step: 0.5, unit: 'm' },
    n: { min: 2, max: 5, step: 1, unit: 'floors' },
    D: { min: 4, max: 7, step: 0.5, unit: 'kPa' },
    Lo: { min: 2.4, max: 4.8, step: 2.4, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the lower limit of 0.40Lo does not control', test: (v) => 0.25 + 4.57 / Math.sqrt(4 * v.n * v.s1 * v.s2) >= 0.41 },
    { rule: 'the longer bay is given first', test: (v) => v.s1 >= v.s2 },
  ],

  stem: 'An interior column of a building stands on a grid of bays {s1} m by {s2} m. At its base it carries {n} floors with the same loads: a dead load of {D} kPa and a live load of {Lo} kPa before reduction, of a kind that the code lets you reduce. Neglect the roof and the weight of the column. Reduce the live load by the alternate formula of NSCP 2015, L = L<sub>o</sub>(0.25 + 4.57/√A<sub>I</sub>), where A<sub>I</sub> is four times the tributary area of the column, all floors together.',

  figure: figFloorColumn,
  model: reducedLiveLoad,
  live: null,

  items: [
    {
      ask: 'Determine the reduced live load for the base of the column.',
      pick: 'L', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedTributaryArea', value: (v, r) => v.Lo * (0.25 + 4.57 / Math.sqrt(r.At)) },
        { name: 'usedOneFloorOnly', value: (v, r) => v.Lo * (0.25 + 4.57 / Math.sqrt(4 * r.floor)) },
        { name: 'usedLowerLimit', value: (v, r) => 0.4 * v.Lo },
        { name: 'gaveTheReduction', value: (v, r) => v.Lo - r.L },
        { name: 'leftOutConstant', value: (v, r) => (v.Lo * 4.57) / Math.sqrt(r.AI) },
      ],
    },
    {
      ask: 'Determine the total service load (dead plus reduced live) at the base of the column.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutReduction', value: (v, r) => (v.D + v.Lo) * r.At },
        { name: 'usedOneFloorOnly', value: (v, r) => (v.D + r.L) * r.floor },
        { name: 'gaveDeadLoadOnly', value: (v, r) => v.D * r.At },
        { name: 'usedInfluenceArea', value: (v, r) => (v.D + r.L) * r.AI },
        { name: 'leftOutOneFloor', value: (v, r) => ((v.D + r.L) * r.At * (v.n - 1)) / v.n },
      ],
    },
    {
      ask: 'Determine the factored load at the base of the column for 1.2D + 1.6L.',
      pick: 'Pu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutReduction', value: (v, r) => (1.2 * v.D + 1.6 * v.Lo) * r.At },
        { name: 'gaveServiceLoad', value: (v, r) => r.P },
        { name: 'swappedLoadFactors', value: (v, r) => (1.6 * v.D + 1.2 * r.L) * r.At },
        { name: 'usedOldLoadFactors', value: (v, r) => (1.4 * v.D + 1.7 * r.L) * r.At },
        { name: 'usedOneFloorOnly', value: (v, r) => (1.2 * v.D + 1.6 * r.L) * r.floor },
      ],
    },
  ],

  solution: (v, r) => [
    `Tributary area: ${v.s1} × ${v.s2} = ${g(r.floor)} m² on each floor, ${g(r.At)} m² on ${v.n} floors. Influence area: A<sub>I</sub> = 4(${g(r.At)}) = ${g(r.AI)} m².`,
    `Reduced live load: ${v.Lo}(0.25 + 4.57/√${g(r.AI)}) = ${v.Lo}(${g(r.factor)}) = ${say(r.L)} kPa. This is above the lower limit of 0.40L<sub>o</sub>.`,
    `Service load: (${v.D} + ${g(r.L)})(${g(r.At)}) = ${say(r.P)} kN.`,
    `Factored load: [1.2(${v.D}) + 1.6(${g(r.L)})](${g(r.At)}) = ${say(r.Pu)} kN.`,
  ],

  refs: ['NSCP 2015 Section 205.6 — alternate floor live load reduction', 'NSCP 2015 Section 203.3 — load combinations for strength design'],

  // Hand-solved: AI = 4(108) = 432; 2.4(0.25 + 4.57/20.785) = 1.1277; (5 + 1.1277)(108) = 661.8; (6 + 1.8043)(108) = 842.9.
  reference_instance: { vars: { s1: 6, s2: 6, n: 3, D: 5, Lo: 2.4 }, answers: ['1.13', '662', '843'] },

  status: 'verified',
  bank_version: null,
};
