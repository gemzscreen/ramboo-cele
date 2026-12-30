// MSTE-CM-ADDEDWORKERS-001 — job behind schedule: workers to add when new workers are slower.
// Single item. Original scenario and wording (ROADMAP §3).
import { addedWorkers } from '../../../js/models/addedWorkers.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-ADDEDWORKERS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Job behind schedule: workers to add when new workers are slower',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 16, max: 48, step: 2, unit: 'workers' },
    T: { min: 40, max: 90, step: 5, unit: 'days' },
    t: { min: 15, max: 45, step: 5, unit: 'days' },
    p: { min: 15, max: 55, step: 5, unit: '%' },
    e: { min: 60, max: 85, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the job is behind, but it can be saved', test: (v) => { let r; try { r = addedWorkers(v); } catch { return false; } return r.x >= 6 && r.x <= 1.2 * v.N && v.t >= 0.3 * v.T && v.t <= 0.7 * v.T; } },
    { rule: 'the last worker is clearly needed', test: (v) => { let r; try { r = addedWorkers(v); } catch { return false; } return r.n - r.x >= 0.05 && r.n - r.x <= 0.95; } },
  ],

  stem: 'A tiling job was planned for {T} working days. After {t} days, {N} workers have done only {p}% of it. All of them stay. New workers who do not know the job yet will do {e}% of what one of the first workers does in a day.',

  figure: null,
  model: addedWorkers,
  live: null,

  items: [
    {
      ask: 'What is the least number of new workers that still gets the job done on time, if they start now?',
      pick: 'n', unit: 'workers', sig: 3, decimals: 0,
      distractors: [
        { name: 'sameOutput', value: (v, r) => Math.ceil(r.need - v.N - 1e-9) },
        { name: 'totalNeeded', value: (v, r) => Math.ceil(r.need - 1e-9) },
        { name: 'timesOutput', value: (v, r) => Math.ceil(((r.need - v.N) * v.e) / 100 - 1e-9) },
        { name: 'allSlower', value: (v, r) => Math.ceil((100 * r.need) / v.e - v.N - 1e-9) },
        { name: 'shareOfPlan', value: (v, r) => Math.ceil((v.N * ((100 * v.t) / v.T - v.p)) / v.p - 1e-9) },
        { name: 'wholeJobAgain', value: (v, r) => Math.ceil(((100 * v.N * v.t) / (v.p * (v.T - v.t)) - v.N) / (v.e / 100) - 1e-9) },
        { name: 'oneMore', value: (v, r) => r.n + 2 },
        { name: 'oneLess', value: (v, r) => r.n - 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 1,
    },
  ],

  solution: (v, r) => [
    `So far the job took ${v.N}(${v.t}) = ${v.N * v.t} worker-days for ${v.p}%. The other ${100 - v.p}% needs ${v.N * v.t}(${100 - v.p}/${v.p}) = ${g((v.N * v.t * (100 - v.p)) / v.p)} worker-days of the first kind. There are ${v.T - v.t} days left, so the job needs the output of ${g(r.need)} first workers.`,
    `${v.N} are there. The missing ${g(r.need - v.N)} are replaced by ${g(r.need - v.N)}/${v.e / 100} = ${g(r.x)} new workers, so at least ${r.n}. More people also need room, tools and somebody to teach them, so a real plan adds some more.`,
  ],

  refs: ['Construction management: productivity and manpower'],

  // Hand-solved: 24 workers, 60 days, 30 gone, 40%, 80%: 24(1.5) = 36; 12/0.85 = 14.12, so 15.
  reference_instance: { vars: { N: 24, T: 60, t: 30, p: 40, e: 85 }, answers: ['15'] },

  status: 'verified',
  bank_version: null,
};
