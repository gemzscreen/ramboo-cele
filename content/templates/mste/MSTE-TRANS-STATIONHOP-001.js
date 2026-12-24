// MSTE-TRANS-STATIONHOP-001 — city train between two stations: mean speed with speeding up, braking and the stop.
// Single item. Original scenario and wording (ROADMAP §3).
import { stationHop } from '../../../js/models/stationHop.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-STATIONHOP-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'City train between two stations: mean speed with speeding up, braking and the stop',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 0.9, max: 2.5, step: 0.1, unit: 'km' },
    V: { min: 54, max: 90, step: 18, unit: 'km/h' },
    a: { min: 0.8, max: 1.2, step: 0.1, unit: 'm/s²' },
    b: { min: 0.9, max: 1.3, step: 0.1, unit: 'm/s²' },
    w: { min: 20, max: 40, step: 5, unit: 's' },
  },
  constraints: [
  ],

  stem: 'The stations of a city railway are {d} km apart. A train speeds up at {a} m/s² to its top speed of {V} km/h, keeps this speed, and then brakes at {b} m/s² until it stands in the next station. There it waits {w} s before it leaves again.',

  figure: null,
  model: stationHop,
  live: null,

  items: [
    {
      ask: 'What mean speed does the train reach along the line, with the stops?',
      pick: 'Vm', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'noWait', value: (v, r) => (3600 * v.d) / r.run },
        { name: 'waitOnly', value: (v, r) => (3600 * v.d) / ((1000 * v.d) / r.u + v.w) },
        { name: 'fullTimes', value: (v, r) => (3600 * v.d) / (r.T + r.u / (2 * v.a) + r.u / (2 * v.b)) },
        { name: 'brakingLeftOut', value: (v, r) => (3600 * v.d) / (r.T - r.u / (2 * v.b)) },
        { name: 'waitTwice', value: (v, r) => (3600 * v.d) / (r.T + v.w) },
        { name: 'halfTop', value: (v, r) => v.V / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Vm) >= 0.02 * r.Vm,
    },
  ],

  solution: (v, r) => [
    `Top speed: ${v.V}/3.6 = ${g(r.u)} m/s. At top speed all the way, the trip takes ${1000 * v.d}/${g(r.u)} = ${g((1000 * v.d) / r.u)} s.`,
    `While the speed grows evenly from zero, the train covers only half of what it would at top speed. That costs half of the time of this part: ${g(r.u)}/[2(${v.a})] = ${g(r.u / (2 * v.a))} s. Braking costs ${g(r.u)}/[2(${v.b})] = ${g(r.u / (2 * v.b))} s.`,
    `With the stop: ${g((1000 * v.d) / r.u)} + ${g(r.u / (2 * v.a))} + ${g(r.u / (2 * v.b))} + ${v.w} = ${g(r.T)} s. Mean speed: 3600(${v.d})/${g(r.T)} = ${say(r.Vm)} km/h. A higher top speed helps little when the stations are close.`,
  ],

  refs: ['Transportation engineering: rail transit operations'],

  // Hand-solved: 1500/20 + 10 + 10 + 30 = 125 s: 43.2.
  reference_instance: { vars: { d: 1.5, V: 72, a: 1, b: 1, w: 30 }, answers: ['43.2'] },

  status: 'verified',
  bank_version: null,
};
