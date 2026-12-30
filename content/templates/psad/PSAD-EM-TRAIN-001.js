// PSAD-EM-TRAIN-001 — train between stations: distance to reach speed, time at constant speed, average speed.
// Situation. Original scenario and wording (ROADMAP §3).
import { stationRun } from '../../../js/models/stationRun.js';
import { figStationRun } from '../../../js/figures/testsAndLimits.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-TRAIN-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Train between stations: distance to reach speed, time at constant speed, average speed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 54, max: 90, step: 6, unit: 'km/h' },
    a: { min: 0.6, max: 1.2, step: 0.1, unit: 'm/s²' },
    b: { min: 0.7, max: 1.3, step: 0.1, unit: 'm/s²' },
    D: { min: 900, max: 2500, step: 100, unit: 'm' },
  },
  constraints: [
    { rule: 'at least 25% of the way at top speed', test: (v) => (v.V / 3.6) ** 2 * (0.5 / v.a + 0.5 / v.b) <= 0.75 * v.D },
    { rule: 'speeding up and braking differ', test: (v) => Math.abs(v.a - v.b) >= 0.099 },
  ],

  stem: 'A commuter train starts from rest at one station and stops at the next, {D} m away on a straight level track. It speeds up at a steady {a} m/s² until it reaches {V} km/h. It keeps that speed, and then brakes at a steady {b} m/s² to stop at the platform.',

  figure: figStationRun,
  model: stationRun,
  live: null,

  items: [
    {
      ask: 'Determine the distance the train covers while it speeds up.',
      pick: 's1', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedBrakingRate', value: (v, r) => r.s3 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.s1 },
        { name: 'gaveTimeAsDistance', value: (v, r) => r.t1 },
        { name: 'usedHalfAgain', value: (v, r) => r.s1 / 2 },
        { name: 'addedBrakingDistance', value: (v, r) => r.s1 + r.s3 },
      ],
    },
    {
      ask: 'Determine the time during which the train runs at its top speed.',
      pick: 't2', unit: 's', sig: 3,
      distractors: [
        { name: 'usedWholeDistance', value: (v, r) => v.D / r.v },
        { name: 'leftOutBraking', value: (v, r) => (v.D - r.s1) / r.v },
        { name: 'gaveWholeTime', value: (v, r) => r.time },
        { name: 'leftOutSpeedingUp', value: (v, r) => (v.D - r.s3) / r.v },
        { name: 'gaveOtherTimes', value: (v, r) => r.t1 + r.t3 },
      ],
    },
    {
      ask: 'Determine the average speed of the train between the stations.',
      pick: 'avg', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveTopSpeed', value: (v, r) => v.V },
        { name: 'usedHalfTopSpeed', value: (v, r) => v.V / 2 },
        { name: 'leftOutBrakingTime', value: (v, r) => (3.6 * v.D) / (r.t1 + r.t2) },
        { name: 'gaveMetersPerSecond', value: (v, r) => r.avg / 3.6 },
        { name: 'averagedThreeSpeeds', value: (v, r) => (2 * v.V) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `Top speed: ${v.V}/3.6 = ${g(r.v)} m/s.`,
    `Speeding up: v²/(2a) = ${g(r.v)}²/(2 × ${v.a}) = ${say(r.s1)} m in ${g(r.t1)} s. Braking: ${g(r.v)}²/(2 × ${v.b}) = ${g(r.s3)} m in ${g(r.t3)} s.`,
    `At top speed: (${v.D} − ${g(r.s1)} − ${g(r.s3)})/${g(r.v)} = ${say(r.t2)} s.`,
    `Whole trip: ${g(r.t1)} + ${g(r.t2)} + ${g(r.t3)} = ${g(r.time)} s. Average speed: ${v.D}/${g(r.time)} = ${g(r.avg / 3.6)} m/s, or ${formatSig(r.avg, 3)} km/h.`,
  ],

  refs: ['Straight-line motion with constant acceleration'],

  // Hand-solved: v = 20; 400/1.6 = 250; 400/2 = 200; 1050/20 = 52.5; 97.5 s; 1500/97.5 × 3.6 = 55.4.
  reference_instance: { vars: { V: 72, a: 0.8, b: 1, D: 1500 }, answers: ['250', '52.5', '55.4'] },

  status: 'verified',
  bank_version: null,
};
