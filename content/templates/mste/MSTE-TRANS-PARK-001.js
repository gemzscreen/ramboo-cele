// MSTE-TRANS-PARK-001 — parking study: mean occupancy of a lot.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { parkingUse } from '../../../js/models/parkingUse.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-PARK-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Parking study: mean occupancy of a lot',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N: { min: 60, max: 240, step: 10, unit: 'spaces' },
    n: { min: 150, max: 900, step: 10, unit: 'vehicles' },
    t: { min: 0.8, max: 3, step: 0.1, unit: 'h' },
    T: { min: 8, max: 12, step: 1, unit: 'h' },
  },
  constraints: [
    { rule: 'the lot is 45 to 92% full', test: (v) => { let r; try { r = parkingUse(v); } catch { return false; } return r.occ >= 45 && r.occ <= 92; } },
    { rule: 'more vehicles come than there are spaces', test: (v) => v.n >= 1.3 * v.N },
  ],

  stem: 'A parking lot in a market has {N} spaces. In a study that lasts {T} hours, {n} vehicles use the lot. They stay {t} hours on average, counting only the time inside the study.',

  figure: null,
  model: parkingUse,
  live: null,

  items: [
    {
      ask: 'What share of the spaces is taken, on average over the study?',
      pick: 'occ', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveEmptyShare', value: (v, r) => 100 - r.occ },
        { name: 'leftOutTimeParked', value: (v, r) => (100 * v.n) / (v.N * v.T) },
        { name: 'addedStayToStudy', value: (v, r) => (100 * v.n * v.t) / (v.N * (v.T + v.t)) },
        { name: 'usedOtherShare', value: (v, r) => (100 * v.N) / v.n },
        { name: 'usedShorterStudy', value: (v, r) => (100 * v.n * v.t) / (v.N * (v.T - v.t)) },
      ],
      valid: (x) => x < 100,
    },
  ],

  solution: (v, r) => [
    `Space-hours used: ${v.n}(${v.t}) = ${g(v.n * v.t)}.`,
    `Space-hours on offer: ${v.N}(${v.T}) = ${v.N * v.T}.`,
    `Mean occupancy: ${g(v.n * v.t)}/${v.N * v.T} = ${say(r.occ)}%, or ${g(r.cars)} vehicles parked on average.`,
    `The turnover is another measure: ${v.n}/${v.N} = ${g(r.turn)} vehicles for each space.`,
  ],

  refs: ['Traffic engineering: parking studies, occupancy and turnover'],

  // Hand-solved: 900/1200 = 75%.
  reference_instance: { vars: { N: 120, n: 450, t: 2, T: 10 }, answers: ['75.0'] },

  status: 'verified',
  bank_version: null,
};
