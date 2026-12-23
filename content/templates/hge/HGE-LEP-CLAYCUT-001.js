// HGE-LEP-CLAYCUT-001 — braced cut in soft clay: stability number, greatest pressure, load on a line of struts.
// Situation. Original scenario and wording (ROADMAP §3).
import { clayCut } from '../../../js/models/clayCut.js';
import { figClayCut } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-CLAYCUT-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.braced-cuts',
  archetype: 'Braced cut in soft clay: stability number, greatest pressure, load on a line of struts',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 6, max: 11, step: 0.5, unit: 'm' },
    c: { min: 15, max: 30, step: 1, unit: 'kPa' },
    g: { min: 16, max: 18.5, step: 0.5, unit: 'kN/m³' },
    s: { min: 2.5, max: 4, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the clay is soft enough for this diagram, and not about to heave', test: (v) => { let r; try { r = clayCut(v); } catch { return false; } return r.N >= 4.3 && r.N <= 6.5; } },
    { rule: 'the two rules for the pressure differ', test: (v) => Math.abs(v.g * v.H - 4 * v.c - 0.3 * v.g * v.H) >= 0.06 * v.g * v.H },
  ],

  stem: 'A long cut {H} m deep in soft to medium clay is held by struts between two rows of sheet piles. The clay has an undrained shear strength of {c} kPa and a unit weight of {g} kN/m³. Use Peck’s apparent pressure diagram for soft to medium clay: the pressure grows in a straight line from zero at the ground to p<sub>a</sub> at a depth of 0.25H and stays at p<sub>a</sub> down to the bottom. Here p<sub>a</sub> is the larger of γH − 4c and 0.3γH. The struts stand in upright lines {s} m apart along the cut.',

  figure: figClayCut,
  model: clayCut,
  live: null,

  items: [
    {
      ask: 'Determine the stability number γH/c of the cut.',
      pick: 'N', unit: '', sig: 3,
      distractors: [
        { name: 'usedTwiceStrength', value: (v, r) => (v.g * v.H) / (2 * v.c) },
        { name: 'usedHalfStrength', value: (v, r) => (2 * v.g * v.H) / v.c },
        { name: 'usedSubmergedWeight', value: (v, r) => ((v.g - 9.81) * v.H) / v.c },
        { name: 'subtractedOne', value: (v, r) => r.N - 1 },
        { name: 'addedOne', value: (v, r) => r.N + 1 },
      ],
    },
    {
      ask: 'Determine the greatest pressure p<sub>a</sub> of the diagram.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'tookSmallerRule', value: (v, r) => Math.min(v.g * v.H - 4 * v.c, 0.3 * v.g * v.H) },
        { name: 'gaveSoilPressure', value: (v, r) => v.g * v.H },
        { name: 'usedTwoC', value: (v, r) => v.g * v.H - 2 * v.c },
        { name: 'addedBothRules', value: (v, r) => v.g * v.H - 4 * v.c + 0.3 * v.g * v.H },
        { name: 'usedStiffClayRule', value: (v, r) => 0.2 * v.g * v.H },
      ],
    },
    {
      ask: 'Determine the total load on the struts in one upright line, if they carry the whole diagram.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFullRectangle', value: (v, r) => r.p * v.H * v.s },
        { name: 'usedTriangle', value: (v, r) => (r.p * v.H * v.s) / 2 },
        { name: 'leftOutSpacing', value: (v, r) => 0.875 * r.p * v.H },
        { name: 'usedTwoRamps', value: (v, r) => 0.75 * r.p * v.H * v.s },
        { name: 'countedBothSides', value: (v, r) => 2 * r.P },
      ],
    },
  ],

  solution: (v, r) => [
    `Stability number: γH/c = ${v.g}(${v.H})/${v.c} = ${say(r.N)}. It is above 4, so the diagram for soft to medium clay applies.`,
    `First rule: ${g(v.g * v.H)} − 4(${v.c}) = ${g(v.g * v.H - 4 * v.c)} kPa. Second rule: 0.3(${g(v.g * v.H)}) = ${g(0.3 * v.g * v.H)} kPa.`,
    `The larger one counts: p<sub>a</sub> = ${say(r.p)} kPa.`,
    `Area of the diagram: p<sub>a</sub>(0.25H)/2 + p<sub>a</sub>(0.75H) = 0.875(${g(r.p)})(${v.H}) = ${g(0.875 * r.p * v.H)} kN for each meter of cut.`,
    `One line of struts holds ${v.s} m of the cut: ${g(0.875 * r.p * v.H)}(${v.s}) = ${say(r.P)} kN.`,
  ],

  refs: ['Braced cuts: Peck’s apparent pressure for soft to medium clay'],

  // Hand-solved: 157.5/25 = 6.30; the larger of 57.5 and 47.25; 0.875(57.5)(9)(3) = 1358.
  reference_instance: { vars: { H: 9, c: 25, g: 17.5, s: 3 }, answers: ['6.30', '57.5', '1360'] },

  status: 'verified',
  bank_version: null,
};
