// MSTE-HWY-OVERTAKE-001 — passing a slow truck on a two-lane road: sight distance needed.
// Single item. Original scenario and wording (ROADMAP §3).
import { overtakeSight } from '../../../js/models/overtakeSight.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-OVERTAKE-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Passing a slow truck on a two-lane road: sight distance needed',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    V: { min: 60, max: 100, step: 5, unit: 'km/h' },
    m: { min: 12, max: 18, step: 1, unit: 'km/h' },
    t: { min: 3.5, max: 4.5, step: 0.1, unit: 's' },
    a: { min: 2.2, max: 2.5, step: 0.05, unit: 'km/h per s' },
    T: { min: 9, max: 11, step: 0.1, unit: 's' },
    C: { min: 30, max: 90, step: 5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A car follows a truck on a two-lane road and wants to pass it. For {t} s the driver decides and speeds up in the right lane. This starts at the speed of the truck, which is {m} km/h below the passing speed of {V} km/h, and the speed grows by {a} km/h each second. Then the car drives in the left lane for {T} s at the passing speed on average. When it is back in the right lane, an oncoming car is still {C} m away. The oncoming car also drives at {V} km/h. Count its travel for only two-thirds of these {T} s.',

  figure: null,
  model: overtakeSight,
  live: null,

  items: [
    {
      ask: 'What sight distance does this passing need?',
      pick: 'S', unit: 'm', sig: 3,
      distractors: [
        { name: 'noOncomingCar', value: (v, r) => r.d1 + r.d2 + v.C },
        { name: 'oncomingWholeTime', value: (v, r) => r.d1 + 2 * r.d2 + v.C },
        { name: 'noFirstPart', value: (v, r) => r.S - r.d1 },
        { name: 'noClearance', value: (v, r) => r.S - v.C },
        { name: 'oncomingAllAlong', value: (v, r) => r.d1 + r.d2 + v.C + (v.V * (v.t + v.T)) / 3.6 },
        { name: 'oneThird', value: (v, r) => r.d1 + (4 * r.d2) / 3 + v.C },
        { name: 'clearanceTwice', value: (v, r) => r.S + v.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
  ],

  solution: (v, r) => [
    `First part: the mean speed is ${v.V} − ${v.m} + ${v.a}(${v.t})/2 = ${g(r.u)} km/h, so d<sub>1</sub> = ${g(r.u)}(${v.t})/3.6 = ${g(r.d1)} m.`,
    `In the left lane: d<sub>2</sub> = ${v.V}(${v.T})/3.6 = ${g(r.d2)} m. The oncoming car moves two-thirds of this, d<sub>4</sub> = ${g(r.d4)} m.`,
    `Sight distance: ${g(r.d1)} + ${g(r.d2)} + ${v.C} + ${g(r.d4)} = ${say(r.S)} m. Few roads give this on every curve. Solid lines forbid passing where the view is too short.`,
  ],

  refs: ['Highway design: passing sight distance, four-part model'],

  // Hand-solved: 69.6(4)/3.6 = 77.333; 222.222; 60; 148.148; sum 507.70.
  reference_instance: { vars: { V: 80, m: 15, t: 4, a: 2.3, T: 10, C: 60 }, answers: ['508'] },

  status: 'verified',
  bank_version: null,
};
