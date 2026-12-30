// PSAD-CMT-CYL-001 — compression and splitting tests on concrete cylinders.
// Situation. Original scenario and wording (ROADMAP §3).
import { cylinderTests } from '../../../js/models/cylinderTests.js';
import { figCylinderTests } from '../../../js/figures/details.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-CMT-CYL-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Concrete cylinder tests: compressive strength, splitting tensile strength, modulus of elasticity',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    d: { min: 100, max: 150, step: 50, unit: 'mm' },
    Pc: { min: 160, max: 800, step: 10, unit: 'kN' },
    Ps: { min: 60, max: 280, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'compressive strength between 21 and 45 MPa', test: (v) => { const x = cylinderTests(v).fc; return x >= 21 && x <= 45; } },
    { rule: 'splitting strength 8% to 12% of the compressive strength', test: (v) => { const r = cylinderTests(v); return r.fct >= 0.08 * r.fc && r.fct <= 0.12 * r.fc; } },
  ],

  stem: 'Two concrete cylinders from the same batch are tested at 28 days. Both are {d} mm in diameter and twice as long as they are wide. The first is loaded along its axis and crushes at {Pc} kN. The second is laid on its side '
    + 'and loaded along its full length, and it splits at {Ps} kN. The concrete is of normal weight. For the modulus of elasticity use the NSCP 2015 expression 4700√f<sub>c</sub>, with the measured strength taken as f<sub>c</sub>.',

  figure: figCylinderTests,
  model: cylinderTests,
  live: null,

  items: [
    {
      ask: 'Determine the compressive strength of the first cylinder.',
      pick: 'fc', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedDiameterAsRadius', value: (v, r) => r.fc / 4 },
        { name: 'usedSquareArea', value: (v, r) => (r.fc * Math.PI) / 4 },
        { name: 'appliedCylinderFactor', value: (v, r) => 0.85 * r.fc },
        { name: 'forgotToSquareRadius', value: (v, r) => r.fc / 2 },
        { name: 'dividedByCylinderFactor', value: (v, r) => r.fc / 0.85 },
      ],
    },
    {
      ask: 'Determine the splitting tensile strength from the second cylinder.',
      pick: 'fct', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'forgotTheTwo', value: (v, r) => r.fct / 2 },
        { name: 'dividedByDiametralArea', value: (v, r) => (r.fct * Math.PI) / 2 },
        { name: 'dividedByEndArea', value: (v, r) => (v.Ps * 1000) / r.area },
        { name: 'usedModulusOfRuptureFormula', value: (v, r) => 0.62 * Math.sqrt(r.fc) },
        { name: 'usedDiameterForLength', value: (v, r) => 2 * r.fct },
      ],
    },
    {
      ask: 'Determine the modulus of elasticity of the concrete.',
      pick: 'Ec', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedOldCoefficient', value: (v, r) => 5000 * Math.sqrt(r.fc) },
        { name: 'usedReducedStrength', value: (v, r) => 4700 * Math.sqrt(0.85 * r.fc) },
        { name: 'multipliedByStrength', value: (v, r) => 1000 * r.fc },
        { name: 'reducedTheModulus', value: (v, r) => 0.7 * r.Ec },
        { name: 'usedHalfOfStrength', value: (v, r) => 4700 * Math.sqrt(r.fc / 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `End area: πd²/4 = π(${v.d})²/4 = ${g(r.area)} mm². Compressive strength: ${v.Pc}(1000)/${g(r.area)} = ${f(r.fc)} MPa.`,
    `A line load along the length pulls the cylinder apart on its vertical diameter. The tensile stress there is 2P/(πLd), with L = 2d = ${r.L} mm.`,
    `Splitting strength: 2(${v.Ps})(1000)/[π(${r.L})(${v.d})] = ${f(r.fct)} MPa, about ${formatSig((100 * r.fct) / r.fc, 2)}% of the compressive strength.`,
    `Modulus of elasticity: 4700√${g(r.fc)} = ${f(r.Ec)} MPa.`,
  ],

  refs: ['NSCP 2015 Section 419.2.2.1(b): Ec = 4700√f′c for normal-weight concrete, MPa', 'Splitting tensile strength: 2P/(πLd)'],

  // Hand-solved: area 17671.5; fc = 500000/17671.5 = 28.294; fct = 360000/(pi x 300 x 150) = 2.5465; Ec = 4700(5.31921) = 25000.
  reference_instance: { vars: { d: 150, Pc: 500, Ps: 180 }, answers: ['28.3', '2.55', '25000'] },

  status: 'verified',
  bank_version: null,
};
