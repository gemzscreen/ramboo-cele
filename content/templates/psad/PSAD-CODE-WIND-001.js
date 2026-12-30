// PSAD-CODE-WIND-001 — wind on a closed building: velocity pressure, net pressure on two walls, overturning moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { windOnWalls } from '../../../js/models/windOnWalls.js';
import { figWindOnWalls } from '../../../js/figures/mechanics.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-CODE-WIND-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.wind-loads',
  archetype: 'Wind on a closed building: velocity pressure, net pressure on two walls, overturning moment',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 200, max: 280, step: 10, unit: 'km/h' },
    Kz: { min: 0.9, max: 1.04, step: 0.01, unit: '' },
    B: { min: 12, max: 30, step: 2, unit: 'm' },
    H: { min: 6, max: 12, step: 1, unit: 'm' },
  },
  constraints: [
    { rule: 'the building is at least as wide as it is high', test: (v) => v.B >= v.H },
    { rule: 'the exposure coefficient is the Exposure C value for the height', test: (v) => Math.abs(v.Kz - 2.01 * (v.H / 274.32) ** (2 / 9.5)) <= 0.005 },
  ],

  stem: 'A closed rectangular building with a flat roof is {H} m high, and the wall that faces the wind is {B} m wide. The basic wind speed is {V} km/h. Under NSCP 2015 the velocity pressure exposure coefficient is {Kz} (Exposure C, at roof height), taken as constant over the height, the directionality factor is 0.85, the topographic factor is 1.0 and the gust effect factor is 0.85. The external pressure coefficient is 0.8 toward the windward wall and 0.5 away from the leeward wall. The internal pressures on the two walls cancel. Neglect the wind on the roof.',

  figure: figWindOnWalls,
  model: windOnWalls,
  live: null,

  items: [
    {
      ask: 'Determine the velocity pressure.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDirectionality', value: (v, r) => r.q / 0.85 },
        { name: 'usedDensityWithoutHalf', value: (v, r) => 2 * r.q },
        { name: 'includedGustFactor', value: (v, r) => r.q * 0.85 },
        { name: 'leftOutExposure', value: (v, r) => r.q / v.Kz },
      ],
    },
    {
      ask: 'Determine the total horizontal pressure on the building, from both walls together.',
      pick: 'net', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedWindwardOnly', value: (v, r) => (r.net * 0.8) / 1.3 },
        { name: 'subtractedLeeward', value: (v, r) => (r.net * 0.3) / 1.3 },
        { name: 'leftOutGustFactor', value: (v, r) => r.net / 0.85 },
        { name: 'usedLeewardOnly', value: (v, r) => (r.net * 0.5) / 1.3 },
        { name: 'leftOutCoefficients', value: (v, r) => r.q * 0.85 },
      ],
    },
    {
      ask: 'Determine the overturning moment about the base from the wind pressure on the two walls.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedFullHeightAsArm', value: (v, r) => 2 * r.M },
        { name: 'usedTwoThirdsOfHeight', value: (v, r) => (r.M * 4) / 3 },
        { name: 'usedWindwardOnly', value: (v, r) => (r.M * 0.8) / 1.3 },
        { name: 'usedOneThirdOfHeight', value: (v, r) => (r.M * 2) / 3 },
        { name: 'leftOutGustFactor', value: (v, r) => r.M / 0.85 },
      ],
    },
  ],

  solution: (v, r) => [
    `Wind speed: ${v.V}/3.6 = ${g(r.Vms)} m/s.`,
    `Velocity pressure: q = 0.613K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V² = 0.613(${v.Kz})(1.0)(0.85)(${g(r.Vms)})² = ${g(r.q * 1000)} Pa = ${f(r.q)} kPa.`,
    `The push on the windward wall and the suction on the leeward wall act in the same direction: p = qG(0.8 + 0.5) = ${g(r.q)}(0.85)(1.3) = ${f(r.net)} kPa.`,
    `Total force: ${g(r.net)}(${v.B})(${v.H}) = ${g(r.F)} kN, acting at half the height because the pressure is uniform. Moment about the base: ${g(r.F)}(${v.H}/2) = ${f(r.M)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 207B (directional procedure): qz = 0.613KzKztKdV² (Pa, V in m/s); p = qGCp − qi(GCpi) for the main wind-force resisting system, with equal internal pressures on opposite walls'],

  // Hand-solved: q = 0.613(1.0)(0.85)(66.667)² = 2315.8 Pa; p = 2.3158(1.105) = 2.5589 kPa; F = 2.5589(20)(10) = 511.79 kN; M = 2558.9 kN·m.
  reference_instance: { vars: { V: 240, Kz: 1, B: 20, H: 10 }, answers: ['2.32', '2.56', '2560'] },

  status: 'verified',
  bank_version: null,
};
