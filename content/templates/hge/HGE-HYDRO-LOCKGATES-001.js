// HGE-HYDRO-LOCKGATES-001 — pair of lock gates: net force on a leaf, its height, push between the leaves.
// Situation. Original scenario and wording (ROADMAP §3).
import { lockGates } from '../../../js/models/lockGates.js';
import { figLockGates } from '../../../js/figures/locksAndFloats.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-LOCKGATES-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Pair of lock gates: net force on a leaf, its height, push between the leaves',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 6, max: 16, step: 1, unit: 'm' },
    th: { min: 18, max: 28, step: 2, unit: '°' },
    H: { min: 5, max: 8, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the levels differ by 2 m or more', test: (v) => v.H - v.h >= 2 },
  ],

  stem: 'The two equal leaves of a lock gate close a lock {B} m wide. When closed, they lean against each other and point upstream, and each leaf makes an angle of {th}° with the straight line across the lock. The fresh water is {H} m deep upstream and {h} m deep downstream. The bottom of the gate gives no support, and the hinges stand on the walls of the lock.',

  figure: figLockGates,
  model: lockGates,
  live: null,

  items: [
    {
      ask: 'Determine the net force of the water on one leaf.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHalfLock', value: (v, r) => r.F * Math.cos((v.th * Math.PI) / 180) },
        { name: 'leftOutDownstream', value: (v, r) => 4.905 * r.L * v.H * v.H },
        { name: 'usedDifferenceOfDepths', value: (v, r) => 4.905 * r.L * (v.H - v.h) ** 2 },
        { name: 'bothLeaves', value: (v, r) => 2 * r.F },
        { name: 'leftOutHalf', value: (v, r) => 9.81 * r.L * (v.H * v.H - v.h * v.h) },
        { name: 'usedWholeWidth', value: (v, r) => 4.905 * v.B * (v.H * v.H - v.h * v.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.04 * r.F,
    },
    {
      ask: 'How high above the floor does this force act?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedThirdOfUpstream', value: (v, r) => v.H / 3 },
        { name: 'usedThirdOfDifference', value: (v, r) => (v.H - v.h) / 3 },
        { name: 'usedHalfUpstream', value: (v, r) => v.H / 2 },
        { name: 'usedMeanDepth', value: (v, r) => (v.H + v.h) / 2 },
        { name: 'usedMeanThird', value: (v, r) => (v.H + v.h) / 6 },
        { name: 'measuredFromTop', value: (v, r) => v.H - r.y },
        { name: 'usedMiddleOfDifference', value: (v, r) => (v.H - v.h) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * Math.abs(r.y),
    },
    {
      ask: 'Determine the push between the two leaves where they meet.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCosine', value: (v, r) => r.F / (2 * Math.cos((v.th * Math.PI) / 180)) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.N },
        { name: 'gaveHalfForce', value: (v, r) => r.F / 2 },
        { name: 'usedTangent', value: (v, r) => r.F / (2 * Math.tan((v.th * Math.PI) / 180)) },
        { name: 'multipliedBySine', value: (v, r) => r.F * Math.sin((v.th * Math.PI) / 180) },
        { name: 'gaveForce', value: (v, r) => r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.04 * r.N,
    },
  ],

  solution: (v, r) => [
    `Width of a leaf: ${v.B}/(2 cos ${v.th}°) = ${g(r.L)} m. Net force: ½(9.81)(${g(r.L)})(${v.H}² − ${v.h}²) = ${say(r.F)} kN.`,
    `Moments about the floor: y = [½(${v.H}²)(${v.H}/3) − ½(${v.h}²)(${v.h}/3)]/[½(${v.H}² − ${v.h}²)] = ${say(r.y)} m.`,
    `The gate is the same on both sides, so the leaves push on each other straight across the lock. Moments about the hinge of one leaf: N(${g(r.L)}) sin ${v.th}° = ${g(r.F)}(${g(r.L)}/2), so N = ${say(r.N)} kN.`,
  ],

  refs: ['Hydrostatics: lock gates'],

  // Hand-solved: 846; 2.33; 1236.
  reference_instance: { vars: { B: 12, th: 20, H: 6, h: 3 }, answers: ['846', '2.33', '1240'] },

  status: 'verified',
  bank_version: null,
};
