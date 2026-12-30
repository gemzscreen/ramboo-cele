// PSAD-CMT-BOND-001 — bar pulled out of a concrete block: stress in the bar, average bond stress, length at which the bar yields.
// Situation. Original scenario and wording (ROADMAP §3).
import { bondTest } from '../../../js/models/bondTest.js';
import { figBondTest } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-BOND-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Bar pulled out of a concrete block: stress in the bar, average bond stress, length at which the bar yields',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    db: { min: 16, max: 25, step: 1, unit: 'mm' },
    lb: { min: 60, max: 160, step: 5, unit: 'mm' },
    P: { min: 25, max: 110, step: 1, unit: 'kN' },
    fy: { min: 280, max: 420, step: 140, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common bar size', test: (v) => [16, 20, 25].includes(v.db) },
    { rule: 'the bonded length is 4 to 6 times the bar', test: (v) => v.lb >= 4 * v.db && v.lb <= 6 * v.db },
    { rule: 'the bond stress is 7 to 16 MPa and the bar stays below yielding', test: (v) => { let r; try { r = bondTest(v); } catch { return false; } return r.u >= 7 && r.u <= 16 && r.fs <= 0.85 * v.fy; } },
  ],

  stem: 'To test the bond, a deformed bar {db} mm in diameter is cast in a concrete block. Plastic tubes keep the bar free of the concrete except along {lb} mm in the middle. The bar is pulled at one end, while the block bears against a steel plate at that end. The bar slips when the pull reaches {P} kN. The steel yields at {fy} MPa.',

  figure: figBondTest,
  model: bondTest,
  live: null,

  items: [
    {
      ask: 'Determine the tensile stress in the pulled end of the bar when it slips.',
      pick: 'fs', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'radiusAsDiameter', value: (v, r) => 4 * r.fs },
        { name: 'squareBar', value: (v, r) => (1000 * v.P) / (v.db * v.db) },
        { name: 'bondStress', value: (v, r) => r.u },
        { name: 'doubled', value: (v, r) => 2 * r.fs },
        { name: 'halfOnly', value: (v, r) => r.fs / 2 },
        { name: 'ofYield', value: (v, r) => (v.fy + r.fs) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fs) >= 0.03 * r.fs,
    },
    {
      ask: 'Determine the average bond stress along the bonded length.',
      pick: 'u', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutPi', value: (v, r) => (1000 * v.P) / (v.db * v.lb) },
        { name: 'radiusOnly', value: (v, r) => 2 * r.u },
        { name: 'quarter', value: (v, r) => r.u / 4 },
        { name: 'withTheEnd', value: (v, r) => (1000 * v.P) / (Math.PI * v.db * v.lb + (Math.PI * v.db * v.db) / 4) },
        { name: 'halfOnly', value: (v, r) => r.u / 2 },
        { name: 'fourOverPi', value: (v, r) => (4 * r.u) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.03 * r.u,
    },
    {
      ask: 'With the same average bond stress, what bonded length would let the bar just reach its yield strength?',
      pick: 'Ly', unit: 'mm', sig: 3,
      distractors: [
        { name: 'testLength', value: (v, r) => v.lb },
        { name: 'leftOutFour', value: (v, r) => 4 * r.Ly },
        { name: 'halved', value: (v, r) => r.Ly / 2 },
        { name: 'inverted', value: (v, r) => (v.lb * r.fs) / v.fy },
        { name: 'codeMargin', value: (v, r) => 1.25 * r.Ly },
        { name: 'usedPi', value: (v, r) => (v.db * v.fy) / (Math.PI * r.u) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ly) >= 0.03 * r.Ly,
    },
  ],

  solution: (v, r) => [
    `Area of the bar: (π/4)(${v.db})² = ${g((Math.PI * v.db * v.db) / 4)} mm². Stress: ${1000 * v.P}/${g((Math.PI * v.db * v.db) / 4)} = ${say(r.fs)} MPa.`,
    `The bond acts on the surface of the bar: π(${v.db})(${v.lb}) = ${g(Math.PI * v.db * v.lb)} mm². ${1000 * v.P}/${g(Math.PI * v.db * v.lb)} = ${say(r.u)} MPa.`,
    `The pull at yielding is ${v.fy}/${g(r.fs)} = ${g(v.fy / r.fs)} times larger, and so is the length: ${g(v.fy / r.fs)}(${v.lb}) = ${say(r.Ly)} mm. The development length of the code is longer, because the bond stress is not uniform along a long bar and the concrete cover may split.`,
  ],

  refs: ['Concrete testing: pullout test, bond stress'],

  // Hand-solved: 200; 10; 200 at 20 pi kN.
  reference_instance: { vars: { db: 20, lb: 100, P: 63, fy: 420 }, answers: ['201', '10.0', '209'] },

  status: 'verified',
  bank_version: null,
};
