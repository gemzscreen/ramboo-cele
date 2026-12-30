// HGE-SOIL-CELLPRESS-001 — soil with cohesion in a triaxial cell: axial stress at failure, shear stress on the plane, cell pressure needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { cellPressureNeeded } from '../../../js/models/cellPressureNeeded.js';
import { figCellSample } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-CELLPRESS-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.mohr-coulomb',
  archetype: 'Soil with cohesion in a triaxial cell: axial stress at failure, shear stress on the plane, cell pressure needed',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 8, max: 40, step: 1, unit: 'kPa' },
    f: { min: 18, max: 34, step: 1, unit: '°' },
    s3: { min: 60, max: 250, step: 10, unit: 'kPa' },
    A: { min: 300, max: 1200, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the sample would fail at the first cell pressure', test: (v) => { let r; try { r = cellPressureNeeded(v); } catch { return false; } return v.A >= 1.2 * r.s1 && v.A <= 2.2 * r.s1; } },
  ],

  stem: 'Earlier drained tests on a silty clay gave a cohesion of {c} kPa and a friction angle of {f}°. A new sample stands in the triaxial cell under a cell pressure of {s3} kPa. The axial stress is raised slowly, with the drains open and no pore pressure, until the sample fails.',

  figure: figCellSample,
  model: cellPressureNeeded,
  live: null,

  items: [
    {
      ask: 'Determine the total axial stress on the sample when it fails.',
      pick: 's1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedOnly', value: (v, r) => r.s1 - v.s3 },
        { name: 'noCohesion', value: (v, r) => r.N * v.s3 },
        { name: 'noTwo', value: (v, r) => r.N * v.s3 + r.a / 2 },
        { name: 'rootForgotten', value: (v, r) => r.N * v.s3 + 2 * v.c * r.N },
        { name: 'squareForgotten', value: (v, r) => Math.sqrt(r.N) * v.s3 + r.a },
        { name: 'cohesionSubtracted', value: (v, r) => r.N * v.s3 - r.a },
        { name: 'cellTwice', value: (v, r) => r.s1 + v.s3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
    {
      ask: 'Determine the shear stress on the failure plane at that moment.',
      pick: 't', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => (r.s1 - v.s3) / 2 },
        { name: 'cellStrength', value: (v, r) => v.c + v.s3 * Math.tan((v.f * Math.PI) / 180) },
        { name: 'sine', value: (v, r) => ((r.s1 - v.s3) / 2) * Math.sin((v.f * Math.PI) / 180) },
        { name: 'diameter', value: (v, r) => 2 * r.t },
        { name: 'noCohesion', value: (v, r) => r.t - v.c },
        { name: 'meanStress', value: (v, r) => v.c + ((r.s1 + v.s3) / 2) * Math.tan((v.f * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'Another sample of this clay must carry a total axial stress of {A} kPa. What is the least cell pressure for this?',
      pick: 'm', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noCohesion', value: (v, r) => v.A / r.N },
        { name: 'straightRatio', value: (v, r) => (v.A * v.s3) / r.s1 },
        { name: 'cohesionAdded', value: (v, r) => (v.A + r.a) / r.N },
        { name: 'noTwo', value: (v, r) => (v.A - r.a / 2) / r.N },
        { name: 'squareForgotten', value: (v, r) => (v.A - r.a) / Math.sqrt(r.N) },
        { name: 'extraAdded', value: (v, r) => v.s3 + v.A - r.s1 },
        { name: 'half', value: (v, r) => r.m / 1.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.03 * r.m,
    },
  ],

  solution: (v, r) => [
    `σ<sub>1</sub> = σ<sub>3</sub> tan²(45° + φ/2) + 2c tan(45° + φ/2) with tan(45° + ${v.f / 2}°) = ${g(Math.sqrt(r.N))}: σ<sub>1</sub> = ${v.s3}(${g(r.N)}) + 2(${v.c})(${g(Math.sqrt(r.N))}) = ${say(r.s1)} kPa.`,
    `The Mohr circle has a radius of (${g(r.s1)} − ${v.s3})/2 = ${g((r.s1 - v.s3) / 2)} kPa. It touches the strength line at a point whose shear stress is R cos φ: τ = ${g((r.s1 - v.s3) / 2)} cos ${v.f}° = ${say(r.t)} kPa. The largest shear stress in the sample is R, but it acts on a plane at 45° that has more strength.`,
    `Solve the same equation for the cell pressure: σ<sub>3</sub> = [${v.A} − 2(${v.c})(${g(Math.sqrt(r.N))})]/${g(r.N)} = ${say(r.m)} kPa. Each kPa of side pressure lets the soil carry ${g(r.N)} kPa more along the axis.`,
  ],

  refs: ['Soil mechanics: Mohr-Coulomb strength, triaxial test'],

  // Hand-solved: 25 kPa, 30 degrees, 100, 600: 300 + 86.6025 = 386.603; 143.301(0.866025) = 124.103; 513.397/3 = 171.132.
  reference_instance: { vars: { c: 25, f: 30, s3: 100, A: 600 }, answers: ['387', '124', '171'] },

  status: 'verified',
  bank_version: null,
};
