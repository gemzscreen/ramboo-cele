// HGE-BEAR-SANDPILE-001 — pile in sand with a critical depth: overburden pressure, skin friction, allowable load.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileInSand } from '../../../js/models/pileInSand.js';
import { figPileInSand } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-SANDPILE-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Pile in sand with a critical depth: overburden pressure, skin friction, allowable load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 0.3, max: 0.45, step: 0.05, unit: 'm' },
    L: { min: 10, max: 18, step: 1, unit: 'm' },
    zc: { min: 4, max: 8, step: 0.5, unit: 'm' },
    y: { min: 16, max: 18.5, step: 0.5, unit: 'kN/m³' },
    K: { min: 1, max: 1.4, step: 0.1, unit: '' },
    dl: { min: 20, max: 28, step: 1, unit: '°' },
    Nq: { min: 35, max: 70, step: 5, unit: '' },
  },
  constraints: [
    { rule: 'the critical depth is 14 to 20 sides', test: (v) => v.zc >= 14 * v.b && v.zc <= 20 * v.b },
    { rule: 'the pile goes well past it', test: (v) => v.L >= v.zc + 3 },
  ],

  stem: 'A square concrete pile, {b} m on a side, is driven {L} m into dry sand with a unit weight of {y} kN/m³. The effective overburden pressure is taken to grow with depth only down to {zc} m, and to stay constant below that. The friction on the sides is Kσ′<sub>v</sub> tan δ, with K = {K} and δ = {dl}°. The bearing capacity factor at the tip is N<sub>q</sub> = {Nq}, applied to the same limited pressure. Neglect the weight of the pile.',

  figure: figPileInSand,
  model: pileInSand,
  live: null,

  items: [
    {
      ask: 'Determine the overburden pressure to use at the tip.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWholeLength', value: (v, r) => v.y * v.L },
        { name: 'usedMeanToCritical', value: (v, r) => r.s / 2 },
        { name: 'usedLengthBelow', value: (v, r) => v.y * (v.L - v.zc) },
        { name: 'usedHalfLength', value: (v, r) => (v.y * v.L) / 2 },
        { name: 'usedBuoyant', value: (v, r) => (v.y - 9.81) * v.zc },
      ],
    },
    {
      ask: 'Determine the ultimate load carried by friction on the sides.',
      pick: 'Qs', unit: 'kN', sig: 3,
      distractors: [
        { name: 'letItGrow', value: (v, r) => (r.Qs * v.y * v.L ** 2) / 2 / (r.s * (v.L - v.zc / 2)) },
        { name: 'constantAllTheWay', value: (v, r) => (r.Qs * v.L) / (v.L - v.zc / 2) },
        { name: 'leftOutUpperPart', value: (v, r) => (r.Qs * (v.L - v.zc)) / (v.L - v.zc / 2) },
        { name: 'leftOutPressureFactor', value: (v, r) => r.Qs / v.K },
        { name: 'usedRoundPerimeter', value: (v, r) => (r.Qs * Math.PI) / 4 },
        { name: 'usedSine', value: (v, r) => r.Qs * Math.cos((v.dl * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the allowable load on the pile with a factor of safety of 3 on the total capacity.',
      pick: 'Qa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveUltimate', value: (v, r) => r.Qs + r.Qp },
        { name: 'usedFrictionOnly', value: (v, r) => r.Qs / 3 },
        { name: 'usedTipOnly', value: (v, r) => r.Qp / 3 },
        { name: 'usedSafetyTwo', value: (v, r) => (r.Qs + r.Qp) / 2 },
        { name: 'safetyOnTipOnly', value: (v, r) => r.Qs + r.Qp / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `Below ${v.zc} m the pressure stays at ${v.y}(${v.zc}) = ${say(r.s)} kPa.`,
    `Sum of the pressure along the side: ½(${g(r.s)})(${v.zc}) + ${g(r.s)}(${g(v.L - v.zc)}) = ${g(r.s * (v.L - v.zc / 2))} kN on each meter of width.`,
    `Friction: ${v.K} tan ${v.dl}° (4)(${v.b})(${g(r.s * (v.L - v.zc / 2))}) = ${say(r.Qs)} kN.`,
    `Tip: ${g(r.s)}(${v.Nq})(${v.b})² = ${g(r.Qp)} kN.`,
    `Allowable load: (${g(r.Qs)} + ${g(r.Qp)})/3 = ${say(r.Qa)} kN.`,
  ],

  refs: ['Foundation engineering: static capacity of driven piles in sand, critical depth'],

  // Hand-solved: 17(6) = 102; 1.2(0.4452)(1.6)(1122) = 959; (959.1 + 816)/3 = 592.
  reference_instance: { vars: { b: 0.4, L: 14, zc: 6, y: 17, K: 1.2, dl: 24, Nq: 50 }, answers: ['102', '959', '592'] },

  status: 'verified',
  bank_version: null,
};
