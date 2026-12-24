// HGE-SOIL-PRESSMETER-001 — pressuremeter test in clay: modulus, undrained strength, earth pressure at rest.
// Situation. Original scenario and wording (ROADMAP §3).
import { pressureProbe } from '../../../js/models/pressureProbe.js';
import { figPressureProbe } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-PRESSMETER-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Pressuremeter test in clay: modulus, undrained strength, earth pressure at rest',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V0: { min: 520, max: 550, step: 5, unit: 'cm³' },
    V1: { min: 90, max: 150, step: 5, unit: 'cm³' },
    V2: { min: 170, max: 260, step: 5, unit: 'cm³' },
    p1: { min: 60, max: 180, step: 5, unit: 'kPa' },
    p2: { min: 250, max: 500, step: 10, unit: 'kPa' },
    pl: { min: 500, max: 1200, step: 10, unit: 'kPa' },
    z: { min: 5, max: 10, step: 0.5, unit: 'm' },
    zw: { min: 1, max: 3, step: 0.5, unit: 'm' },
    w: { min: 17.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'a straight part of common length', test: (v) => v.V2 - v.V1 >= 50 && v.V2 - v.V1 <= 110 },
    { rule: 'the clay behaves as usual', test: (v) => { let r; try { r = pressureProbe(v); } catch { return false; } return r.E >= 8 * (v.pl - v.p1) && r.E <= 16 * (v.pl - v.p1) && v.p2 <= 0.65 * v.pl && r.K >= 0.6 && r.K <= 1.2; } },
  ],

  stem: 'In a pressuremeter test, a rubber cell is lowered into a bore hole and filled with water under pressure, so that it presses the soil outward. The test is made at a depth of {z} m in clay. The water table is {zw} m deep. The clay is saturated above and below it, with a unit weight of {w} kN/m³. The empty cell has a volume of {V0} cm³. The straight part of the curve starts at {p1} kPa with {V1} cm³ of water pushed in, and ends at {p2} kPa with {V2} cm³. The limit pressure is {pl} kPa. All pressures are total pressures, corrected for the cell.',

  figure: figPressureProbe,
  model: pressureProbe,
  live: null,

  items: [
    {
      ask: 'Determine the modulus E = 2(1 + ν)V<sub>m</sub>(Δp/ΔV) with ν = 0.33. V<sub>m</sub> is the average volume of the hole during the straight part.',
      pick: 'E', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'cellOnly', value: (v, r) => (r.E * v.V0) / r.Vm },
        { name: 'averageOnly', value: (v, r) => (r.E * (v.V1 + v.V2)) / 2 / r.Vm },
        { name: 'startVolume', value: (v, r) => (r.E * (v.V0 + v.V1)) / r.Vm },
        { name: 'leftOutTwo', value: (v, r) => r.E / 2 },
        { name: 'noPoisson', value: (v, r) => (r.E * 2) / 2.66 },
        { name: 'fromZero', value: (v, r) => (r.E * v.p2) / (v.p2 - v.p1) },
        { name: 'sumOfVolumes', value: (v, r) => (r.E * (v.V0 + v.V1 + v.V2)) / r.Vm },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
    {
      ask: 'The straight part starts when the cell reaches the horizontal pressure that was in the ground before. Estimate the undrained strength from s<sub>u</sub> = (p<sub>L</sub> − p<sub>0</sub>)/5.5.',
      pick: 'cu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noGroundPressure', value: (v, r) => v.pl / 5.5 },
        { name: 'endOfStraight', value: (v, r) => (v.pl - v.p2) / 5.5 },
        { name: 'straightPart', value: (v, r) => (v.p2 - v.p1) / 5.5 },
        { name: 'bearingFactor', value: (v, r) => (v.pl - v.p1) / 9 },
        { name: 'halfOfIt', value: (v, r) => (v.pl - v.p1) / 11 },
        { name: 'added', value: (v, r) => (v.pl + v.p1) / 5.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.cu) >= 0.03 * r.cu,
    },
    {
      ask: 'Determine the coefficient of earth pressure at rest K<sub>0</sub>, in effective stresses.',
      pick: 'K', unit: '', sig: 3,
      distractors: [
        { name: 'totalStress', value: (v, r) => v.p1 / r.st },
        { name: 'waterOnlyBelow', value: (v, r) => (v.p1 - r.uw) / r.st },
        { name: 'totalOverEffective', value: (v, r) => v.p1 / (r.st - r.uw) },
        { name: 'waterFromGround', value: (v, r) => (v.p1 - 9.81 * v.z) / (r.st - 9.81 * v.z) },
        { name: 'inverse', value: (v, r) => (r.st - r.uw) / v.p1 },
        { name: 'effectiveOverTotal', value: (v, r) => (v.p1 - r.uw) / (r.st - v.p1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.K) >= 0.03 * r.K,
    },
  ],

  solution: (v, r) => [
    `V<sub>m</sub> = ${v.V0} + (${v.V1} + ${v.V2})/2 = ${g(r.Vm)} cm³. Δp/ΔV = (${v.p2} − ${v.p1})/(${v.V2} − ${v.V1}) = ${g((v.p2 - v.p1) / (v.V2 - v.V1))} kPa/cm³. E = 2(1.33)(${g(r.Vm)})(${g((v.p2 - v.p1) / (v.V2 - v.V1))}) = ${say(r.E)} kPa.`,
    `p<sub>0</sub> = ${v.p1} kPa. s<sub>u</sub> = (${v.pl} − ${v.p1})/5.5 = ${say(r.cu)} kPa. At the limit pressure the clay flows, and the hole grows without more pressure.`,
    `At ${v.z} m the total vertical stress is ${v.w}(${v.z}) = ${g(r.st)} kPa and the water pressure is 9.81(${v.z} − ${v.zw}) = ${g(r.uw)} kPa. Take the water pressure from both stresses: K<sub>0</sub> = (${v.p1} − ${g(r.uw)})/(${g(r.st)} − ${g(r.uw)}) = ${say(r.K)}.`,
  ],

  refs: ['Soil exploration: pressuremeter test'],

  // Hand-solved: 535 + 155 = 690; 270/80 = 3.375: 2.66(690)(3.375) = 6194.475; 540/5.5 = 98.1818; 144 and 58.86: 51.14/85.14.
  reference_instance: { vars: { V0: 535, V1: 115, V2: 195, p1: 110, p2: 380, pl: 650, z: 8, zw: 2, w: 18 }, answers: ['6190', '98.2', '0.601'] },

  status: 'verified',
  bank_version: null,
};
