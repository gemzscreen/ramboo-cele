// MSTE-HWY-JOINT-001 — opening of a contraction joint: cooling and shrinkage.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { jointOpening } from '../../../js/models/jointOpening.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-JOINT-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Opening of a contraction joint: cooling and shrinkage',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 4, max: 6, step: 0.25, unit: 'm' },
    dT: { min: 12, max: 35, step: 1, unit: '°C' },
    a: { min: 9, max: 11.5, step: 0.5, unit: '' },
    e: { min: 150, max: 450, step: 25, unit: '' },
    C: { min: 0.65, max: 0.8, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the opening is 1 mm or more', test: (v) => { let r; try { r = jointOpening(v); } catch { return false; } return r.w >= 1; } },
  ],

  stem: 'A plain concrete pavement has contraction joints every {L} m. After it hardens, its temperature falls by {dT}°C and it shrinks by {e} × 10⁻⁶ as it dries. The thermal coefficient of the concrete is {a} × 10⁻⁶ per °C. Friction on the subbase lets only {C} of the free movement take place.',

  figure: null,
  model: jointOpening,
  live: null,

  items: [
    {
      ask: 'How wide does each joint open?',
      pick: 'w', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutShrinkage', value: (v, r) => r.heat },
        { name: 'leftOutCooling', value: (v, r) => r.dry },
        { name: 'leftOutRestraint', value: (v, r) => r.w / v.C },
        { name: 'usedHalfSlab', value: (v, r) => r.w / 2 },
        { name: 'subtractedShrinkage', value: (v, r) => Math.abs(r.heat - r.dry) },
        { name: 'restrainedCoolingOnly', value: (v, r) => r.heat + r.dry / v.C },
        { name: 'restrainedShrinkageOnly', value: (v, r) => r.heat / v.C + r.dry },
      ],
      valid: (x) => x > 0.2,
    },
  ],

  solution: (v, r) => [
    `Cooling: ${v.a} × 10⁻⁶(${v.dT}) = ${g(v.a * v.dT)} × 10⁻⁶. With shrinkage: ${g(v.a * v.dT + v.e)} × 10⁻⁶.`,
    `Each slab is ${v.L} m long and pulls in from both ends, so each joint gets the shortening of one whole slab.`,
    `w = ${v.C}(${g(1000 * v.L)})(${g(v.a * v.dT + v.e)} × 10⁻⁶) = ${say(r.w)} mm.`,
  ],

  refs: ['Highway engineering: joint opening of concrete pavements (AASHTO form)'],

  // Hand-solved: 0.8(5000)(250 + 300)(10⁻⁶) = 2.20.
  reference_instance: { vars: { L: 5, dT: 25, a: 10, e: 300, C: 0.8 }, answers: ['2.20'] },

  status: 'verified',
  bank_version: null,
};
