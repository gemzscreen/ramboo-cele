// MSTE-ECON-DEPLETION-001 — quarry: depletion of the second year after a new estimate of the rock.
// Single item. Original scenario and wording (ROADMAP §3).
import { quarryDepletion } from '../../../js/models/quarryDepletion.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-DEPLETION-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.depreciation',
  archetype: 'Quarry: depletion of the second year after a new estimate of the rock',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    C: { min: 20, max: 80, step: 1, unit: 'million pesos' },
    R1: { min: 700, max: 1500, step: 50, unit: 'thousand tonnes' },
    q1: { min: 60, max: 160, step: 5, unit: 'thousand tonnes' },
    R2: { min: 350, max: 1300, step: 50, unit: 'thousand tonnes' },
    q2: { min: 60, max: 200, step: 5, unit: 'thousand tonnes' },
  },
  constraints: [
    { rule: 'the new estimate is lower than expected', test: (v) => v.R2 <= 0.85 * (v.R1 - v.q1) && v.R2 >= 0.4 * (v.R1 - v.q1) },
  ],

  stem: 'A company pays {C} million pesos for the rock in a quarry and expects {R1} thousand tonnes that can be sold. It charges the cost of the rock to the tonnes sold. In the first year it sells {q1} thousand tonnes. At the start of the second year new borings show that only {R2} thousand tonnes are left. In the second year it sells {q2} thousand tonnes.',

  figure: null,
  model: quarryDepletion,
  live: null,

  items: [
    {
      ask: 'Determine the depletion charge of the second year.',
      pick: 'd2', unit: 'million pesos', sig: 3,
      distractors: [
        { name: 'oldRate', value: (v, r) => (v.C * v.q2) / v.R1 },
        { name: 'forgotFirstYear', value: (v, r) => (v.C * v.q2) / v.R2 },
        { name: 'oldRemaining', value: (v, r) => (r.B * v.q2) / (v.R1 - v.q1 + v.q2) },
        { name: 'gaveFirstYear', value: (v, r) => r.d1 },
        { name: 'bothYears', value: (v, r) => r.d1 + r.d2 },
        { name: 'addedSoldTonnes', value: (v, r) => (v.C * v.q2) / (v.R2 + v.q1) },
        { name: 'bookValueLeft', value: (v, r) => r.B - r.d2 },
        { name: 'afterSecondYear', value: (v, r) => (r.B * v.q2) / (v.R2 + v.q2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d2) >= 0.03 * r.d2,
    },
  ],

  solution: (v, r) => [
    `First year: ${v.C}(${v.q1}/${v.R1}) = ${g(r.d1)} million pesos.`,
    `Cost still to be charged: ${v.C} − ${g(r.d1)} = ${g(r.B)} million pesos, now over ${v.R2} thousand tonnes: ${g((1000 * r.B) / v.R2)} pesos for each tonne.`,
    `Second year: ${g(r.B)}(${v.q2}/${v.R2}) = ${say(r.d2)} million pesos.`,
  ],

  refs: ['Engineering economy: depletion by units'],

  // Hand-solved: 45(90/450) = 9.
  reference_instance: { vars: { C: 50, R1: 1000, q1: 100, R2: 450, q2: 90 }, answers: ['9.00'] },

  status: 'verified',
  bank_version: null,
};
