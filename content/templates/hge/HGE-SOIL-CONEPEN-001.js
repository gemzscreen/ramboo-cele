// HGE-SOIL-CONEPEN-001 — cone penetration test in clay: friction ratio, undrained strength, overconsolidation ratio.
// Situation. Original scenario and wording (ROADMAP §3).
import { conePenetration } from '../../../js/models/conePenetration.js';
import { figConePenetration } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-CONEPEN-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Cone penetration test in clay: friction ratio, undrained strength, overconsolidation ratio',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Fc: { min: 600, max: 1400, step: 20, unit: 'N' },
    Fs: { min: 200, max: 700, step: 10, unit: 'N' },
    z: { min: 4, max: 10, step: 0.5, unit: 'm' },
    g: { min: 17, max: 18.5, step: 0.5, unit: 'kN/m³' },
    Nk: { min: 14, max: 17, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'a clay with a friction ratio of 2 to 6%, one to eight times consolidated', test: (v) => { let r; try { r = conePenetration(v); } catch { return false; } return r.Rf >= 2 && r.Rf <= 6 && r.O >= 1.5 && r.O <= 8; } },
  ],

  stem: 'An electric cone is pushed into saturated clay. At a depth of {z} m the force on the tip is {Fc} N and the force on the friction sleeve is {Fs} N. The tip has an area of 10 cm² and the sleeve 150 cm². The clay has a saturated unit weight of {g} kN/m³, and groundwater stands level with the ground. Neglect the correction of the tip for pore pressure.',

  figure: figConePenetration,
  model: conePenetration,
  live: null,

  items: [
    {
      ask: 'Determine the friction ratio, which is the friction on the sleeve over the resistance of the tip.',
      pick: 'Rf', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedForces', value: (v, r) => (100 * v.Fs) / v.Fc },
        { name: 'usedNetResistance', value: (v, r) => (100 * r.fs) / (r.qc - r.so) },
        { name: 'usedTenTimes', value: (v, r) => (10 * v.Fs) / v.Fc },
        { name: 'subtractedEffective', value: (v, r) => (100 * r.fs) / (r.qc - r.se) },
        { name: 'halvedIt', value: (v, r) => r.Rf / 2 },
        { name: 'doubledIt', value: (v, r) => 2 * r.Rf },
        { name: 'usedHundredSleeve', value: (v, r) => 1.5 * r.Rf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Rf) >= 0.04 * r.Rf,
    },
    {
      ask: 'Determine the undrained shear strength with a cone factor N<sub>k</sub> = {Nk}.',
      pick: 'su', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutOverburden', value: (v, r) => r.qc / v.Nk },
        { name: 'usedEffective', value: (v, r) => (r.qc - r.se) / v.Nk },
        { name: 'addedOverburden', value: (v, r) => (r.qc + r.so) / v.Nk },
        { name: 'gaveSleeveFriction', value: (v, r) => r.fs },
        { name: 'usedHalf', value: (v, r) => r.su / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.su) >= 0.03 * r.su,
    },
    {
      ask: 'For this clay s<sub>u</sub>/σ′<sub>v</sub> = 0.22(OCR)<sup>0.8</sup>. Determine the overconsolidation ratio.',
      pick: 'O', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutPower', value: (v, r) => r.su / r.se / 0.22 },
        { name: 'usedTotalStress', value: (v, r) => (r.su / r.so / 0.22) ** 1.25 },
        { name: 'usedPowerPoint8', value: (v, r) => (r.su / r.se / 0.22) ** 0.8 },
        { name: 'leftOutOverburden', value: (v, r) => (r.qc / v.Nk / r.se / 0.22) ** 1.25 },
        { name: 'addedOverburden', value: (v, r) => ((r.qc + r.so) / v.Nk / r.se / 0.22) ** 1.25 },
        { name: 'usedPowerOneAndHalf', value: (v, r) => (r.su / r.se / 0.22) ** 1.5 },
        { name: 'usedTotalWithoutPower', value: (v, r) => r.su / r.so / 0.22 },
        { name: 'gaveHalf', value: (v, r) => r.O / 2 },
      ],
      valid: (x, v, r) => x > 0.3 && Math.abs(x - r.O) >= 0.05 * r.O,
    },
  ],

  solution: (v, r) => [
    `Tip: q<sub>c</sub> = ${v.Fc}/(10 × 10⁻⁴) = ${v.Fc * 1000} Pa = ${r.qc} kPa. Sleeve: ${v.Fs}/(150 × 10⁻⁴) = ${g(1000 * r.fs)} Pa = ${g(r.fs)} kPa. Ratio: ${g(r.fs)}/${r.qc} = ${say(r.Rf)}%.`,
    `Total overburden: ${v.g}(${v.z}) = ${g(r.so)} kPa. s<sub>u</sub> = (${r.qc} − ${g(r.so)})/${v.Nk} = ${say(r.su)} kPa.`,
    `Effective overburden: (${v.g} − 9.81)(${v.z}) = ${g(r.se)} kPa. s<sub>u</sub>/σ′<sub>v</sub> = ${g(r.su / r.se)}. OCR = (${g(r.su / r.se)}/0.22)<sup>1/0.8</sup> = ${say(r.O)}.`,
  ],

  refs: ['Geotechnical engineering: cone penetration test'],

  // Hand-solved: 3.33; 50.9; 5.70.
  reference_instance: { vars: { Fc: 900, Fs: 450, z: 8, g: 17, Nk: 15 }, answers: ['3.33', '50.9', '5.70'] },

  status: 'verified',
  bank_version: null,
};
