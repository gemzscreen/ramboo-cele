// PSAD-EM-PIPES-001 — two pipes in a bin: force between them, force on a wall, force on the floor.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipesInBin } from '../../../js/models/pipesInBin.js';
import { figPipesInBin } from '../../../js/figures/framesAndPipes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-PIPES-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Two pipes in a bin: force between them, force on a wall, force on the floor',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 0.8, max: 1.2, step: 0.05, unit: 'm' },
    b: { min: 1.3, max: 2, step: 0.05, unit: 'm' },
    W1: { min: 4, max: 16, step: 0.5, unit: 'kN' },
    W2: { min: 5, max: 24, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the pipes lie at a clear angle', test: (v) => (v.b - v.d) / v.d >= 0.4 && (v.b - v.d) / v.d <= 0.85 },
    { rule: 'the weights differ', test: (v) => Math.abs(v.W1 - v.W2) >= 1 },
  ],

  stem: 'Two pipes, each {d} m in outer diameter, lie in a bin with a level floor and upright walls {b} m apart. The lower pipe touches the floor and the left wall. The upper pipe weighs {W1} kN and rests on the lower pipe and against the right wall. The lower pipe weighs {W2} kN. All surfaces are smooth.',

  figure: figPipesInBin,
  model: pipesInBin,
  live: null,

  items: [
    {
      ask: 'Determine the force between the two pipes.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => v.W1 },
        { name: 'usedCosine', value: (v, r) => v.W1 / Math.cos((r.q * Math.PI) / 180) },
        { name: 'usedBothWeights', value: (v, r) => (v.W1 + v.W2) / Math.sin((r.q * Math.PI) / 180) },
        { name: 'multipliedBySine', value: (v, r) => v.W1 * Math.sin((r.q * Math.PI) / 180) },
        { name: 'usedLowerPipe', value: (v, r) => v.W2 / Math.sin((r.q * Math.PI) / 180) },
        { name: 'addedWall', value: (v, r) => v.W1 + r.P },
        { name: 'gaveSumOfWeights', value: (v, r) => v.W1 + v.W2 },
      ],
      valid: (x, v, r) => x >= 0.7 * v.W1 && Math.abs(x - r.N) >= 0.05 * r.N,
    },
    {
      ask: 'Determine the force of the upper pipe on the right wall.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'invertedTangent', value: (v, r) => v.W1 * Math.tan((r.q * Math.PI) / 180) },
        { name: 'usedCosineOnly', value: (v, r) => v.W1 * Math.cos((r.q * Math.PI) / 180) },
        { name: 'usedBothWeights', value: (v, r) => (v.W1 + v.W2) / Math.tan((r.q * Math.PI) / 180) },
        { name: 'gaveBetween', value: (v, r) => r.N },
        { name: 'usedLowerPipe', value: (v, r) => v.W2 / Math.tan((r.q * Math.PI) / 180) },
        { name: 'halvedIt', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
    {
      ask: 'Determine the force of the lower pipe on the floor.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveOwnWeight', value: (v, r) => v.W2 },
        { name: 'addedForceBetween', value: (v, r) => v.W2 + r.N },
        { name: 'subtractedWall', value: (v, r) => r.R - r.P },
        { name: 'usedSineTwice', value: (v, r) => v.W2 + v.W1 * Math.sin((r.q * Math.PI) / 180) },
        { name: 'addedWall', value: (v, r) => r.R + r.P },
        { name: 'addedLevelPart', value: (v, r) => v.W2 + v.W1 * Math.cos((r.q * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.05 * Math.abs(r.R),
    },
  ],

  solution: (v, r) => [
    `The centers are ${v.d} m apart, and ${v.b} − ${v.d} = ${g(v.b - v.d)} m apart level. The line of centers makes cos θ = ${g(v.b - v.d)}/${v.d} = ${g((v.b - v.d) / v.d)}, θ = ${g(r.q)}°. Upper pipe, upright forces: N sin θ = ${v.W1}, so N = ${say(r.N)} kN.`,
    `Upper pipe, level forces: the wall pushes with N cos θ = ${g(r.N)}(${g((v.b - v.d) / v.d)}) = ${say(r.P)} kN.`,
    `The walls are smooth and push only sideways, so the floor carries both weights: ${v.W1} + ${v.W2} = ${say(r.R)} kN.`,
  ],

  refs: ['Statics: equilibrium of bodies in contact'],

  // Hand-solved: 8/0.8 = 10; 8(0.6/0.8) = 6; 20.
  reference_instance: { vars: { d: 1, b: 1.6, W1: 8, W2: 12 }, answers: ['10.0', '6.00', '20.0'] },

  status: 'verified',
  bank_version: null,
};
