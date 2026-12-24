// MSTE-SAFE-VAPORS-001 — two solvent vapors at a paint job: how much of the second is allowed.
// Single item. Original scenario and wording (ROADMAP §3).
import { mixedVapors } from '../../../js/models/mixedVapors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-VAPORS-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Two solvent vapors at a paint job: how much of the second is allowed',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    c1: { min: 10, max: 80, step: 5, unit: 'ppm' },
    L1: { min: 20, max: 100, step: 10, unit: 'ppm' },
    L2: { min: 50, max: 200, step: 10, unit: 'ppm' },
  },
  constraints: [
    { rule: 'the first uses 25 to 80% of its limit', test: (v) => v.c1 >= 0.25 * v.L1 && v.c1 <= 0.8 * v.L1 },
    { rule: 'the limits differ', test: (v) => Math.abs(v.L1 - v.L2) >= 20 },
    { rule: 'not one half', test: (v) => v.c1 !== v.L1 / 2 },
  ],

  stem: 'In a room where steel is painted, the air holds {c1} ppm of a first solvent vapor. The limit for this vapor alone is {L1} ppm for a working day of 8 hours. A second vapor harms the body in the same way, and its own limit is {L2} ppm. For such vapors the parts of the limits that they use must be added up, and the sum must not be more than 1.',

  figure: null,
  model: mixedVapors,
  live: null,

  items: [
    {
      ask: 'How much of the second vapor may the air hold at the same time?',
      pick: 'c2', unit: 'ppm', sig: 3,
      distractors: [
        { name: 'limitAlone', value: (v, r) => v.L2 },
        { name: 'subtractedPpm', value: (v, r) => Math.abs(v.L2 - v.c1) },
        { name: 'restOfFirst', value: (v, r) => v.L1 - v.c1 },
        { name: 'usedShare', value: (v, r) => v.L2 * r.s },
        { name: 'meanLimit', value: (v, r) => Math.abs((v.L1 + v.L2) / 2 - v.c1) },
        { name: 'sumOfLimits', value: (v, r) => v.L1 + v.L2 - v.c1 },
        { name: 'halfLimit', value: (v, r) => v.L2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c2) >= 0.03 * r.c2,
    },
  ],

  solution: (v, r) => [
    `The first vapor uses ${v.c1}/${v.L1} = ${g(r.s)} of its limit.`,
    `That leaves 1 − ${g(r.s)} = ${g(1 - r.s)} for the second one.`,
    `${g(1 - r.s)}(${v.L2}) = ${say(r.c2)} ppm. Each vapor would pass a test on its own, yet together they can be too much. Fresh air lowers both at the same time.`,
  ],

  refs: ['Occupational safety and health: exposure limits of mixtures'],

  // Hand-solved: 0.4(150) = 60.
  reference_instance: { vars: { c1: 30, L1: 50, L2: 150 }, answers: ['60.0'] },

  status: 'verified',
  bank_version: null,
};
