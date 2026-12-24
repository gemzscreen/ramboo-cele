// MSTE-TRANS-CRITRATE-001 — critical crash rate that marks a dangerous road section.
// Single item. Original scenario and wording (ROADMAP §3).
import { criticalRate } from '../../../js/models/criticalRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-CRITRATE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Critical crash rate that marks a dangerous road section',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 80, max: 240, step: 10, unit: '' },
    Q: { min: 4000, max: 24000, step: 500, unit: 'vehicles/day' },
    L: { min: 2, max: 8, step: 0.5, unit: 'km' },
    y: { min: 2, max: 5, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'a section of common size', test: (v) => { let r; try { r = criticalRate(v); } catch { return false; } return r.M >= 0.15 && r.M <= 1.2; } },
  ],

  stem: 'On similar highways the average crash rate is {A} crashes per 100 million vehicle-kilometers. A section of {L} km carried {Q} vehicles a day for {y} years of 365 days. A section is studied as a dangerous one when its own rate is higher than the critical rate R<sub>c</sub> = R<sub>a</sub> + K√(R<sub>a</sub>/M) + 1/(2M). R<sub>a</sub> is the average rate, M is the travel on the section in 100 million vehicle-kilometers, and K = 1.645.',

  figure: null,
  model: criticalRate,
  live: null,

  items: [
    {
      ask: 'Determine the critical rate, in crashes per 100 million vehicle-kilometers.',
      pick: 'R', unit: '', sig: 3,
      distractors: [
        { name: 'average', value: (v, r) => v.A },
        { name: 'kLeftOut', value: (v, r) => v.A + Math.sqrt(v.A / r.M) + 1 / (2 * r.M) },
        { name: 'oneYear', value: (v, r) => v.A + 1.645 * Math.sqrt((v.A * v.y) / r.M) + v.y / (2 * r.M) },
        { name: 'productUnderRoot', value: (v, r) => v.A + 1.645 * Math.sqrt(v.A * r.M) + 1 / (2 * r.M) },
        { name: 'subtracted', value: (v, r) => v.A - 1.645 * Math.sqrt(v.A / r.M) + 1 / (2 * r.M) },
        { name: 'noRoot', value: (v, r) => v.A + (1.645 * v.A) / r.M + 1 / (2 * r.M) },
        { name: 'travelLeftOut', value: (v, r) => v.A + 1.645 * Math.sqrt(v.A) },
        { name: 'oneKilometer', value: (v, r) => v.A + 1.645 * Math.sqrt((v.A * v.L) / r.M) + v.L / (2 * r.M) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.012 * r.R,
    },
  ],

  solution: (v, r) => [
    `M = ${v.Q}(${v.L})(365)(${v.y})/10<sup>8</sup> = ${g(r.M)}. R<sub>c</sub> = ${v.A} + 1.645√(${v.A}/${g(r.M)}) + 1/[2(${g(r.M)})] = ${v.A} + ${g(1.645 * Math.sqrt(v.A / r.M))} + ${g(1 / (2 * r.M))} = ${say(r.R)}. A short section with little traffic gets a high rate by chance after only a few crashes. The extra terms make sure that such a section is not blamed too early.`,
  ],

  refs: ['Traffic safety: rate quality control method'],

  // Hand-solved: 140; 12 000 x 4 km x 1095 = 0.5256; 1.645 sqrt(266.3623) = 26.8476; 0.951294: 167.80.
  reference_instance: { vars: { A: 140, Q: 12000, L: 4, y: 3 }, answers: ['168'] },

  status: 'verified',
  bank_version: null,
};
