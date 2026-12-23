// MSTE-TRANS-HOUSE-001 — trips of a zone from households grouped by car ownership.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { householdTrips } from '../../../js/models/householdTrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-HOUSE-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Trips of a zone from households grouped by car ownership',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    H: { min: 400, max: 3000, step: 50, unit: '' },
    p0: { min: 20, max: 55, step: 5, unit: '%' },
    p1: { min: 20, max: 45, step: 5, unit: '%' },
    t0: { min: 2, max: 4, step: 0.5, unit: '' },
    t1: { min: 4.5, max: 6, step: 0.5, unit: '' },
    t2: { min: 6.5, max: 10, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: '10% or more own two cars', test: (v) => v.p0 + v.p1 <= 90 },
  ],

  stem: 'A new housing zone will have {H:comma} households. Of these, {p0}% will have no car, {p1}% will have one car and the rest two or more. Surveys give {t0}, {t1} and {t2} trips a day for a household of each group, in that order.',

  figure: null,
  model: householdTrips,
  live: null,

  items: [
    {
      ask: 'How many trips a day will the zone make?',
      pick: 'T', unit: 'trips', sig: 3,
      distractors: [
        { name: 'tookPlainMean', value: (v, r) => (v.H * (v.t0 + v.t1 + v.t2)) / 3 },
        { name: 'leftOutLastGroup', value: (v, r) => (v.H * (v.p0 * v.t0 + v.p1 * v.t1)) / 100 },
        { name: 'usedOneCarForAll', value: (v, r) => v.H * v.t1 },
        { name: 'swappedEndGroups', value: (v, r) => (v.H * (r.p2 * v.t0 + v.p1 * v.t1 + v.p0 * v.t2)) / 100 },
        { name: 'leftOutFirstGroup', value: (v, r) => (v.H * (v.p1 * v.t1 + r.p2 * v.t2)) / 100 },
        { name: 'swappedFirstGroups', value: (v, r) => (v.H * (v.p1 * v.t0 + v.p0 * v.t1 + r.p2 * v.t2)) / 100 },
        { name: 'usedLastRateForAll', value: (v, r) => v.H * v.t2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Two cars or more: 100 − ${v.p0} − ${v.p1} = ${r.p2}% of the households.`,
    `Mean trips of a household: ${v.p0 / 100}(${v.t0}) + ${v.p1 / 100}(${v.t1}) + ${r.p2 / 100}(${v.t2}) = ${g(r.mean)} a day.`,
    `Zone: ${v.H}(${g(r.mean)}) = ${say(r.T)} trips a day.`,
  ],

  refs: ['Transportation planning: trip generation by household groups'],

  // Hand-solved: 0.4(3) + 0.45(5) + 0.15(8) = 4.65; 800(4.65) = 3720.
  reference_instance: { vars: { H: 800, p0: 40, p1: 45, t0: 3, t1: 5, t2: 8 }, answers: ['3720'] },

  status: 'verified',
  bank_version: null,
};
