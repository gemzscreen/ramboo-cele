// HGE-BEAR-DRAG-001 — pile through a fill that settles: drag of the fill, strength in the clay, load it may take.
// Situation. Original scenario and wording (ROADMAP §3).
import { dragOnPile } from '../../../js/models/dragOnPile.js';
import { figDragPile } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-DRAG-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Pile through a fill that settles: drag of the fill, strength in the clay, load it may take',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 0.3, max: 0.6, step: 0.05, unit: 'm' },
    H: { min: 2, max: 5, step: 0.5, unit: 'm' },
    g: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
    k: { min: 0.2, max: 0.3, step: 0.01, unit: '' },
    L: { min: 10, max: 20, step: 1, unit: 'm' },
    c: { min: 45, max: 90, step: 5, unit: 'kPa' },
    a: { min: 0.5, max: 0.9, step: 0.05, unit: '' },
    F: { min: 2, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'the drag is 8 to 30% of the allowable load without it', test: (v) => { let r; try { r = dragOnPile(v); } catch { return false; } return r.D >= 0.08 * r.U / v.F && r.D <= 0.3 * r.U / v.F; } },
    { rule: 'stiffer clay has the smaller adhesion factor', test: (v) => v.a <= 1.25 - 0.007 * v.c && v.a >= 0.95 - 0.007 * v.c },
  ],

  stem: 'A round concrete pile {d} m in diameter passes through {H} m of new granular fill and then {L} m into firm clay. The fill weighs {g} kN/m³ and still settles, so it drags the pile down. The settlement of the clay itself is negligible. In the fill the friction on the pile is {k} times the vertical pressure of the fill at each depth. In the clay the undrained shear strength is {c} kPa and the adhesion factor is {a}. Use a bearing capacity factor of 9 at the tip. There is no water in the fill. Neglect the weight of the pile.',

  figure: figDragPile,
  model: dragOnPile,
  live: null,

  items: [
    {
      ask: 'Determine the drag of the fill on the pile.',
      pick: 'D', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFullPressureAllTheWay', value: (v, r) => 2 * r.D },
        { name: 'leftOutFrictionFactor', value: (v, r) => r.D / v.k },
        { name: 'usedDiameterForPerimeter', value: (v, r) => r.D / Math.PI },
        { name: 'usedLengthInClay', value: (v, r) => (v.k * v.g * v.H * r.p * v.L) / 2 },
        { name: 'tookOneThird', value: (v, r) => (2 * r.D) / 3 },
      ],
      valid: (x) => x > 2,
    },
    {
      ask: 'Determine the ultimate strength of the pile in the clay, side and tip together.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTip', value: (v, r) => r.S },
        { name: 'leftOutAdhesionFactor', value: (v, r) => r.S / v.a + r.T },
        { name: 'usedWholeLength', value: (v, r) => (r.S * (v.L + v.H)) / v.L + r.T },
        { name: 'addedDrag', value: (v, r) => r.U + r.D },
        { name: 'subtractedDrag', value: (v, r) => r.U - r.D },
        { name: 'usedFactorOfFooting', value: (v, r) => r.S + (r.T * 5.14) / 9 },
        { name: 'usedAdhesionAtTip', value: (v, r) => r.S + v.a * r.T },
      ],
    },
    {
      ask: 'With a factor of safety of {F} on the strength in the clay, and the drag counted in full as a load, what load may the building put on the pile?',
      pick: 'A', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutDrag', value: (v, r) => r.U / v.F },
        { name: 'addedDrag', value: (v, r) => r.U / v.F + r.D },
        { name: 'subtractedDragFirst', value: (v, r) => (r.U - r.D) / v.F },
        { name: 'leftOutTip', value: (v, r) => r.S / v.F - r.D },
        { name: 'leftOutSafety', value: (v, r) => r.U - r.D },
        { name: 'subtractedDragTwice', value: (v, r) => r.U / v.F - 2 * r.D },
      ],
      valid: (x) => x > 10,
    },
  ],

  solution: (v, r) => [
    `Perimeter of the pile: π(${v.d}) = ${g(r.p)} m.`,
    `Friction in the fill grows in a straight line from 0 to ${v.k}(${v.g})(${v.H}) = ${g(v.k * v.g * v.H)} kPa. Drag: ½(${g(v.k * v.g * v.H)})(${v.H})(${g(r.p)}) = ${say(r.D)} kN.`,
    `Side in the clay: ${v.a}(${v.c})(${g(r.p)})(${v.L}) = ${g(r.S)} kN. Tip: 9(${v.c})(π/4)(${v.d})² = ${g(r.T)} kN. Together ${say(r.U)} kN.`,
    `Allowed on the clay part: ${g(r.U)}/${v.F} = ${g(r.U / v.F)} kN. The drag takes ${g(r.D)} kN of it, so the building may add ${say(r.A)} kN.`,
  ],

  refs: ['Foundation engineering: negative skin friction, pile in clay (α method)'],

  // Hand-solved: ½(18)(4)(1.25664)(4) = 45.2; 633.35 + 67.86 = 701; 701.2/2.5 − 45.24 = 235.
  reference_instance: { vars: { d: 0.4, H: 4, g: 18, k: 0.25, L: 12, c: 60, a: 0.7, F: 2.5 }, answers: ['45.2', '701', '235'] },

  status: 'verified',
  bank_version: null,
};
