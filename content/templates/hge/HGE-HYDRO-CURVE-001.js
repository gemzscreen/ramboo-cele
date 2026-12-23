// HGE-HYDRO-CURVE-001 — water force on a quarter-cylinder plate.
// Situation. Original scenario and wording (ROADMAP §3).
import { quarterCylinderPlate } from '../../../js/models/quarterCylinderPlate.js';
import { figQuarterPlate } from '../../../js/figures/hydraulicWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-HYDRO-CURVE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Quarter-cylinder plate between a wall and a floor: components and resultant',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 1, max: 3, step: 0.25, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
    d: { min: 0.5, max: 4, step: 0.25, unit: 'm' },
  },
  constraints: [

  ],

  stem: 'The wall of a water tank is joined to its floor by a curved steel plate AB, a quarter of a cylinder with a radius of {r} m. The plate is {b} m long. '
    + 'Its top edge A, where the wall ends, is {d} m below the water surface. The water is on the inside of the curve and weighs 9.81 kN/m³.',

  figure: figQuarterPlate,
  model: quarterCylinderPlate,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal component of the water force on the plate.',
      pick: 'FH', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDepthOfTheTopEdge', value: (v, r) => 9.81 * v.d * v.r * v.b },
        { name: 'usedDepthOfTheFloor', value: (v, r) => 9.81 * (v.d + v.r) * v.r * v.b },
        { name: 'usedArcLengthAsArea', value: (v, r) => (9.81 * r.hbar * Math.PI * v.r * v.b) / 2 },
        { name: 'ignoredWaterAboveThePlate', value: (v, r) => (9.81 * v.r * v.r * v.b) / 2 },
        { name: 'forgotThePlateLength', value: (v, r) => 9.81 * r.hbar * v.r },
      ],
    },
    {
      ask: 'Determine the vertical component of the water force on the plate.',
      pick: 'FV', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTheRectangle', value: (v, r) => (9.81 * Math.PI * v.r * v.r * v.b) / 4 },
        { name: 'leftOutTheQuarterCircle', value: (v, r) => 9.81 * v.d * v.r * v.b },
        { name: 'tookSquareInsteadOfQuarterCircle', value: (v, r) => 9.81 * (v.d + v.r) * v.r * v.b },
        { name: 'subtractedTheQuarterCircle', value: (v, r) => 9.81 * ((v.d + v.r) * v.r - (Math.PI * v.r * v.r) / 4) * v.b },
        { name: 'forgotThePlateLength', value: (v, r) => 9.81 * r.area },
      ],
    },
    {
      ask: 'Determine the resultant water force on the plate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'addedTheComponents', value: (v, r) => r.FH + r.FV },
        { name: 'gaveTheLargerComponent', value: (v, r) => Math.max(r.FH, r.FV) },
        { name: 'usedArcLengthTimesMeanPressure', value: (v, r) => (9.81 * r.hbar * Math.PI * v.r * v.b) / 2 },
        { name: 'averagedTheComponents', value: (v, r) => (r.FH + r.FV) / 2 },
        { name: 'usedTheChord', value: (v, r) => 9.81 * r.hbar * Math.SQRT2 * v.r * v.b },
      ],
    },
  ],

  solution: (v, r) => [
    `The horizontal component equals the force on the vertical projection of the plate, ${v.r} m high and ${v.b} m long, with its centroid at h̄ = ${v.d} + ${v.r}/2 = ${g(r.hbar)} m. F<sub>H</sub> = 9.81(${g(r.hbar)})(${v.r})(${v.b}) = ${f(r.FH)} kN.`,
    `The vertical component equals the weight of the water above the plate: a rectangle ${v.d} m by ${v.r} m and a quarter circle. Area = ${v.d}(${v.r}) + π(${v.r})²/4 = ${g(r.area)} m². F<sub>V</sub> = 9.81(${g(r.area)})(${v.b}) = ${f(r.FV)} kN, downward.`,
    `Resultant: F = √(F<sub>H</sub>² + F<sub>V</sub>²) = √(${g(r.FH)}² + ${g(r.FV)}²) = ${f(r.F)} kN. It passes through the centre of the circle, because water pressure is always at a right angle to the plate.`,
  ],

  refs: ['Curved surface: horizontal component on the vertical projection', 'Curved surface: vertical component = weight of liquid above'],

  // Hand-solved: FH = 9.81(2)(2)(3) = 117.72; area = 2 + 3.14159 = 5.14159, FV = 151.32; F = sqrt(13858 + 22897) = 191.72 kN.
  reference_instance: { vars: { r: 2, b: 3, d: 1 }, answers: ['118', '151', '192'] },

  status: 'verified',
  bank_version: null,
};
