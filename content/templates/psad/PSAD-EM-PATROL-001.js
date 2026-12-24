// PSAD-EM-PATROL-001 — patrol car that starts after a speeding car has passed: gap, time, speed.
// Situation. Original scenario and wording (ROADMAP §3).
import { patrolChase } from '../../../js/models/patrolChase.js';
import { figPatrolChase } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-PATROL-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Patrol car that starts after a speeding car has passed: gap, time, speed',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 90, max: 130, step: 5, unit: 'km/h' },
    w: { min: 2, max: 8, step: 1, unit: 's' },
    a: { min: 2, max: 4, step: 0.2, unit: 'm/s²' },
  },
  constraints: [
    { rule: 'the patrol car catches up within a speed that a car can reach', test: (v) => { let r; try { r = patrolChase(v); } catch { return false; } return r.U <= 240; } },
  ],

  stem: 'A car passes a parked patrol car at a steady {V} km/h. The patrol car starts from rest {w} s later and follows on the same straight road with a constant acceleration of {a} m/s². The car keeps its speed. Neglect the lengths of the cars.',

  figure: figPatrolChase,
  model: patrolChase,
  live: null,

  items: [
    {
      ask: 'Determine the largest distance between the two cars.',
      pick: 'gap', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutWait', value: (v, r) => (r.v * r.v) / (2 * v.a) },
        { name: 'stoppedAtStartOfPatrol', value: (v, r) => r.v * v.w },
        { name: 'leftOutHalf', value: (v, r) => r.v * v.w + (r.v * r.v) / v.a },
        { name: 'usedDistanceOfSpeedingCar', value: (v, r) => r.v * (v.w + r.same) },
        { name: 'subtractedWait', value: (v, r) => Math.abs((r.v * r.v) / (2 * v.a) - r.v * v.w) },
        { name: 'usedMeetingPoint', value: (v, r) => r.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.gap) >= 0.05 * Math.abs(r.gap),
    },
    {
      ask: 'How long does the patrol car drive until it reaches the other car?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutWait', value: (v, r) => 2 * r.same },
        { name: 'gaveTimeToEqualSpeed', value: (v, r) => r.same },
        { name: 'countedFromPassing', value: (v, r) => r.t + v.w },
        { name: 'dividedGapBySpeed', value: (v, r) => r.gap / r.v },
        { name: 'addedWaitToDouble', value: (v, r) => 2 * r.same + 2 * v.w },
        { name: 'leftOutHalfInDistance', value: (v, r) => (r.same + Math.sqrt(r.same * r.same + 4 * r.same * v.w)) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.05 * Math.abs(r.t),
    },
    {
      ask: 'How fast does the patrol car go at that moment?',
      pick: 'U', unit: 'km/h', sig: 3,
      distractors: [
        { name: 'gaveSpeedOfOtherCar', value: (v, r) => v.V },
        { name: 'leftOutWait', value: (v, r) => 2 * v.V },
        { name: 'gaveMetersPerSecond', value: (v, r) => r.U / 3.6 },
        { name: 'usedHalfOfSpeed', value: (v, r) => r.U / 2 },
        { name: 'countedWaitAsDriving', value: (v, r) => 3.6 * v.a * (r.t + v.w) },
        { name: 'subtractedOtherCar', value: (v, r) => r.U - v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.05 * Math.abs(r.U),
    },
  ],

  solution: (v, r) => [
    `Speed of the car: ${v.V}/3.6 = ${g(r.v)} m/s. The distance grows until the patrol car has the same speed, after ${g(r.v)}/${v.a} = ${g(r.same)} s of driving.`,
    `Largest distance: ${g(r.v)}(${v.w} + ${g(r.same)}) − ½(${v.a})(${g(r.same)})² = ${say(r.gap)} m.`,
    `They meet when ½(${v.a})t² = ${g(r.v)}(t + ${v.w}), so t = ${say(r.t)} s, at ${g(r.D)} m from the place where the patrol car stood.`,
    `Speed there: ${v.a}(${g(r.t)}) = ${g(r.U / 3.6)} m/s = ${say(r.U)} km/h. It is more than twice the speed of the other car, because the patrol car also has to make up for the wait.`,
  ],

  refs: ['Engineering mechanics: motion of two particles on a line'],

  // Hand-solved: 25(16.5) − 156.25 = 256; t² = 25t + 100, t = 28.5; 57.02 m/s = 205.
  reference_instance: { vars: { V: 90, w: 4, a: 2 }, answers: ['256', '28.5', '205'] },

  status: 'verified',
  bank_version: null,
};
