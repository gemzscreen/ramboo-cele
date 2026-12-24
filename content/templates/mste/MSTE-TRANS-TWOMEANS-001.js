// MSTE-TRANS-TWOMEANS-001 — speeds on a road section: mean speed seen by a roadside observer.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoMeans } from '../../../js/models/twoMeans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-TWOMEANS-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Speeds on a road section: mean speed seen by a roadside observer',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    vs: { min: 40, max: 90, step: 1, unit: 'km/h' },
    s: { min: 10, max: 24, step: 1, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the spread is 18 to 35% of the mean', test: (v) => v.s >= 0.18 * v.vs && v.s <= 0.35 * v.vs },
  ],

  stem: 'A photo from the air catches all vehicles on a long road section at one moment. Their mean speed, the space mean speed, is {vs} km/h, and the standard deviation of these speeds is {s} km/h. An observer at the roadside records the speed of every vehicle that passes.',

  figure: null,
  model: twoMeans,
  live: null,

  items: [
    {
      ask: 'What mean speed does the observer find, if the traffic is steady?',
      pick: 'vt', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'sameMean', value: (v, r) => v.vs },
        { name: 'subtracted', value: (v, r) => v.vs - (v.s * v.s) / v.vs },
        { name: 'addedDeviation', value: (v, r) => v.vs + v.s },
        { name: 'subtractedDeviation', value: (v, r) => v.vs - v.s },
        { name: 'rootOfSquares', value: (v, r) => Math.hypot(v.vs, v.s) },
        { name: 'halfDeviation', value: (v, r) => v.vs + v.s / 2 },
        { name: 'doubledTerm', value: (v, r) => v.vs + (2 * v.s * v.s) / v.vs },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.vt) >= 0.5,
    },
  ],

  solution: (v, r) => [
    `In any hour more of the fast vehicles pass the observer than of the slow ones, so the time mean speed is the larger one.`,
    `Time mean speed = space mean speed + variance/space mean speed = ${v.vs} + ${v.s}²/${v.vs} = ${say(r.vt)} km/h.`,
  ],

  refs: ['Transportation: time mean and space mean speed (Wardrop)'],

  // Hand-solved: 60 + 144/60.
  reference_instance: { vars: { vs: 60, s: 12 }, answers: ['62.4'] },

  status: 'verified',
  bank_version: null,
};
