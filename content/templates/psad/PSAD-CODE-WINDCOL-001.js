// PSAD-CODE-WINDCOL-001 — column of a tall sign frame: largest factored compression, factored uplift, concrete that holds it down.
// Situation. Original scenario and wording (ROADMAP §3).
import { windColumn } from '../../../js/models/windColumn.js';
import { figWindColumn } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-WINDCOL-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.load-combinations',
  archetype: 'Column of a tall sign frame: largest factored compression, factored uplift, concrete that holds it down',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 80, max: 300, step: 10, unit: 'kN' },
    L: { min: 40, max: 200, step: 10, unit: 'kN' },
    W: { min: 150, max: 600, step: 10, unit: 'kN' },
    s: { min: 23.5, max: 24, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the wind can lift the column', test: (v) => v.W >= 1.15 * v.D && v.W <= 2.5 * v.D },
    { rule: 'the live load is moderate', test: (v) => v.L >= 0.3 * v.D && v.L <= 0.9 * v.D },
    { rule: 'the wind case governs clearly', test: (v) => { let r; try { r = windColumn(v); } catch { return false; } return r.c >= 1.04 * r.b; } },
  ],

  stem: 'An outer column of a slender building carries a dead load of {D} kN and a floor live load of {L} kN. The wind of the strength level adds {W} kN of compression when it blows from one side and pulls the column up with {W} kN when it blows from the other. Use the basic load combinations for strength design of NSCP 2015, with a factor of 0.5 for the live load wherever it goes along with the wind. There is no other load.',

  figure: figWindColumn,
  model: windColumn,
  live: null,

  items: [
    {
      ask: 'Determine the largest factored compression in the column.',
      pick: 'Pu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noWind', value: (v, r) => r.b },
        { name: 'deadOnly', value: (v, r) => r.a },
        { name: 'wholeLive', value: (v, r) => 1.2 * v.D + v.W + v.L },
        { name: 'oldWindFactor', value: (v, r) => 1.2 * v.D + 1.6 * v.W + 0.5 * v.L },
        { name: 'allTogether', value: (v, r) => 1.2 * v.D + 1.6 * v.L + v.W },
        { name: 'noFactors', value: (v, r) => v.D + v.L + v.W },
        { name: 'leftOutLive', value: (v, r) => 1.2 * v.D + v.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pu) >= 0.03 * r.Pu,
    },
    {
      ask: 'Determine the largest factored uplift at the foot of the column.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'unfactored', value: (v, r) => v.W - v.D },
        { name: 'withLive', value: (v, r) => Math.abs(v.W - 0.9 * v.D - 0.5 * v.L) },
        { name: 'usedOnePointTwo', value: (v, r) => Math.abs(v.W - 1.2 * v.D) },
        { name: 'windOnly', value: (v, r) => v.W },
        { name: 'oldWindFactor', value: (v, r) => 1.6 * v.W - 0.9 * v.D },
        { name: 'usedSixTenths', value: (v, r) => v.W - 0.6 * v.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'How much concrete at {s} kN/m³ must be fixed to the foot, so that the combination of item 2 gives no uplift?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.U / v.s },
        { name: 'multiplied', value: (v, r) => (0.9 * r.U) / v.s },
        { name: 'factorTwice', value: (v, r) => r.U / (0.81 * v.s) },
        { name: 'forWholeWind', value: (v, r) => v.W / (0.9 * v.s) },
        { name: 'usedOnePointTwo', value: (v, r) => r.U / (1.2 * v.s) },
        { name: 'unfactored', value: (v, r) => (v.W - v.D) / v.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `1.4D = ${g(r.a)} kN. 1.2D + 1.6L = ${g(r.b)} kN. 1.2D + 1.0W + 0.5L = 1.2(${v.D}) + ${v.W} + 0.5(${v.L}) = ${say(r.Pu)} kN, which governs.`,
    `The live load may be absent when the storm comes, and the dead load may be smaller than thought: 0.9D − 1.0W = 0.9(${v.D}) − ${v.W} = −${g(r.U)}, so the uplift is ${say(r.U)} kN.`,
    `The added weight is a dead load too, so it counts with 0.9: ${g(r.U)}/[0.9(${v.s})] = ${say(r.V)} m³. Live load must never be counted on to hold a building down.`,
  ],

  refs: ['NSCP 2015, Section 203.3 (load combinations for strength design)'],

  // Hand-solved: 590; 120; 5.56.
  reference_instance: { vars: { D: 200, L: 100, W: 300, s: 24 }, answers: ['590', '120', '5.56'] },

  status: 'verified',
  bank_version: null,
};
