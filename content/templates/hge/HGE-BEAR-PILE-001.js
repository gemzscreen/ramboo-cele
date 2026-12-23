// HGE-BEAR-PILE-001 — driven square pile in clay, alpha method: skin friction, allowable load, length for a given load.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileInClay } from '../../../js/models/pileInClay.js';
import { figPileInClay } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-BEAR-PILE-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Driven square pile in clay, alpha method: skin friction, allowable load, length for a given load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 0.3, max: 0.45, step: 0.05, unit: 'm' },
    L: { min: 10, max: 22, step: 1, unit: 'm' },
    c: { min: 35, max: 90, step: 5, unit: 'kPa' },
    alpha: { min: 0.55, max: 0.95, step: 0.05, unit: '' },
    FS: { min: 2.5, max: 3, step: 0.5, unit: '' },
    P: { min: 250, max: 800, step: 25, unit: 'kN' },
  },
  constraints: [
    { rule: 'softer clay has the larger adhesion factor', test: (v) => Math.abs(v.alpha - (1.1 - 0.006 * v.c)) <= 0.08 },
    { rule: 'the second pile is 8 to 25 m long, and not the first length', test: (v) => { const { Lreq } = pileInClay(v); return Lreq >= 8 && Lreq <= 25 && Math.abs(Lreq - v.L) >= 1; } },
  ],

  stem: 'A square precast concrete pile, {b} m on a side, is driven {L} m into a deep layer of saturated clay. The undrained shear strength of the clay is {c} kPa at all depths, and the adhesion factor is {alpha}. Use a bearing capacity factor of 9 at the tip and a factor of safety of {FS} on the total capacity. The weight of the pile is neglected. Another pile of the same section in the same clay must carry an allowable load of {P} kN.',

  figure: figPileInClay,
  model: pileInClay,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate load carried by skin friction on the first pile.',
      pick: 'skin', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutAdhesionFactor', value: (v, r) => r.skin / v.alpha },
        { name: 'usedOneSide', value: (v, r) => r.skin / 4 },
        { name: 'usedTwoSides', value: (v, r) => r.skin / 2 },
        { name: 'usedRoundPile', value: (v, r) => (Math.PI * r.skin) / 4 },
        { name: 'gaveTotalCapacity', value: (v, r) => r.ult },
      ],
    },
    {
      ask: 'Determine the allowable load of the first pile.',
      pick: 'allow', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTheTip', value: (v, r) => r.skin / v.FS },
        { name: 'leftOutFactorOfSafety', value: (v, r) => r.ult },
        { name: 'dividedOnlyTheTip', value: (v, r) => r.skin + r.tip / v.FS },
        { name: 'leftOutAdhesionFactor', value: (v, r) => (r.skin / v.alpha + r.tip) / v.FS },
        { name: 'subtractedTheTip', value: (v, r) => (r.skin - r.tip) / v.FS },
      ],
    },
    {
      ask: 'What length does the second pile need?',
      pick: 'Lreq', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutTheTip', value: (v, r) => (v.FS * v.P) / r.perMetre },
        { name: 'addedTheTip', value: (v, r) => (v.FS * v.P + r.tip) / r.perMetre },
        { name: 'tipNotDividedByFactorOfSafety', value: (v, r) => (v.FS * (v.P - r.tip)) / r.perMetre },
        { name: 'leftOutAdhesionFactor', value: (v, r) => r.Lreq * v.alpha },
        { name: 'scaledTheTipToo', value: (v, r) => (v.P * v.L) / (r.skin / v.FS) },
      ],
    },
  ],

  solution: (v, r) => [
    `Skin friction for each meter of length: αc<sub>u</sub>(4b) = ${v.alpha}(${v.c})(4)(${v.b}) = ${g(r.perMetre)} kN/m. Over ${v.L} m: ${f(r.skin)} kN.`,
    `Tip: 9c<sub>u</sub>b² = 9(${v.c})(${v.b})² = ${g(r.tip)} kN.`,
    `Allowable load: (${g(r.skin)} + ${g(r.tip)})/${v.FS} = ${f(r.allow)} kN.`,
    `The second pile needs an ultimate capacity of ${v.FS}(${v.P}) = ${g(v.FS * v.P)} kN. The tip still gives ${g(r.tip)} kN, so the length is (${g(v.FS * v.P)} − ${g(r.tip)})/${g(r.perMetre)} = ${f(r.Lreq)} m.`,
  ],

  refs: ['Alpha method for piles in clay: Qs = αcupL, Qp = 9cuAp'],

  // Hand-solved: 0.7(60)(1.6)(15) = 1008; tip 86.4; (1094.4)/3 = 364.8; (1200 - 86.4)/67.2 = 16.57 m.
  reference_instance: { vars: { b: 0.4, L: 15, c: 60, alpha: 0.7, FS: 3, P: 400 }, answers: ['1010', '365', '16.6'] },

  status: 'verified',
  bank_version: null,
};
