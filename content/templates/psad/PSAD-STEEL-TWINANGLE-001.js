// PSAD-STEEL-TWINANGLE-001 — two angles bolted through one leg: shear lag, effective net area, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { twinAngleTie } from '../../../js/models/twinAngleTie.js';
import { figTwinAngleTie } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-TWINANGLE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Two angles bolted through one leg: shear lag, effective net area, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 2400, max: 4800, step: 100, unit: 'mm²' },
    t: { min: 8, max: 12, step: 1, unit: 'mm' },
    e: { min: 20, max: 24, step: 2, unit: 'mm' },
    x: { min: 20, max: 32, step: 1, unit: 'mm' },
    s: { min: 60, max: 80, step: 5, unit: 'mm' },
    n: { min: 3, max: 5, step: 1, unit: 'bolts' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
    Fu: { min: 400, max: 450, step: 50, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the grade is real', test: (v) => (v.Fy === 248 && v.Fu === 400) || (v.Fy === 345 && v.Fu === 450) },
    { rule: 'the area fits the thickness', test: (v) => v.A / (2 * v.t) >= 130 && v.A / (2 * v.t) <= 200 },
    { rule: 'the two strengths are not close', test: (v) => { let r; try { r = twinAngleTie(v); } catch { return false; } return Math.abs(r.Py - r.Pr) >= 0.018 * r.P; } },
  ],

  stem: 'A tension member of two angles is bolted to a gusset plate between them, through one leg of each angle, with one line of {n} bolts spaced {s} mm center to center. The two angles have a total gross area of {A} mm² and are {t} mm thick. Take each hole as {e} mm wide, damage included. The centroid of each angle is {x} mm from the face of the gusset. F<sub>y</sub> = {Fy} MPa and F<sub>u</sub> = {Fu} MPa. Use U = 1 − x̄/ℓ.',

  figure: figTwinAngleTie,
  model: twinAngleTie,
  live: null,

  items: [
    {
      ask: 'Determine the shear lag factor U.',
      pick: 'U', unit: '', sig: 3,
      distractors: [
        { name: 'usedNumberOfBolts', value: (v, r) => 1 - v.x / (v.s * v.n) },
        { name: 'usedOneSpace', value: (v, r) => 1 - v.x / v.s },
        { name: 'gaveRatio', value: (v, r) => v.x / (v.s * (v.n - 1)) },
        { name: 'usedTwoSpacesLess', value: (v, r) => 1 - (2 * v.x) / (v.s * (v.n - 1)) },
        { name: 'usedOneMoreSpace', value: (v, r) => 1 - v.x / (v.s * (v.n + 1)) },
        { name: 'usedHalfDistance', value: (v, r) => 1 - v.x / (2 * v.s * (v.n - 1)) },
      ],
      valid: (x, v, r) => x > 0.3 && x < 1 && Math.abs(x - r.U) >= 0.02 * r.U,
    },
    {
      ask: 'Determine the effective net area of the two angles.',
      pick: 'Ae', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutShearLag', value: (v, r) => r.An },
        { name: 'leftOutHoles', value: (v, r) => r.U * v.A },
        { name: 'tookOneHole', value: (v, r) => r.U * (v.A - v.e * v.t) },
        { name: 'tookEveryHole', value: (v, r) => r.U * (v.A - 2 * v.n * v.e * v.t) },
        { name: 'usedOneSpace', value: (v, r) => (1 - v.x / v.s) * r.An },
        { name: 'tookFourHoles', value: (v, r) => r.U * (v.A - 4 * v.e * v.t) },
        { name: 'used85Percent', value: (v, r) => 0.85 * v.A * r.U },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ae) >= 0.03 * r.Ae,
    },
    {
      ask: 'Determine the design strength for yielding and rupture. Block shear and the bolts are checked elsewhere.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveLarger', value: (v, r) => Math.max(r.Py, r.Pr) },
        { name: 'leftOutShearLag', value: (v, r) => (0.75 * v.Fu * r.An) / 1000 },
        { name: 'leftOutFactor', value: (v, r) => (v.Fy * v.A) / 1000 },
        { name: 'usedYieldOnNet', value: (v, r) => (0.9 * v.Fy * r.Ae) / 1000 },
        { name: 'usedYieldWith75', value: (v, r) => (0.75 * v.Fy * v.A) / 1000 },
        { name: 'ruptureWithoutFactor', value: (v, r) => (v.Fu * r.Ae) / 1000 },
        { name: 'ruptureWith90', value: (v, r) => (0.9 * v.Fu * r.Ae) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Length of the connection: ${v.n - 1} spaces of ${v.s} mm = ${v.s * (v.n - 1)} mm. U = 1 − ${v.x}/${v.s * (v.n - 1)} = ${say(r.U)}.`,
    `One hole crosses each angle: A<sub>n</sub> = ${v.A} − 2(${v.e})(${v.t}) = ${r.An} mm². A<sub>e</sub> = ${g(r.U)}(${r.An}) = ${say(r.Ae)} mm².`,
    `Yielding of the gross area: 0.90(${v.Fy})(${v.A})/1000 = ${g(r.Py)} kN. Rupture of the net area: 0.75(${v.Fu})(${g(r.Ae)})/1000 = ${g(r.Pr)} kN. The smaller one governs: ${say(r.P)} kN.`,
  ],

  refs: ['NSCP 2015 Chapter 5: tension members, shear lag'],

  // Hand-solved: 8/9; 2275.6; 669.6.
  reference_instance: { vars: { A: 3000, t: 10, e: 22, x: 25, s: 75, n: 4, Fy: 248, Fu: 400 }, answers: ['0.889', '2280', '670'] },

  status: 'verified',
  bank_version: null,
};
