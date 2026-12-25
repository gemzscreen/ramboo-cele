// HGE-SOIL-LIQUEFY-001 — wet sand in an earthquake: cyclic stress ratio, safety against liquefaction, acceleration that it can take.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandShaking } from '../../../js/models/sandShaking.js';
import { figSandShaking } from '../../../js/figures/whirlsAndWells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-LIQUEFY-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Wet sand in an earthquake: cyclic stress ratio, safety against liquefaction, acceleration that it can take',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    z: { min: 4, max: 9, step: 0.5, unit: 'm' },
    w: { min: 1, max: 3, step: 0.5, unit: 'm' },
    g1: { min: 16.5, max: 18, step: 0.5, unit: 'kN/m³' },
    g2: { min: 19, max: 20.5, step: 0.5, unit: 'kN/m³' },
    a: { min: 0.2, max: 0.5, step: 0.02, unit: 'g' },
    R: { min: 0.1, max: 0.4, step: 0.01, unit: '' },
    F: { min: 1.1, max: 1.3, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the sand point is well below the water table', test: (v) => v.z >= v.w + 1.5 },
    { rule: 'the sand is at risk', test: (v) => { let r; try { r = sandShaking(v); } catch { return false; } return r.FS >= 0.45 && r.FS <= 1.08; } },
  ],

  stem: 'A site has clean sand to a great depth, with the water table {w} m below the ground. The sand weighs {g1} kN/m³ above the water table and {g2} kN/m³ below it. The design earthquake has a magnitude of 7.5 and shakes the ground with a peak acceleration of {a}g. From blow counts, the cyclic resistance ratio of the sand at a depth of {z} m is {R} for this magnitude. The cyclic stress ratio is 0.65(a/g)(σ/σ′)r<sub>d</sub>, where a is the peak acceleration, and σ and σ′ are the total and the effective vertical stress. Water weighs 9.81 kN/m³. The factor r<sub>d</sub> is 1 − 0.00765z, with z in metres.',

  figure: figSandShaking,
  model: sandShaking,
  live: null,

  items: [
    {
      ask: 'Determine the cyclic stress ratio at a depth of {z} m.',
      pick: 'C', unit: '', sig: 3,
      distractors: [
        { name: 'peakStress', value: (v, r) => r.C / 0.65 },
        { name: 'noDepthFactor', value: (v, r) => r.C / r.rd },
        { name: 'noWater', value: (v, r) => 0.65 * v.a * r.rd },
        { name: 'stressesSwapped', value: (v, r) => (0.65 * v.a * r.rd * r.se) / r.st },
        { name: 'waterStress', value: (v, r) => (0.65 * v.a * r.rd * r.st) / (r.st - r.se) },
        { name: 'peakNoWater', value: (v, r) => v.a },
        { name: 'waterOverEffective', value: (v, r) => (0.65 * v.a * r.rd * (r.st - r.se)) / r.se },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
    {
      ask: 'What is the factor of safety against liquefaction at this depth?',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => 1 / r.FS },
        { name: 'peakStress', value: (v, r) => 0.65 * r.FS },
        { name: 'noWater', value: (v, r) => v.R / (0.65 * v.a * r.rd) },
        { name: 'overAcceleration', value: (v, r) => v.R / v.a },
        { name: 'noDepthFactor', value: (v, r) => r.FS * r.rd },
        { name: 'stressesSwapped', value: (v, r) => (r.FS * r.st * r.st) / (r.se * r.se) },
        { name: 'onePlus', value: (v, r) => 1.3 * r.FS },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.FS) >= 0.03 * r.FS,
    },
    {
      ask: 'For which peak acceleration, as a fraction of g, would the factor of safety be {F}?',
      pick: 'A', unit: 'g', sig: 3,
      distractors: [
        { name: 'timesFactor', value: (v, r) => v.a * r.FS * v.F },
        { name: 'factorOfOne', value: (v, r) => v.a * r.FS },
        { name: 'inverted', value: (v, r) => (v.a * v.F) / r.FS },
        { name: 'resistance', value: (v, r) => v.R / v.F },
        { name: 'byFactorOnly', value: (v, r) => v.a / v.F },
        { name: 'squared', value: (v, r) => (v.a * r.FS) / v.F ** 2 },
        { name: 'noWater', value: (v, r) => v.R / (0.65 * r.rd * v.F) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
  ],

  solution: (v, r) => [
    `σ = ${g(v.g1)}(${v.w}) + ${g(v.g2)}(${g(v.z - v.w)}) = ${g(r.st)} kPa. The water presses with 9.81(${g(v.z - v.w)}) = ${g(r.st - r.se)} kPa, so σ′ = ${g(r.se)} kPa. r<sub>d</sub> = 1 − 0.00765(${v.z}) = ${g(r.rd)}. Ratio = 0.65(${v.a})(${g(r.st)}/${g(r.se)})(${g(r.rd)}) = ${say(r.C)}.`,
    `FS = ${v.R}/${g(r.C)} = ${say(r.FS)}. ${r.FS < 1 ? "It is below 1, so the sand is expected to lose its strength in this earthquake." : "It is just above 1, which is too little for a building."}`,
    `The stress ratio goes with the acceleration, and it may be at most ${v.R}/${v.F} = ${g(v.R / v.F)}. Acceleration: ${v.a}(${g(v.R / v.F)})/${g(r.C)} = ${say(r.A)}g. Denser sand, stone columns or a lower water table make the site safer.`,
  ],

  refs: ['Soil dynamics: simplified procedure for liquefaction'],

  // Hand-solved: 34 + 80 = 114; 39.24; 74.76; rd 0.9541; 0.195(1.5248796)(0.9541) = 0.2837031; 0.2/0.2837031 = 0.7049624; 0.3(0.7049624)/1.2.
  reference_instance: { vars: { z: 6, w: 2, g1: 17, g2: 20, a: 0.3, R: 0.2, F: 1.2 }, answers: ['0.284', '0.705', '0.176'] },

  status: 'verified',
  bank_version: null,
};
