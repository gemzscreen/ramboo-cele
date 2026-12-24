// MSTE-CM-HOUSECREWS-001 — rows of equal houses: number of crews that keeps a steady rate.
// Single item. Original scenario and wording (ROADMAP §3).
import { houseCrews } from '../../../js/models/houseCrews.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-HOUSECREWS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Rows of equal houses: number of crews that keeps a steady rate',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    r: { min: 3, max: 8, step: 1, unit: 'houses' },
    D: { min: 20, max: 60, step: 2, unit: 'worker-days' },
    c: { min: 4, max: 7, step: 1, unit: 'workers' },
    w: { min: 5, max: 6, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'three to twelve crews', test: (v) => { let r; try { r = houseCrews(v); } catch { return false; } return r.N >= 3 && r.N <= 12; } },
  ],

  stem: 'A builder must finish {r} equal houses every week. The block walls of one house take {D} worker-days. Each crew has {c} masons, works {w} days a week, and stays on one house until its walls are done.',

  figure: null,
  model: houseCrews,
  live: null,

  items: [
    {
      ask: 'What is the least number of crews of masons needed?',
      pick: 'N', unit: 'crews', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => Math.floor(r.need) },
        { name: 'usedSevenDays', value: (v, r) => Math.ceil((v.r * r.t) / 7 - 1e-9) },
        { name: 'usedEightDays', value: (v, r) => Math.ceil((v.r * r.t) / 8 - 1e-9) },
        { name: 'oneMoreCrew', value: (v, r) => r.N + 1 },
        { name: 'gaveHouses', value: (v, r) => v.r },
        { name: 'twoMoreCrews', value: (v, r) => r.N + 2 },
        { name: 'gaveDaysOfAHouse', value: (v, r) => Math.ceil(r.t) },
        { name: 'oneCrewLess', value: (v, r) => r.N - 1 },
      ],
      valid: (x, v, r) => Number.isInteger(x) && x > 0 && x !== r.N,
    },
  ],

  solution: (v, r) => [
    `A crew needs ${v.D}/${v.c} = ${g(r.t)} days for the walls of one house.`,
    `In a week of ${v.w} days one crew finishes ${v.w}/${g(r.t)} = ${g(v.w / r.t)} houses.`,
    `Crews: ${v.r}/${g(v.w / r.t)} = ${g(r.need)}, so ${r.N} crews are needed.`,
  ],

  refs: ['Construction management: line of balance for repeated work'],

  // Hand-solved: 4(7.2)/6 = 4.8, so 5.
  reference_instance: { vars: { r: 4, D: 36, c: 5, w: 6 }, answers: ['5'] },

  status: 'verified',
  bank_version: null,
};
