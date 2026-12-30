// PSAD-SOM-PIER-001 — short pier with a load off both axes: corner stresses, largest offset without tension.
// Situation. Original scenario and wording (ROADMAP §3).
import { eccentricPier } from '../../../js/models/eccentricPier.js';
import { figPier } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-PIER-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.combined-stress',
  archetype: 'Short pier with a load off both axes: corner stresses, largest offset without tension',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 400, max: 700, step: 50, unit: 'mm' },
    h: { min: 500, max: 900, step: 50, unit: 'mm' },
    P: { min: 400, max: 1500, step: 50, unit: 'kN' },
    ex: { min: 15, max: 60, step: 5, unit: 'mm' },
    ey: { min: 15, max: 80, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the least stress is compression, at least 12% of the average', test: (v) => 6 * (v.ex / v.b + v.ey / v.h) <= 0.88 },
    { rule: 'the largest stress is at least 1.4 times the average', test: (v) => 6 * (v.ex / v.b + v.ey / v.h) >= 0.4 },
    { rule: 'y is the longer side', test: (v) => v.h > v.b },
    { rule: 'the offset along x can grow by 15% or more', test: (v) => (v.b / 6) * (1 - (6 * v.ey) / v.h) >= 1.15 * v.ex },
  ],

  stem: 'A short concrete pier is {b} mm by {h} mm in plan, with the x-axis along the {b} mm side and the y-axis along the {h} mm side. A vertical load of {P} kN acts at x = {ex} mm and y = {ey} mm from the center of the section. Neglect the weight of the pier and assume that it stays elastic.',

  figure: figPier,
  model: eccentricPier,
  live: null,

  items: [
    {
      ask: 'Determine the largest compressive stress.',
      pick: 'most', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveAverage', value: (v, r) => r.avg },
        { name: 'leftOutOffsetY', value: (v, r) => r.avg * (1 + r.kx) },
        { name: 'leftOutOffsetX', value: (v, r) => r.avg * (1 + r.ky) },
        { name: 'usedThree', value: (v, r) => r.avg * (1 + (r.kx + r.ky) / 2) },
        { name: 'swappedSides', value: (v, r) => r.avg * (1 + (6 * v.ex) / v.h + (6 * v.ey) / v.b) },
        { name: 'leftOutAverage', value: (v, r) => r.avg * (r.kx + r.ky) },
      ],
    },
    {
      ask: 'Determine the least compressive stress.',
      pick: 'least', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveAverage', value: (v, r) => r.avg },
        { name: 'leftOutOffsetY', value: (v, r) => r.avg * (1 - r.kx) },
        { name: 'leftOutOffsetX', value: (v, r) => r.avg * (1 - r.ky) },
        { name: 'usedThree', value: (v, r) => r.avg * (1 - (r.kx + r.ky) / 2) },
        { name: 'leftOutAverage', value: (v, r) => r.avg * (r.kx + r.ky) },
        { name: 'swappedTheSides', value: (v, r) => r.avg * (1 - (6 * v.ex) / v.h - (6 * v.ey) / v.b) },
      ],
    },
    {
      ask: 'With the offset along y unchanged, determine the largest offset along x that causes no tension in the section.',
      pick: 'exMax', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutOffsetY', value: (v, r) => v.b / 6 },
        { name: 'usedThirds', value: (v, r) => 2 * r.exMax },
        { name: 'usedLongSide', value: (v, r) => (v.h / 6) * (1 - r.ky) },
        { name: 'addedOffsetY', value: (v, r) => (v.b / 6) * (1 + r.ky) },
        { name: 'usedEighths', value: (v, r) => 0.75 * r.exMax },
      ],
    },
  ],

  solution: (v, r) => [
    `Average stress: P/A = ${g(1000 * v.P)}/(${v.b} × ${v.h}) = ${g(r.avg)} MPa.`,
    `For a rectangle, each bending part is 6e/side of the average: 6(${v.ex})/${v.b} = ${g(r.kx)} and 6(${v.ey})/${v.h} = ${g(r.ky)}.`,
    `Corner nearest the load: ${g(r.avg)}(1 + ${g(r.kx)} + ${g(r.ky)}) = ${say(r.most)} MPa.`,
    `Opposite corner: ${g(r.avg)}(1 − ${g(r.kx)} − ${g(r.ky)}) = ${say(r.least)} MPa, still compression.`,
    `No tension: 6e<sub>x</sub>/${v.b} + ${g(r.ky)} = 1, so e<sub>x</sub> = (${v.b}/6)(1 − ${g(r.ky)}) = ${say(r.exMax)} mm.`,
  ],

  refs: ['Combined axial load and bending about two axes: P/A plus or minus Mc/I for each axis'],

  // Hand-solved: 2.375(1 + 0.36 + 0.45) = 4.29875; 2.375(0.19) = 0.45125; 83.333(0.55) = 45.83.
  reference_instance: { vars: { b: 500, h: 800, P: 950, ex: 30, ey: 60 }, answers: ['4.30', '0.451', '45.8'] },

  status: 'verified',
  bank_version: null,
};
