// PSAD-CMT-CHORD-001 — cylinder with a strain gauge: strength, measured modulus of elasticity, modulus by the code rule.
// Situation. Original scenario and wording (ROADMAP §3).
import { chordModulus } from '../../../js/models/chordModulus.js';
import { figStrainCylinder } from '../../../js/figures/liftsAndGussets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-CHORD-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Cylinder with a strain gauge: strength, measured modulus of elasticity, modulus by the code rule',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 400, max: 700, step: 5, unit: 'kN' },
    P1: { min: 14, max: 26, step: 0.5, unit: 'kN' },
    e2: { min: 380, max: 600, step: 5, unit: '×10⁻⁶' },
  },
  constraints: [
    { rule: 'the measured value is 75 to 95% of the code value', test: (v) => { let r; try { r = chordModulus(v); } catch { return false; } return r.E >= 0.75 * r.Ec && r.E <= 0.95 * r.Ec && 20 * r.s1 >= r.E && 20 * r.s1 <= 1.12 * r.E; } },
  ],

  stem: 'A concrete cylinder, 150 mm in diameter and 300 mm high, is loaded with a strain gauge on its side. The gauge reads a strain of 50 × 10⁻⁶ at {P1} kN and {e2} × 10⁻⁶ at 40% of the load at failure. The cylinder then fails at {P} kN. The modulus of elasticity from the test is the slope of the straight line between the two readings.',

  figure: figStrainCylinder,
  model: chordModulus,
  live: null,

  items: [
    {
      ask: 'Determine the compressive strength of the cylinder.',
      pick: 'fc', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedRadius', value: (v, r) => r.fc / 4 },
        { name: 'usedSquare', value: (v, r) => (1000 * v.P) / 22500 },
        { name: 'usedSideArea', value: (v, r) => (1000 * v.P) / (Math.PI * 150 * 300) },
        { name: 'fortyPercent', value: (v, r) => r.s2 },
        { name: 'usedHeight', value: (v, r) => (1000 * v.P) / 45000 },
        { name: 'usedEightyFive', value: (v, r) => 0.85 * r.fc },
        { name: 'dividedByEightyFive', value: (v, r) => r.fc / 0.85 },
        { name: 'usedSmallCylinder', value: (v, r) => 2.25 * r.fc },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.fc) >= 0.03 * r.fc,
    },
    {
      ask: 'Determine the modulus of elasticity from the test.',
      pick: 'E', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'fromZero', value: (v, r) => (1000 * r.s2) / v.e2 },
        { name: 'leftOutFirstLoad', value: (v, r) => (1000 * r.s2) / (v.e2 - 50) },
        { name: 'leftOutFirstStrain', value: (v, r) => (1000 * (r.s2 - r.s1)) / v.e2 },
        { name: 'codeRule', value: (v, r) => r.Ec },
        { name: 'secantToFailure', value: (v, r) => (1000 * r.fc) / 2000 },
        { name: 'usedHalfStrength', value: (v, r) => (1000 * (0.5 * r.fc - r.s1)) / (v.e2 - 50) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.025 * r.E,
    },
    {
      ask: 'What modulus does NSCP 2015 give for normal-weight concrete of this strength?',
      pick: 'Ec', unit: 'GPa', sig: 3,
      distractors: [
        { name: 'measured', value: (v, r) => r.E },
        { name: 'usedEightyFive', value: (v, r) => 4.7 * Math.sqrt(0.85 * r.fc) },
        { name: 'usedLinear', value: (v, r) => r.fc },
        { name: 'usedFiveThousand', value: (v, r) => 5 * Math.sqrt(r.fc) },
        { name: 'usedSquareArea', value: (v, r) => 4.7 * Math.sqrt((1000 * v.P) / 22500) },
        { name: 'usedFortyPercent', value: (v, r) => 4.7 * Math.sqrt(r.s2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ec) >= 0.03 * r.Ec,
    },
  ],

  solution: (v, r) => [
    `Area: π(150)²/4 = 17 671 mm². Strength: ${1000 * v.P}/17 671 = ${say(r.fc)} MPa.`,
    `Stresses: ${1000 * v.P1}/17 671 = ${g(r.s1)} MPa and 0.4(${g(r.fc)}) = ${g(r.s2)} MPa. E = (${g(r.s2)} − ${g(r.s1)})/[(${v.e2} − 50) × 10⁻⁶] = ${g(1000 * r.E)} MPa = ${say(r.E)} GPa. The first reading is not taken at zero, because the very first readings are the least certain.`,
    `E<sub>c</sub> = 4700√f′<sub>c</sub> = 4700√${g(r.fc)} = ${g(1000 * r.Ec)} MPa = ${say(r.Ec)} GPa. The test gives about ${Math.round((100 * r.E) / r.Ec)}% of this. The rule is only an average, and the kind of gravel changes the real value.`,
  ],

  refs: ['NSCP 2015 Section 419.2.2: modulus of elasticity', 'Chord modulus of concrete cylinders'],

  // Hand-solved: 30.0; 25.0; 25.7.
  reference_instance: { vars: { P: 530, P1: 22, e2: 520 }, answers: ['30.0', '22.9', '25.7'] },

  status: 'verified',
  bank_version: null,
};
