// MSTE-ECON-COATLIFE-001 — two paints for a steel bridge: life at which the dearer one costs the same a year.
// Single item. Original scenario and wording (ROADMAP §3).
import { coatLife } from '../../../js/models/coatLife.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-COATLIFE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Two paints for a steel bridge: life at which the dearer one costs the same a year',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 250, max: 480, step: 10, unit: 'pesos' },
    Q: { min: 400, max: 900, step: 10, unit: 'pesos' },
    n: { min: 4, max: 8, step: 1, unit: 'years' },
    i: { min: 6, max: 12, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the dearer paint can pay', test: (v) => { let r; try { r = coatLife(v); } catch { return false; } return v.Q >= 1.3 * v.P && v.Q <= 2.2 * v.P && r.k <= 0.8; } },
  ],

  stem: 'A steel bridge is painted again and again for as long as it stands. Paint A costs ₱{P} for each square meter, labor included, and lasts {n} years. Paint B costs ₱{Q} for each square meter, labor also included. Money costs {i}% a year.',

  figure: null,
  model: coatLife,
  live: null,

  items: [
    {
      ask: 'How long must paint B last so that its yearly cost is the same as that of paint A?',
      pick: 'N', unit: 'years', sig: 3,
      distractors: [
        { name: 'noInterest', value: (v, r) => (v.n * v.Q) / v.P },
        { name: 'priceGrows', value: (v, r) => v.n + Math.log(v.Q / v.P) / Math.log(1 + v.i / 100) },
        { name: 'interestOnRatio', value: (v, r) => ((v.n * v.Q) / v.P) * (1 + v.i / 100) ** v.n },
        { name: 'extraYearsOnly', value: (v, r) => r.N - v.n },
        { name: 'simpleInterest', value: (v, r) => (v.n * v.Q * (1 + (v.i * v.n) / 100)) / v.P },
        { name: 'sinkingFund', value: (v, r) => Math.log(1 + ((v.Q / v.P) * ((1 + v.i / 100) ** v.n - 1))) / Math.log(1 + v.i / 100) },
        { name: 'sameExtra', value: (v, r) => v.n + (v.Q - v.P) / r.A },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `Yearly cost of A: ${v.P}(${v.i / 100})/[1 − ${g(1 + v.i / 100)}<sup>−${v.n}</sup>] = ₱${g(r.A)} for each square meter.`,
    `B must cost the same: ${v.Q}(${v.i / 100})/[1 − ${g(1 + v.i / 100)}<sup>−N</sup>] = ${g(r.A)}. So ${g(1 + v.i / 100)}<sup>−N</sup> = 1 − ${g(r.k)} = ${g(1 - r.k)}, and N = −ln(${g(1 - r.k)})/ln(${g(1 + v.i / 100)}) = ${say(r.N)} years.`,
    `This is longer than the ratio of the prices suggests, ${g((v.n * v.Q) / v.P)} years, because the money for B is spent earlier. Traffic that must be stopped for each painting would speak for B.`,
  ],

  refs: ['Engineering economy: equivalent uniform annual cost'],

  // Hand-solved: 300 and 480 pesos, 5 years, 8%: 75.1369; 0.511067; 9.2977.
  reference_instance: { vars: { P: 300, Q: 480, n: 5, i: 8 }, answers: ['9.30'] },

  status: 'verified',
  bank_version: null,
};
