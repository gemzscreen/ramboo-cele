// PSAD-TOS-FLOOR-001 — floor framing: load on a beam, load from the beams on a girder, girder moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { floorFraming } from '../../../js/models/floorFraming.js';
import { figFloorPlan } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-FLOOR-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.determinate-beams',
  archetype: 'Floor framing: load on a beam, load from the beams on a girder, girder moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 2, max: 3.5, step: 0.25, unit: 'm' },
    B: { min: 6, max: 9, step: 0.5, unit: 'm' },
    D: { min: 3.5, max: 6, step: 0.25, unit: 'kPa' },
    L: { min: 2.4, max: 4.8, step: 0.2, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the beams are at least twice as long as their spacing', test: (v) => v.B >= 2 * v.s },
  ],

  stem: 'A floor slab rests on parallel beams {s} m apart and acts as a one-way slab. The beams are {B} m long and simply supported. An interior girder spans between two columns and carries beams from both sides at each of its two third points, so its span is three beam spacings. The service dead load is {D} kPa, with an allowance for the weight of the framing, and the live load is {L} kPa. Use 1.2D + 1.6L, with no reduction of the live load. The beams that meet at the columns load the columns directly, and the girder is simply supported.',

  figure: figFloorPlan,
  model: floorFraming,
  live: null,

  items: [
    {
      ask: 'Determine the factored load on an interior beam.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutLoadFactors', value: (v, r) => (v.D + v.L) * v.s },
        { name: 'usedHalfSpacing', value: (v, r) => r.w / 2 },
        { name: 'usedBeamSpan', value: (v, r) => r.qu * v.B },
        { name: 'swappedFactors', value: (v, r) => (1.6 * v.D + 1.2 * v.L) * v.s },
        { name: 'leftOutSpacing', value: (v, r) => r.qu },
      ],
    },
    {
      ask: 'Determine the factored concentrated load on the girder at each third point.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedBeamsFromOneSide', value: (v, r) => r.P / 2 },
        { name: 'countedFourReactions', value: (v, r) => 2 * r.P },
        { name: 'leftOutLoadFactors', value: (v, r) => (v.D + v.L) * v.s * v.B },
        { name: 'usedGirderSpan', value: (v, r) => r.w * 3 * v.s },
        { name: 'gaveBeamMoment', value: (v, r) => (r.w * v.B ** 2) / 8 },
      ],
    },
    {
      ask: 'Determine the largest factored moment in the girder from these loads.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedMidspanLoad', value: (v, r) => (r.P * 3 * v.s) / 4 },
        { name: 'usedUniformLoad', value: (v, r) => (9 * r.M) / 8 },
        { name: 'leftOutBeamsOnOneSide', value: (v, r) => r.M / 2 },
        { name: 'usedHalfSpan', value: (v, r) => 1.5 * r.M },
        { name: 'countedThreeLoads', value: (v, r) => 2 * r.M },
      ],
    },
  ],

  solution: (v, r) => [
    `Factored load on the floor: 1.2(${v.D}) + 1.6(${v.L}) = ${g(r.qu)} kPa.`,
    `Each beam carries a strip ${v.s} m wide: w = ${g(r.qu)}(${v.s}) = ${say(r.w)} kN/m.`,
    `Each beam gives wL/2 = ${g(r.w * v.B / 2)} kN to the girder, and two beams meet at each third point: P = ${say(r.P)} kN.`,
    `The reactions of the girder are P each, so between the loads the moment is constant: M = P × ${v.s} = ${say(r.M)} kN·m.`,
  ],

  refs: ['Load path from a one-way slab to beams and girders', 'NSCP 2015 Section 203.3 — strength load combinations'],

  // Hand-solved: 1.2(4.5) + 1.6(3.6) = 11.16; × 2.5 = 27.9; × 7 = 195.3; × 2.5 = 488.25.
  reference_instance: { vars: { s: 2.5, B: 7, D: 4.5, L: 3.6 }, answers: ['27.9', '195', '488'] },

  status: 'verified',
  bank_version: null,
};
