// MSTE-TRANS-DENSITY-001 — traffic density from headway and speed.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { headwayDensity } from '../../../js/models/headwayDensity.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-TRANS-DENSITY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-flow',
  archetype: 'Traffic stream: density from average headway and space mean speed',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    h: { min: 1.8, max: 5, step: 0.1, unit: 's' },
    u: { min: 40, max: 100, step: 2, unit: 'km/h' },
  },
  constraints: [],

  stem: 'On one lane of an expressway the average time headway between vehicles is {h} s, measured from front bumper to front bumper, and the space mean speed is {u} km/h.',

  figure: null,
  model: headwayDensity,
  live: null,

  items: [
    {
      ask: 'Determine the density of traffic in the lane.',
      pick: 'k', unit: 'veh/km', sig: 3,
      distractors: [
        { name: 'gaveSpacing', value: (v, r) => r.spacing },
        { name: 'gaveFlowPerMinute', value: (v, r) => 60 / v.h },
        { name: 'forgotToConvertSpeed', value: (v, r) => 1000 / (v.h * v.u) },
        { name: 'usedSpeedInMetresPerSecond', value: (v, r) => r.q / (v.u / 3.6) },
      ],
    },
  ],

  solution: (v, r) => [
    `Flow: one vehicle passes every ${v.h} s, so q = 3600/${v.h} = ${g(r.q)} vehicles per hour.`,
    `Density: k = q/u = ${g(r.q)}/${v.u} = ${f(r.k)} vehicles per kilometre.`,
    `That is one vehicle every ${f(r.spacing)} m.`,
  ],

  refs: ['Traffic flow: q = 3600/h and q = uk'],

  // Hand-solved: 3600/2.4 = 1500 veh/h; 1500/60 = 25.0.
  reference_instance: { vars: { h: 2.4, u: 60 }, answers: ['25.0'] },

  status: 'verified',
  bank_version: null,
};
