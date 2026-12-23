// MSTE-HWY-WIDEN-001 — extra width of a road on a sharp curve.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { curveWidening } from '../../../js/models/curveWidening.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-WIDEN-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Extra width of a road on a sharp curve',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    n: { min: 2, max: 2, step: 1, unit: 'lanes' },
    R: { min: 50, max: 250, step: 10, unit: 'm' },
    L: { min: 6, max: 9, step: 0.1, unit: 'm' },
    V: { min: 30, max: 70, step: 5, unit: 'km/h' },
  },
  constraints: [
    { rule: 'the speed fits the curve', test: (v) => v.V * v.V <= 127 * v.R * 0.25 },
    { rule: 'both parts count', test: (v) => { let r; try { r = curveWidening(v); } catch { return false; } return r.track >= 0.3 * r.care && r.care >= 0.3 * r.track; } },
  ],

  stem: 'A mountain road with {n} lanes has a curve with a radius of {R} m at its center line. The rear wheels of a long truck do not follow its front wheels, so each lane needs an extra width (mechanical widening) of R − √(R² − L²), where L is the wheelbase of {L} m. For the difficulty of driving in a curve (psychological widening), 0.1V/√R is added once for the whole road, in meters, with V in km/h and R in meters. The design speed is {V} km/h.',

  figure: null,
  model: curveWidening,
  live: null,

  items: [
    {
      ask: 'Determine the total widening of the road on this curve.',
      pick: 'W', unit: 'm', sig: 3,
      distractors: [
        { name: 'countedOneLane', value: (v, r) => r.track / v.n + r.care },
        { name: 'leftOutCare', value: (v, r) => r.track },
        { name: 'leftOutTrack', value: (v, r) => r.care },
        { name: 'addedCareForEachLane', value: (v, r) => r.track + v.n * r.care },
        { name: 'doubledTotal', value: (v, r) => 2 * r.W },
        { name: 'usedMetersPerSecond', value: (v, r) => r.track + r.care / 3.6 },
        { name: 'usedHalfOfLane', value: (v, r) => r.track / 4 + r.care },
      ],
    },
  ],

  solution: (v, r) => [
    `Off-tracking of a lane: ${v.R} − √(${v.R}² − ${v.L}²) = ${g(r.track / v.n)} m. For ${v.n} lanes: ${g(r.track)} m.`,
    `For the driver: 0.1(${v.V})/√${v.R} = ${g(r.care)} m.`,
    `Total: ${g(r.track)} + ${g(r.care)} = ${say(r.W)} m.`,
  ],

  refs: ['Highway engineering: pavement widening on curves'],

  // Hand-solved: 2(100 − √(10,000 − 64)) = 0.641; 0.1(50)/10 = 0.5; 1.14.
  reference_instance: { vars: { n: 2, R: 100, L: 8, V: 50 }, answers: ['1.14'] },

  status: 'verified',
  bank_version: null,
};
