// MSTE-SAFE-ACCIDENTCOST-001 — hidden cost of an accident: work needed to earn it back.
// Single item. Original scenario and wording (ROADMAP §3).
import { accidentCost } from '../../../js/models/accidentCost.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-ACCIDENTCOST-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Hidden cost of an accident: work needed to earn it back',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 100, max: 600, step: 20, unit: 'thousand pesos' },
    k: { min: 2.5, max: 5, step: 0.5, unit: '' },
    q: { min: 50, max: 90, step: 10, unit: '%' },
    m: { min: 4, max: 10, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A worker is hurt in a fall from a scaffold. The hospital and the compensation cost ₱{D} thousand, and insurance pays {q}% of this. The contractor’s records show that lost time, repairs, training of a new worker and paperwork cost another ₱{k} for each peso of hospital and compensation cost. Insurance pays nothing of that. The contractor’s profit is {m}% of the price of its contracts.',

  figure: null,
  model: accidentCost,
  live: null,

  items: [
    {
      ask: 'What amount of contract work earns just enough profit to pay what the accident costs the contractor?',
      pick: 'W', unit: 'thousand pesos', sig: 3,
      distractors: [
        { name: 'hiddenOnly', value: (v, r) => (100 * v.k * v.D) / v.m },
        { name: 'noInsurance', value: (v, r) => (100 * (1 + v.k) * v.D) / v.m },
        { name: 'insuranceOnAll', value: (v, r) => (100 * (1 + v.k) * v.D * (1 - v.q / 100)) / v.m },
        { name: 'directOnly', value: (v, r) => (100 * v.D) / v.m },
        { name: 'profitOnCost', value: (v, r) => (100 * r.L) / v.m + r.L },
        { name: 'insurancePart', value: (v, r) => (100 * (v.k * v.D + (v.q * v.D) / 100)) / v.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `The contractor pays ${g(100 - v.q)}% of the direct cost, ${g(v.D * (1 - v.q / 100))} thousand pesos, and the whole hidden cost, ${v.k}(${v.D}) = ${g(v.k * v.D)} thousand pesos. Together ${g(r.L)} thousand pesos.`,
    `Only ${v.m}% of the price is profit, so the work needed is ${g(r.L)}/${v.m / 100} = ${say(r.W)} thousand pesos. The hidden cost is much larger than the bill that people see. That is why the cost of accidents is often drawn as an iceberg.`,
  ],

  refs: ['Construction safety: direct and indirect cost of accidents'],

  // Hand-solved: 240 thousand, 4, 80%, 6%: 48 + 960 = 1008; 16 800.
  reference_instance: { vars: { D: 240, k: 4, q: 80, m: 6 }, answers: ['16800'] },

  status: 'verified',
  bank_version: null,
};
