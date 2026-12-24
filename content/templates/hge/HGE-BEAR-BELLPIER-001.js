// HGE-BEAR-BELLPIER-001 — drilled pier with a bell in clay: resistance of the shaft, of the bottom, allowable load.
// Situation. Original scenario and wording (ROADMAP §3).
import { belledPier } from '../../../js/models/belledPier.js';
import { figBelledPier } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-BELLPIER-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Drilled pier with a bell in clay: resistance of the shaft, of the bottom, allowable load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Ds: { min: 0.8, max: 1.4, step: 0.1, unit: 'm' },
    Db: { min: 1.8, max: 3.6, step: 0.1, unit: 'm' },
    L: { min: 9, max: 20, step: 0.5, unit: 'm' },
    hb: { min: 1, max: 2, step: 0.1, unit: 'm' },
    cs: { min: 40, max: 100, step: 5, unit: 'kPa' },
    cb: { min: 100, max: 200, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a common bell', test: (v) => v.Db >= 2 * v.Ds && v.Db <= 2.8 * v.Ds && v.hb >= 0.85 * (v.Db - v.Ds) && v.hb <= 1.15 * (v.Db - v.Ds) },
    { rule: 'the clay is stronger below', test: (v) => v.cb >= 1.4 * v.cs && v.cb <= 2.5 * v.cs },
  ],

  stem: 'A bridge column stands on a drilled pier {L} m long in stiff clay. The shaft is {Ds} m in diameter. At the bottom the hole is widened to a bell {Db} m in diameter, and the bell is {hb} m high. The undrained strength of the clay is {cs} kPa along the shaft and {cb} kPa under the bell. The adhesion on the shaft is 0.55 times the strength of the clay. For the resistance along the shaft, leave out the upper 1.5 m, where the clay dries and shrinks, and also the height of the bell. The pier and the soil removed weigh about the same.',

  figure: figBelledPier,
  model: belledPier,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate resistance along the shaft.',
      pick: 'Qs', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullLength', value: (v, r) => (r.Qs * v.L) / r.l },
        { name: 'bellIncluded', value: (v, r) => (r.Qs * (v.L - 1.5)) / r.l },
        { name: 'topIncluded', value: (v, r) => (r.Qs * (v.L - v.hb)) / r.l },
        { name: 'noAdhesion', value: (v, r) => r.Qs / 0.55 },
        { name: 'bellDiameter', value: (v, r) => (r.Qs * v.Db) / v.Ds },
        { name: 'radius', value: (v, r) => r.Qs / 2 },
        { name: 'bottomClay', value: (v, r) => (r.Qs * v.cb) / v.cs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qs) >= 0.03 * r.Qs,
    },
    {
      ask: 'Determine the ultimate resistance under the bell, with N<sub>c</sub> = 9.',
      pick: 'Qb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'shaftArea', value: (v, r) => r.Qb * (v.Ds / v.Db) ** 2 },
        { name: 'ringOnly', value: (v, r) => r.Qb * (1 - (v.Ds / v.Db) ** 2) },
        { name: 'shallowFactor', value: (v, r) => (r.Qb * 5.14) / 9 },
        { name: 'shaftClay', value: (v, r) => (r.Qb * v.cs) / v.cb },
        { name: 'withAdhesion', value: (v, r) => 0.55 * r.Qb },
        { name: 'squareBase', value: (v, r) => (4 * r.Qb) / Math.PI },
        { name: 'strip', value: (v, r) => (r.Qb * 5.7) / 9 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qb) >= 0.03 * r.Qb,
    },
    {
      ask: 'Determine the allowable load with a factor of safety of 2 for the shaft and 3 for the bottom.',
      pick: 'Qa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allByThree', value: (v, r) => (r.Qs + r.Qb) / 3 },
        { name: 'allByTwo', value: (v, r) => (r.Qs + r.Qb) / 2 },
        { name: 'swapped', value: (v, r) => r.Qs / 3 + r.Qb / 2 },
        { name: 'bottomOnly', value: (v, r) => r.Qb / 3 },
        { name: 'byFive', value: (v, r) => (r.Qs + r.Qb) / 5 },
        { name: 'twoAndHalf', value: (v, r) => (r.Qs + r.Qb) / 2.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qa) >= 0.03 * r.Qa,
    },
  ],

  solution: (v, r) => [
    `The part that counts is ${v.L} − 1.5 − ${v.hb} = ${g(r.l)} m long. Q<sub>s</sub> = 0.55(${v.cs})π(${v.Ds})(${g(r.l)}) = ${say(r.Qs)} kN.`,
    `The whole circle of the bell presses on the clay: π(${v.Db})²/4 = ${g(r.Ab)} m². Q<sub>b</sub> = 9(${v.cb})(${g(r.Ab)}) = ${say(r.Qb)} kN. With a straight shaft it would be only ${g(r.Qb * (v.Ds / v.Db) ** 2)} kN.`,
    `Q<sub>a</sub> = ${g(r.Qs)}/2 + ${g(r.Qb)}/3 = ${say(r.Qa)} kN. The shaft works after a few millimeters of settlement, but the wide bottom needs much more. So the bottom gets the larger factor.`,
  ],

  refs: ['Foundation engineering: drilled piers in clay'],

  // Hand-solved: 1 and 2.4 m, 13 m, bell 1.4: 10.1 m: 0.55(70)(10.1) pi = 388.85 pi; 9(140)(1.44 pi) = 1814.4 pi; 194.425 pi + 604.8 pi.
  reference_instance: { vars: { Ds: 1, Db: 2.4, L: 13, hb: 1.4, cs: 70, cb: 140 }, answers: ['1220', '5700', '2510'] },

  status: 'verified',
  bank_version: null,
};
