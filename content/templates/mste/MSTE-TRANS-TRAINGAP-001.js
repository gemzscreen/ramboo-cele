// MSTE-TRANS-TRAINGAP-001 — trains per hour through one station platform.
// Single item. Original scenario and wording (ROADMAP §3).
import { trainGap } from '../../../js/models/trainGap.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-TRAINGAP-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Trains per hour through one station platform',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 90, max: 220, step: 10, unit: 'm' },
    a: { min: 0.7, max: 1.2, step: 0.1, unit: 'm/s²' },
    d: { min: 0.7, max: 1.2, step: 0.1, unit: 'm/s²' },
    V: { min: 40, max: 80, step: 5, unit: 'km/h' },
    w: { min: 25, max: 50, step: 5, unit: 's' },
    m: { min: 10, max: 25, step: 1, unit: 's' },
  },
  constraints: [
    { rule: 'two different rates', test: (v) => v.a !== v.d },
    { rule: 'no train leaves faster than its top speed', test: (v) => 3.6 * Math.sqrt(2 * v.a * v.L) <= v.V },
  ],

  stem: 'All trains of a city railway stop at the same platform, which is as long as a train, {L} m. A train stands there for {w} s. Then it speeds up from rest at {a} m/s² until its last car has left the platform. After a safety margin of {m} s, the next train, coming at {V} km/h, starts to brake at {d} m/s². It stops exactly at the platform, and the cycle starts again.',

  figure: null,
  model: trainGap,
  live: null,

  items: [
    {
      ask: 'How many trains per hour can use the platform at most?',
      pick: 'N', unit: 'trains/h', sig: 3,
      distractors: [
        { name: 'noBraking', value: (v, r) => 3600 / (r.h - r.tb) },
        { name: 'noClearing', value: (v, r) => 3600 / (r.h - r.tl) },
        { name: 'noStop', value: (v, r) => 3600 / (r.h - v.w) },
        { name: 'speedNotConverted', value: (v, r) => 3600 / (r.h - r.tb + v.V / v.d) },
        { name: 'fullSpeedClearing', value: (v, r) => 3600 / (r.h - r.tl + (3.6 * v.L) / v.V) },
        { name: 'noTwo', value: (v, r) => 3600 / (r.h - r.tl + Math.sqrt(v.L / v.a)) },
        { name: 'noMargin', value: (v, r) => 3600 / (r.h - v.m) },
        { name: 'brakingTwice', value: (v, r) => 3600 / (r.h + r.tb) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `Clearing the platform: ${v.L} = ½(${v.a})t², so t = ${g(r.tl)} s. Braking from ${v.V} km/h = ${g(v.V / 3.6)} m/s takes ${g(v.V / 3.6)}/${v.d} = ${g(r.tb)} s. One cycle is ${v.w} + ${g(r.tl)} + ${v.m} + ${g(r.tb)} = ${g(r.h)} s. In one hour there are 3600/${g(r.h)} = ${say(r.N)} trains, as an average. The stop is a large part of the cycle, so wide doors and orderly boarding help more than faster trains.`,
  ],

  refs: ['Transportation engineering: rail transit capacity'],

  // Hand-solved: 150 m, 1.2 and 0.8, 70 km/h, 30 s, 12 s: 15.8114 + 24.3056 + 42 = 82.1170: 43.840.
  reference_instance: { vars: { L: 150, a: 1.2, d: 0.8, V: 70, w: 30, m: 12 }, answers: ['43.8'] },

  status: 'verified',
  bank_version: null,
};
