// MSTE-HWY-CURL-001 — concrete pavement warmed by the sun: curling stress at the edge.
// Single item. Original scenario and wording (ROADMAP §3).
import { slabCurl } from '../../../js/models/slabCurl.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-CURL-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Concrete pavement warmed by the sun: curling stress at the edge',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 22, max: 32, step: 1, unit: 'GPa' },
    a: { min: 9, max: 12, step: 0.5, unit: '× 10⁻⁶/°C' },
    dT: { min: 8, max: 20, step: 1, unit: '°C' },
    C: { min: 0.55, max: 1.05, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the coefficient is not 1', test: (v) => v.C !== 1 && Math.abs(v.C - 0.85) >= 0.02 },
    { rule: 'the stress stays below the strength of the concrete', test: (v) => { let r; try { r = slabCurl(v); } catch { return false; } return r.s >= 0.6 && r.s <= 3.2; } },
  ],

  stem: 'At noon the top of a concrete pavement slab is {dT}°C warmer than its bottom, and the temperature changes evenly through the thickness. The weight of the slab keeps it from curling freely. E = {E} GPa, and the concrete expands by {a} × 10⁻⁶ per °C. For the length of this slab the curling stress coefficient (Westergaard and Bradbury) is C = {C}.',

  figure: null,
  model: slabCurl,
  live: null,

  items: [
    {
      ask: 'What tensile stress does this cause at the bottom of the slab, in the middle of its long edge?',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'fullyHeld', value: (v, r) => (v.E * v.a * v.dT) / 1000 },
        { name: 'leftOutTwo', value: (v, r) => 2 * r.s },
        { name: 'noCoefficient', value: (v, r) => r.s / v.C },
        { name: 'third', value: (v, r) => (2 * r.s) / 3 },
        { name: 'inverted', value: (v, r) => r.s / (v.C * v.C) },
        { name: 'interior', value: (v, r) => r.s / (1 - 0.15) },
        { name: 'withPoisson', value: (v, r) => (r.s * (1 + 0.15 * v.C)) / (1 - 0.15 * 0.15) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The top is ${v.dT / 2}°C warmer than the mean temperature of the slab, and the bottom is ${v.dT / 2}°C cooler. This is half of the difference.`,
    `If the slab were held perfectly flat, the stress at the bottom would be Eα(ΔT/2) = ${1000 * v.E}(${v.a} × 10⁻⁶)(${v.dT / 2}) = ${g(r.s / v.C)} MPa.`,
    `The coefficient C corrects this for the length of the slab: σ = CEαΔT/2 = ${v.C}(${g(r.s / v.C)}) = ${say(r.s)} MPa. During the day this stress adds to the stress from the wheels. This is one reason to keep the joints close together.`,
  ],

  refs: ['Highway engineering: temperature stresses in rigid pavements'],

  // Hand-solved: 0.9(28 000)(10 x 10^-6)(15)/2 = 1.89.
  reference_instance: { vars: { E: 28, a: 10, dT: 15, C: 0.9 }, answers: ['1.89'] },

  status: 'verified',
  bank_version: null,
};
