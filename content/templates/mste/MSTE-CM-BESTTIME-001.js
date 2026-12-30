// MSTE-CM-BESTTIME-001 — direct cost that grows and site cost that falls with a shorter job: best length.
// Single item. Original scenario and wording (ROADMAP §3).
import { bestTime } from '../../../js/models/bestTime.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-BESTTIME-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Direct cost that grows and site cost that falls with a shorter job: best length',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    T: { min: 90, max: 240, step: 5, unit: 'days' },
    k: { min: 0.8, max: 3, step: 0.1, unit: 'thousand pesos' },
    c: { min: 40, max: 130, step: 5, unit: 'thousand pesos' },
  },
  constraints: [
    { rule: 'a clear but possible saving of time', test: (v) => { let r; try { r = bestTime(v); } catch { return false; } return r.x >= 0.1 * v.T && r.x <= 0.24 * v.T; } },
  ],

  stem: 'A warehouse is usually built in {T} days. The contractor finds that a job shorter by x days costs {k}x² thousand pesos more in labor and equipment. Each day of the job costs {c} thousand pesos for the site office, guards and rented equipment, whatever is built that day.',

  figure: null,
  model: bestTime,
  live: null,

  items: [
    {
      ask: 'What length of the job gives the least total cost?',
      pick: 'B', unit: 'days', sig: 3,
      distractors: [
        { name: 'costsEqual', value: (v, r) => v.T - 2 * r.x },
        { name: 'halfSaved', value: (v, r) => v.T - r.x / 2 },
        { name: 'rootOfRatio', value: (v, r) => v.T - Math.sqrt(v.c / v.k) },
        { name: 'addedDays', value: (v, r) => v.T + r.x },
        { name: 'usualLength', value: (v, r) => v.T },
        { name: 'halfAgain', value: (v, r) => v.T - 1.5 * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.02 * r.B,
    },
  ],

  solution: (v, r) => [
    `Change of the total cost for x days less: C = ${v.k}x² − ${v.c}x, in thousand pesos. dC/dx = 2(${v.k})x − ${v.c} = 0 gives x = ${g(r.x)} days.`,
    `The best length is ${v.T} − ${g(r.x)} = ${say(r.B)} days. It saves ${v.c}(${g(r.x)}) − ${v.k}(${g(r.x)})² = ${g(r.S)} thousand pesos. If the job is made ${g(2 * r.x)} days shorter, the extra cost eats the whole saving.`,
  ],

  refs: ['Construction management: time-cost trade-off'],

  // Hand-solved: 160 days, 1.3 and 65: 25 days: 135.
  reference_instance: { vars: { T: 160, k: 1.3, c: 65 }, answers: ['135'] },

  status: 'verified',
  bank_version: null,
};
