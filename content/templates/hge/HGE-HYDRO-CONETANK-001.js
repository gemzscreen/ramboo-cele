// HGE-HYDRO-CONETANK-001 — water tank with a conical bottom: pressure at the outlet, weight of the water, downward force on the cone.
// Situation. Original scenario and wording (ROADMAP §3).
import { coneTank } from '../../../js/models/coneTank.js';
import { figConeTank } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-CONETANK-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Water tank with a conical bottom: pressure at the outlet, weight of the water, downward force on the cone',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 4, max: 10, step: 0.5, unit: 'm' },
    d: { min: 0.5, max: 2, step: 0.25, unit: 'm' },
    H: { min: 2, max: 7, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'a usual slope of the cone', test: (v) => v.h >= 0.3 * v.D && v.h <= 0.6 * v.D },
    { rule: 'the outlet counts', test: (v) => v.d >= 0.15 * v.D },
  ],

  stem: 'A round steel tank has an upright part with a diameter of {D} m and a conical bottom that is {h} m high. The cone narrows to a round outlet with a diameter of {d} m, which is closed by a flat plate. The water stands {H} m above the upper edge of the cone. The unit weight of water is 9.81 kN/m³.',

  figure: figConeTank,
  model: coneTank,
  live: null,

  items: [
    {
      ask: 'Determine the water pressure on the plate of the outlet.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'uprightOnly', value: (v, r) => 9.81 * v.H },
        { name: 'thirdOfCone', value: (v, r) => 9.81 * (v.H + v.h / 3) },
        { name: 'weightOverArea', value: (v, r) => (4 * r.W) / (Math.PI * v.D * v.D) },
        { name: 'coneOnly', value: (v, r) => 9.81 * v.h },
        { name: 'halfCone', value: (v, r) => 9.81 * (v.H + v.h / 2) },
        { name: 'coneTwice', value: (v, r) => 9.81 * (v.H + 2 * v.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the weight of all the water in the tank.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'uprightOnly', value: (v, r) => 9.81 * r.U },
        { name: 'pointedCone', value: (v, r) => 9.81 * (r.U + (Math.PI * v.D * v.D * v.h) / 12) },
        { name: 'fullCylinder', value: (v, r) => (r.p * Math.PI * v.D * v.D) / 4 },
        { name: 'meanDiameter', value: (v, r) => 9.81 * (r.U + (Math.PI * (v.D + v.d) ** 2 * v.h) / 16) },
        { name: 'halfCone', value: (v, r) => 9.81 * (r.U + (Math.PI * v.D * v.D * v.h) / 8) },
        { name: 'meanArea', value: (v, r) => 9.81 * (r.U + (Math.PI * (v.D * v.D + v.d * v.d) * v.h) / 8) },
        { name: 'coneOnly', value: (v, r) => 9.81 * r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.012 * r.W,
    },
    {
      ask: 'Determine the vertical force of the water on the sloping wall of the cone alone, without the plate of the outlet.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allWater', value: (v, r) => r.W },
        { name: 'coneWater', value: (v, r) => 9.81 * r.C },
        { name: 'plateAdded', value: (v, r) => 2 * r.W - r.F },
        { name: 'uprightWater', value: (v, r) => 9.81 * r.U },
        { name: 'ringPressure', value: (v, r) => (9.81 * v.H * Math.PI * (v.D * v.D - v.d * v.d)) / 4 },
        { name: 'outletPressure', value: (v, r) => (r.p * Math.PI * (v.D * v.D - v.d * v.d)) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.01 * r.F,
    },
  ],

  solution: (v, r) => [
    `p = 9.81(${v.H} + ${v.h}) = ${say(r.p)} kPa. The shape of the tank does not matter.`,
    `Upright part: π(${v.D})²(${v.H})/4 = ${g(r.U)} m³. Cone cut off at the outlet: π(${v.h})(${v.D}² + ${v.D} × ${v.d} + ${v.d}²)/12 = ${g(r.C)} m³. W = 9.81(${g(r.U + r.C)}) = ${say(r.W)} kN.`,
    `The upright wall takes no vertical force. All the weight rests on the cone and on the plate. The plate carries ${g(r.p)}(π/4)(${v.d})² = ${g(r.W - r.F)} kN, so the cone carries ${g(r.W)} − ${g(r.W - r.F)} = ${say(r.F)} kN. When the plate is fixed to the cone, the whole ${g(r.W)} kN hangs on the lower edge of the upright wall, where such tanks need a strong ring.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 6 and 1 m, 4 and 3 m: 68.67; 1440.8; 1386.9.
  reference_instance: { vars: { D: 6, d: 1, H: 4, h: 3 }, answers: ['68.7', '1440', '1390'] },

  status: 'verified',
  bank_version: null,
};
