// MSTE-TRANS-SHOCK-001 — end of a queue on a highway: speed at which it moves back.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { shockWave } from '../../../js/models/shockWave.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-SHOCK-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'End of a queue on a highway: speed at which it moves back',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    k1: { min: 12, max: 28, step: 1, unit: 'veh/km' },
    v1: { min: 60, max: 95, step: 5, unit: 'km/h' },
    k2: { min: 70, max: 130, step: 5, unit: 'veh/km' },
    v2: { min: 5, max: 15, step: 1, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the queue grows at 3 to 20 km/h, and one lane can bring the cars', test: (v) => { let r; try { r = shockWave(v); } catch { return false; } return r.back >= 3 && r.back <= 20 && r.q1 <= 2100; } },
  ],

  stem: 'Repairs slow down the traffic on a one-lane section of a highway. Upstream, cars arrive at {v1} km/h with a density of {k1} cars per kilometer. In the queue before the repairs the density is {k2} cars per kilometer and the speed is {v2} km/h.',

  figure: null,
  model: shockWave,
  live: null,

  items: [
    {
      ask: 'How fast does the shock wave at the end of the queue move back along the road?',
      pick: 'back', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'leftOutOutflow', value: (v, r) => r.q1 / (v.k2 - v.k1) },
        { name: 'addedDensities', value: (v, r) => (r.q1 - r.q2) / (v.k2 + v.k1) },
        { name: 'dividedByQueueDensity', value: (v, r) => (r.q1 - r.q2) / v.k2 },
        { name: 'addedFlows', value: (v, r) => (r.q1 + r.q2) / (v.k2 - v.k1) },
        { name: 'gaveSpeedInQueue', value: (v, r) => v.v2 },
        { name: 'tookMeanSpeed', value: (v, r) => (r.q1 + r.q2) / (v.k1 + v.k2) },
        { name: 'usedQueueFlowOnly', value: (v, r) => r.q2 / (v.k2 - v.k1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Flow that arrives: ${v.k1}(${v.v1}) = ${r.q1} cars per hour. Flow in the queue: ${v.k2}(${v.v2}) = ${r.q2} cars per hour.`,
    `The speed of the boundary is the change of flow over the change of density: (${r.q2} − ${r.q1})/(${v.k2} − ${v.k1}) = ${g(r.w).replace('-', '−')} km/h.`,
    `The minus sign means that it moves against the traffic, at ${say(r.back)} km/h. Warning signs must stand far enough back for this.`,
  ],

  refs: ['Transportation engineering: shock waves in traffic streams'],

  // Hand-solved: (1600 − 1000)/(100 − 20) = 7.50.
  reference_instance: { vars: { k1: 20, v1: 80, k2: 100, v2: 10 }, answers: ['7.50'] },

  status: 'verified',
  bank_version: null,
};
