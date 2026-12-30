// HGE-HYDRO-TWOWELLS-001 — gauge with two liquids for small gas pressures: levels in the wells, difference of pressure, the same in water.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoLiquidGauge } from '../../../js/models/twoLiquidGauge.js';
import { figTwoLiquidGauge } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TWOWELLS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Gauge with two liquids for small gas pressures: levels in the wells, difference of pressure, the same in water',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 60, max: 220, step: 5, unit: 'mm' },
    p: { min: 800, max: 980, step: 10, unit: 'kg/m³' },
    q: { min: 1060, max: 1400, step: 10, unit: 'kg/m³' },
    D: { min: 40, max: 80, step: 5, unit: 'mm' },
    d: { min: 8, max: 16, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the wells matter a little', test: (v) => v.d >= 0.15 * v.D && v.d <= 0.3 * v.D },
    { rule: 'the liquids are clearly different in weight', test: (v) => v.q - v.p >= 120 && v.q - v.p <= 450 },
  ],

  stem: 'A gauge for small differences of gas pressure has two round wells with a diameter of {D} mm. A narrow U-tube with a bore of {d} mm joins them. A heavy liquid of {q} kg/m³ fills the bottom of the tube. A light liquid of {p} kg/m³ lies on it on both sides and reaches up into the wells. With equal pressures, both liquids stand level. Now gas 1 presses on the left well and gas 2 on the right well, and the heavy liquid stands {h} mm higher on the right. Neglect the weight of the gases. Use g = 9.81 m/s² and 1000 kg/m³ for water.',

  figure: figTwoLiquidGauge,
  model: twoLiquidGauge,
  live: null,

  items: [
    {
      ask: 'By how much does the level in the right well now stand above that in the left well?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'diameters', value: (v, r) => (v.h * v.d) / v.D },
        { name: 'oneWell', value: (v, r) => r.y / 2 },
        { name: 'double', value: (v, r) => 2 * r.y },
        { name: 'densities', value: (v, r) => (r.y * v.p) / v.q },
        { name: 'ring', value: (v, r) => (v.h * r.k) / (1 - r.k) },
        { name: 'densityRatio', value: (v, r) => (r.y * v.q) / v.p },
        { name: 'fourth', value: (v, r) => r.y / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'Determine the difference of the gas pressures.',
      pick: 'P', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'wellsForgotten', value: (v, r) => (9.81 * v.h * (v.q - v.p)) / 1000 },
        { name: 'heavyOnly', value: (v, r) => (9.81 * v.h * v.q) / 1000 },
        { name: 'wellsTurned', value: (v, r) => (9.81 * v.h * (v.q - v.p * (1 + r.k))) / 1000 },
        { name: 'lightOnly', value: (v, r) => (9.81 * v.h * v.p) / 1000 },
        { name: 'sum', value: (v, r) => (9.81 * v.h * (v.q + v.p * r.k)) / 1000 },
        { name: 'diametersInRatio', value: (v, r) => (9.81 * v.h * (v.q - v.p * (1 - v.d / v.D))) / 1000 },
        { name: 'half', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'A simple U-tube with water measures the same difference of pressure. What does it read?',
      pick: 'H', unit: 'mm', sig: 3,
      distractors: [
        { name: 'wellsForgotten', value: (v, r) => (v.h * (v.q - v.p)) / 1000 },
        { name: 'sameReading', value: (v, r) => v.h },
        { name: 'heavyOnly', value: (v, r) => (v.h * v.q) / 1000 },
        { name: 'byHeavy', value: (v, r) => (1000 * r.P) / (9.81 * v.q) },
        { name: 'oneLeg', value: (v, r) => r.H / 2 },
        { name: 'byLight', value: (v, r) => (1000 * r.P) / (9.81 * v.p) },
        { name: 'double', value: (v, r) => 2 * r.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
  ],

  solution: (v, r) => [
    `The heavy liquid went down ${g(v.h / 2)} mm on the left and up ${g(v.h / 2)} mm on the right. The same volume of light liquid moved in the wells: each level changed by ${g(v.h / 2)}(${v.d}/${v.D})² = ${g(r.y / 2)} mm, one down and one up. Difference: ${v.h}(${g(r.k)}) = ${say(r.y)} mm.`,
    `Go from the left well down to the surface between the two liquids in the left tube, and from the same level up on the right. The right side has ${v.h} mm of heavy liquid, the left side has ${v.h} − ${g(r.y)} = ${g(v.h - r.y)} mm more of light liquid. p<sub>1</sub> − p<sub>2</sub> = 9.81[${v.h / 1000}(${v.q}) − ${g((v.h - r.y) / 1000)}(${v.p})] = ${say(r.P)} Pa.`,
    `${g(r.P)}/[9.81(1000)] = ${g(r.H / 1000)} m, or ${say(r.H)} mm of water. The gauge with two liquids reads ${g(v.h / r.H)} times as much, so small pressures can be read well.`,
  ],

  refs: ['Hydrostatics: manometers with two liquids'],

  // Hand-solved: 120 mm, 900 and 1100, 60 and 9 mm: 2.7; 259.28; 26.43.
  reference_instance: { vars: { h: 120, p: 900, q: 1100, D: 60, d: 9 }, answers: ['2.70', '259', '26.4'] },

  status: 'verified',
  bank_version: null,
};
