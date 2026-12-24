// MSTE-SAFE-POOLED-001 — accident rate of two projects put together.
// Single item. Original scenario and wording (ROADMAP §3).
import { pooledRate } from '../../../js/models/pooledRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-POOLED-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.safety-statistics',
  archetype: 'Accident rate of two projects put together',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    f1: { min: 6, max: 15, step: 0.5, unit: '' },
    f2: { min: 1.5, max: 5, step: 0.5, unit: '' },
    H1: { min: 200, max: 500, step: 50, unit: 'thousand hours' },
    H2: { min: 500, max: 2000, step: 100, unit: 'thousand hours' },
  },
  constraints: [
    { rule: 'both have a whole number of injuries', test: (v) => Math.abs((v.f1 * v.H1) / 1000 - Math.round((v.f1 * v.H1) / 1000)) < 1e-6 && Math.abs((v.f2 * v.H2) / 1000 - Math.round((v.f2 * v.H2) / 1000)) < 1e-6 },
  ],

  stem: 'A contractor has two projects. On the first the frequency rate is {f1} disabling injuries per million hours of work, on {H1} thousand hours. On the second it is {f2}, on {H2} thousand hours.',

  figure: null,
  model: pooledRate,
  live: null,

  items: [
    {
      ask: 'What is the frequency rate of the contractor for both projects together?',
      pick: 'F', unit: 'per million hours', sig: 3,
      distractors: [
        { name: 'plainMean', value: (v, r) => (v.f1 + v.f2) / 2 },
        { name: 'added', value: (v, r) => v.f1 + v.f2 },
        { name: 'swappedHours', value: (v, r) => (v.f1 * v.H2 + v.f2 * v.H1) / (v.H1 + v.H2) },
        { name: 'injuriesOnly', value: (v, r) => r.n1 + r.n2 },
        { name: 'meanOfHours', value: (v, r) => (2000 * (r.n1 + r.n2)) / (v.H1 + v.H2) },
        { name: 'largerProject', value: (v, r) => v.f2 },
        { name: 'rootMean', value: (v, r) => Math.sqrt(v.f1 * v.f2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `Injuries: ${v.f1}(${v.H1}/1000) = ${g(r.n1)} and ${v.f2}(${v.H2}/1000) = ${g(r.n2)}.`,
    `Together: ${g(r.n1 + r.n2)} injuries on ${v.H1 + v.H2} thousand hours. Rate: ${g(r.n1 + r.n2)}(1 000 000)/${(v.H1 + v.H2) * 1000} = ${say(r.F)}. The larger project counts more, so the plain mean of the two rates is wrong.`,
  ],

  refs: ['Safety statistics: frequency rate of disabling injuries'],

  // Hand-solved: 6 injuries on 1 million hours.
  reference_instance: { vars: { f1: 10, f2: 5, H1: 200, H2: 800 }, answers: ['6.00'] },

  status: 'verified',
  bank_version: null,
};
