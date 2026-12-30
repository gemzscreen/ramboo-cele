// PSAD-SOM-ROSETTE-001 — three strain gauges at 45° steps: shear strain, principal strain, principal stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { rosette45 } from '../../../js/models/rosette45.js';
import { figRosette } from '../../../js/figures/hingesAndHarvest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-ROSETTE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Three strain gauges at 45° steps: shear strain, principal strain, principal stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 200, max: 700, step: 10, unit: 'x10⁻⁶' },
    b: { min: 100, max: 600, step: 10, unit: 'x10⁻⁶' },
    c: { min: -400, max: -50, step: 10, unit: 'x10⁻⁶' },
    E: { min: 200000, max: 200000, step: 1000, unit: 'MPa' },
    n: { min: 0.3, max: 0.3, step: 0.01, unit: '' },
  },
  constraints: [
    { rule: 'the tension is clearly larger than the compression', test: (v) => v.a >= -v.c + 40 },
    { rule: 'the shear strain is clear', test: (v) => { let r; try { r = rosette45(v); } catch { return false; } return r.g >= 100 && r.g <= 900 && Math.abs(r.g - v.b) >= 30; } },
    { rule: 'the largest stress is 50 to 160 MPa', test: (v) => { let r; try { r = rosette45(v); } catch { return false; } return r.s1 >= 50 && r.s1 <= 160; } },
  ],

  stem: 'Three strain gauges are glued to the free surface of a steel girder. Under a test load the gauge along the x-axis reads {a} × 10⁻⁶, the gauge along the y-axis reads {c:signed} × 10⁻⁶, and the gauge at 45° between them reads {b} × 10⁻⁶. Positive strains are tension. Use E = 200 GPa and Poisson’s ratio 0.3.',

  figure: figRosette,
  model: rosette45,
  live: null,

  items: [
    {
      ask: 'Determine the shear strain γ<sub>xy</sub>, in millionths.',
      pick: 'g', unit: '× 10⁻⁶', sig: 3,
      distractors: [
        { name: 'gaveHalf', value: (v, r) => r.g / 2 },
        { name: 'leftOutTwo', value: (v, r) => Math.abs(v.b - v.a - v.c) },
        { name: 'gaveGauge', value: (v, r) => v.b },
        { name: 'addedStrains', value: (v, r) => 2 * v.b + v.a + v.c },
        { name: 'gaveDifference', value: (v, r) => v.a - v.c },
        { name: 'tookSizeOfC', value: (v, r) => Math.abs(2 * v.b - v.a + v.c) },
      ],
      valid: (x) => x > 10,
    },
    {
      ask: 'Determine the largest tensile principal strain, in millionths.',
      pick: 'e1', unit: '× 10⁻⁶', sig: 3,
      distractors: [
        { name: 'gaveRadius', value: (v, r) => r.R },
        { name: 'usedWholeShearStrain', value: (v, r) => r.m + Math.hypot((v.a - v.c) / 2, r.g) },
        { name: 'leftOutShear', value: (v, r) => v.a },
        { name: 'subtractedMean', value: (v, r) => r.R - r.m },
        { name: 'usedWholeDifference', value: (v, r) => r.m + Math.hypot(v.a - v.c, r.g / 2) },
        { name: 'gaveSmaller', value: (v, r) => Math.abs(r.e2) },
        { name: 'usedWholeDiameter', value: (v, r) => r.m + 2 * r.R },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e1) >= 0.05 * r.e1,
    },
    {
      ask: 'Determine the largest tensile principal stress.',
      pick: 's1', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutOtherStrain', value: (v, r) => (v.E * r.e1) / 1e6 },
        { name: 'gaveSmaller', value: (v, r) => Math.abs(r.s2) },
        { name: 'leftOutPoisson', value: (v, r) => (v.E * (r.e1 + v.n * r.e2)) / 1e6 },
        { name: 'addedSizes', value: (v, r) => ((v.E / (1 - v.n * v.n)) * (r.e1 - v.n * r.e2)) / 1e6 },
        { name: 'usedOnePlusPoisson', value: (v, r) => (v.E * (r.e1 + v.n * r.e2)) / (1 + v.n) / 1e6 },
        { name: 'usedGaugeStrain', value: (v, r) => ((v.E / (1 - v.n * v.n)) * (v.a + v.n * v.c)) / 1e6 },
        { name: 'leftOutPoissonTerm', value: (v, r) => ((v.E / (1 - v.n * v.n)) * r.e1) / 1e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.05 * r.s1,
    },
  ],

  solution: (v, r) => [
    `ε<sub>45</sub> = (ε<sub>x</sub> + ε<sub>y</sub>)/2 + γ<sub>xy</sub>/2, so γ<sub>xy</sub> = 2(${v.b}) − ${v.a} ${v.c < 0 ? '+' : '−'} ${Math.abs(v.c)} = ${r.g} × 10⁻⁶.`,
    `Mohr’s circle of strain: center (${v.a} − ${Math.abs(v.c)})/2 = ${g(r.m).replace('-', '−')}, radius √[(${v.a} + ${Math.abs(v.c)})²/4 + ${r.g}²/4] = ${g(r.R)}.`,
    `Principal strains: ${g(r.m).replace('-', '−')} + ${g(r.R)} = ${say(r.e1)} and ${g(r.m).replace('-', '−')} − ${g(r.R)} = ${g(r.e2).replace('-', '−')}, in millionths.`,
    `Plane stress: σ<sub>1</sub> = E(ε<sub>1</sub> + νε<sub>2</sub>)/(1 − ν²) = 200,000[${g(r.e1)} − 0.3(${g(-r.e2)})](10⁻⁶)/0.91 = ${say(r.s1)} MPa.`,
  ],

  refs: ['Strength of materials: strain rosette, Mohr’s circle of strain, Hooke’s law for plane stress'],

  // Hand-solved: 600 − 400 + 200 = 400; 100 + √(300² + 200²) = 461; 200,000(460.56 − 78.17)(10⁻⁶)/0.91 = 84.0.
  reference_instance: { vars: { a: 400, b: 300, c: -200, E: 200000, n: 0.3 }, answers: ['400', '461', '84.0'] },

  status: 'verified',
  bank_version: null,
};
