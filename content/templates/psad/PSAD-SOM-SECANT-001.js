// PSAD-SOM-SECANT-001 — tube with an off-center load: sideways bend, moment and largest stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { eccentricStrut } from '../../../js/models/eccentricStrut.js';
import { figEccentricStrut } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-SECANT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.column-buckling',
  archetype: 'Tube with an off-center load: sideways bend, moment and largest stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    A: { min: 2000, max: 5000, step: 100, unit: 'mm²' },
    I: { min: 6, max: 25, step: 0.5, unit: '× 10⁶ mm⁴' },
    c: { min: 60, max: 100, step: 5, unit: 'mm' },
    L: { min: 3, max: 5.5, step: 0.5, unit: 'm' },
    P: { min: 80, max: 280, step: 10, unit: 'kN' },
    e: { min: 30, max: 80, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the section is a possible square tube', test: (v) => Math.abs((12e6 * v.I) / (v.A * (8 * v.c ** 2 - v.A)) - 1) <= 0.06 },
    { rule: 'the load is 8 to 35% of the Euler load', test: (v) => { let r; try { r = eccentricStrut(v); } catch { return false; } return v.P >= 0.08 * r.Pe && v.P <= 0.35 * r.Pe; } },
    { rule: 'the stress is 80 to 200 MPa', test: (v) => { let r; try { r = eccentricStrut(v); } catch { return false; } return r.f >= 80 && r.f <= 200; } },
  ],

  stem: 'A square steel tube {L} m long is used as a strut with pinned ends. A load of {P} kN acts along the strut but {e} mm away from its axis, moved straight toward the middle of the same face at both ends. The tube has an area of {A:comma} mm² and a moment of inertia of {I} × 10⁶ mm⁴, and its faces are {c} mm from the axis. Use E = 200 GPa.',

  figure: figEccentricStrut,
  model: eccentricStrut,
  live: null,

  items: [
    {
      ask: 'How far does the middle of the strut move sideways?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedConstantMoment', value: (v, r) => (v.P * v.e * v.L ** 2) / (1.6 * v.I * 1000) },
        { name: 'leftOutMinusOne', value: (v, r) => r.y + v.e },
        { name: 'usedWholeLength', value: (v, r) => v.e * Math.abs(1 / Math.cos(Math.PI * Math.sqrt(v.P / r.Pe)) - 1) },
        { name: 'usedHalfAngle', value: (v, r) => v.e * (1 / Math.cos((Math.PI / 4) * Math.sqrt(v.P / r.Pe)) - 1) },
        { name: 'doubledIt', value: (v, r) => 2 * r.y },
        { name: 'usedLoadRatio', value: (v, r) => (v.e * v.P) / r.Pe },
        { name: 'usedStraightRatio', value: (v, r) => (v.e * v.P) / (r.Pe + v.P) },
      ],
      valid: (x) => x > 0.5 && x < 200,
    },
    {
      ask: 'Determine the largest bending moment in the strut.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutBend', value: (v, r) => (v.P * v.e) / 1000 },
        { name: 'usedBendOnly', value: (v, r) => (v.P * r.y) / 1000 },
        { name: 'addedBendTwice', value: (v, r) => (v.P * (v.e + 2 * r.y)) / 1000 },
        { name: 'subtractedBend', value: (v, r) => (v.P * Math.abs(v.e - r.y)) / 1000 },
        { name: 'usedHalfDepth', value: (v, r) => (v.P * v.c) / 1000 },
        { name: 'tookHalf', value: (v, r) => r.M / 2 },
      ],
    },
    {
      ask: 'Determine the largest compressive stress in the strut.',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveAxialOnly', value: (v, r) => (1000 * v.P) / v.A },
        { name: 'gaveBendingOnly', value: (v, r) => (r.M * v.c) / v.I },
        { name: 'gaveOtherFace', value: (v, r) => Math.abs((1000 * v.P) / v.A - (r.M * v.c) / v.I) },
        { name: 'leftOutBend', value: (v, r) => (1000 * v.P) / v.A + (v.P * v.e * v.c) / (1000 * v.I) },
        { name: 'usedWholeDepth', value: (v, r) => (1000 * v.P) / v.A + (2 * r.M * v.c) / v.I },
        { name: 'addedBendTwice', value: (v, r) => (1000 * v.P) / v.A + (v.P * (v.e + 2 * r.y) * v.c) / (1000 * v.I) },
      ],
      valid: (x) => x > 8,
    },
  ],

  solution: (v, r) => [
    `Euler load: π²(200)(${v.I})/${v.L}² = ${g(r.Pe)} kN. √(P/P<sub>e</sub>) = ${g(Math.sqrt(v.P / r.Pe))}, so the angle (π/2)√(P/P<sub>e</sub>) is ${g(90 * Math.sqrt(v.P / r.Pe))}°.`,
    `Bend at the middle: e(sec ${g(90 * Math.sqrt(v.P / r.Pe))}° − 1) = ${v.e}(${g(1 / Math.cos((Math.PI / 2) * Math.sqrt(v.P / r.Pe)))} − 1) = ${say(r.y)} mm.`,
    `Moment there: ${v.P}(${v.e} + ${g(r.y)})/1000 = ${say(r.M)} kN·m.`,
    `Stress: P/A + Mc/I = ${g((1000 * v.P) / v.A)} + ${g((r.M * v.c) / v.I)} = ${say(r.f)} MPa.`,
    `The bend grows faster than the load, so twice the load gives more than twice the stress.`,
  ],

  refs: ['Mechanics of materials: secant formula for eccentrically loaded columns'],

  // Hand-solved: P<sub>e</sub> = 1418.8; 90√0.09163 = 27.24°, sec = 1.12477: 4.99 mm; 130(44.991)/1000 = 5.85; 46.43 + 5.849(80)/11.5 = 87.1.
  reference_instance: { vars: { A: 2800, I: 11.5, c: 80, L: 4, P: 130, e: 40 }, answers: ['4.99', '5.85', '87.1'] },

  status: 'verified',
  bank_version: null,
};
