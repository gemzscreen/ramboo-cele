// PSAD-EM-DRUMDROP-001 — bucket that unwinds its rope from a drum: tension, speed, friction of the brake.
// Situation. Original scenario and wording (ROADMAP §3).
import { drumDrop } from '../../../js/models/drumDrop.js';
import { figDrumDrop } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-DRUMDROP-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinetics',
  archetype: 'Bucket that unwinds its rope from a drum: tension, speed, friction of the brake',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 100, max: 600, step: 10, unit: 'kg' },
    M: { min: 100, max: 600, step: 10, unit: 'kg' },
    h: { min: 4, max: 20, step: 1, unit: 'm' },
    s: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'drum and bucket are of similar mass', test: (v) => v.M >= 0.4 * v.m && v.M <= 1.8 * v.m && Math.abs(v.M - v.m) >= 0.08 * v.m },
    { rule: 'the brake works on a shorter way', test: (v) => v.s <= 0.4 * v.h && v.s >= 0.15 * v.h },
  ],

  stem: 'The clutch of a hoist breaks, and a bucket of {m} kg falls. Its rope unwinds from a drum, which turns freely. The drum is a solid cylinder with a mass of {M} kg. The rope is light and does not slip on the drum. Use g = 9.81 m/s².',

  figure: figDrumDrop,
  model: drumDrop,
  live: null,

  items: [
    {
      ask: 'Determine the tension in the rope while the bucket falls.',
      pick: 'T', unit: 'N', sig: 3,
      distractors: [
        { name: 'weight', value: (v, r) => 9.81 * v.m },
        { name: 'thinRing', value: (v, r) => (9.81 * v.m * v.M) / (v.m + v.M) },
        { name: 'netForce', value: (v, r) => v.m * r.a },
        { name: 'drumMassTimesA', value: (v, r) => v.M * r.a },
        { name: 'quarter', value: (v, r) => (9.81 * v.m * (v.M / 4)) / (v.m + v.M / 4) },
        { name: 'ball', value: (v, r) => (9.81 * v.m * 0.4 * v.M) / (v.m + 0.4 * v.M) },
        { name: 'halfWeight', value: (v, r) => 4.905 * v.m },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'How fast does the bucket move after a fall of {h} m from rest?',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'freeFall', value: (v, r) => Math.sqrt(19.62 * v.h) },
        { name: 'thinRing', value: (v, r) => Math.sqrt((19.62 * v.m * v.h) / (v.m + v.M)) },
        { name: 'leftOutTwo', value: (v, r) => Math.sqrt(r.a * v.h) },
        { name: 'drumEnergyHalved', value: (v, r) => Math.sqrt((19.62 * v.m * v.h) / (v.m + v.M / 4)) },
        { name: 'doubleDrum', value: (v, r) => Math.sqrt((19.62 * v.m * v.h) / (v.m + 2 * v.M)) },
        { name: 'massOfDrumOnly', value: (v, r) => Math.sqrt((19.62 * v.m * v.h) / v.M) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
    {
      ask: 'At this speed the brake starts to press on the rim of the drum, at the radius where the rope winds. What constant friction force on the rim stops the bucket in exactly {s} m more?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.me * r.b },
        { name: 'noDrum', value: (v, r) => v.m * (9.81 + r.b) },
        { name: 'weightSubtracted', value: (v, r) => r.me * r.b - 9.81 * v.m },
        { name: 'bucketOnly', value: (v, r) => v.m * r.b },
        { name: 'wholeDrum', value: (v, r) => 9.81 * v.m + (v.m + v.M) * r.b },
        { name: 'freeFall', value: (v, r) => 9.81 * v.m + (r.me * 9.81 * v.h) / v.s },
        { name: 'leftOutHalf', value: (v, r) => 9.81 * v.m + 2 * r.me * r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `For the bucket: mg − T = ma. For the drum: Tr = (Mr²/2)(a/r), so T = Ma/2. The radius cancels. a = mg/(m + M/2) = ${g(9.81 * v.m)}/${g(r.me)} = ${g(r.a)} m/s². T = ${v.M}(${g(r.a)})/2 = ${say(r.T)} N.`,
    `v² = 2ah = 2(${g(r.a)})(${v.h}), so v = ${say(r.v)} m/s. Part of the energy is in the turning drum, so this is slower than in a free fall.`,
    `Work and energy over the last ${v.s} m: the friction must absorb the kinetic energy and also the work of the weight over this distance. Fs = (m + M/2)v²/2 + mgs, so F = ${g(r.me)}(${g(r.v)})²/[2(${v.s})] + ${g(9.81 * v.m)} = ${say(r.F)} N. The check over the whole fall is quick: F = mg(h + s)/s.`,
  ],

  refs: ['Engineering mechanics: Newton\'s second law, work and energy'],

  // Hand-solved: 200 and 160 kg: a = 1962/280 = 7.0071; T = 80 a = 560.571; 10 m: sqrt(140.143) = 11.8382; 3 m: 1962(13)/3 = 8502.
  reference_instance: { vars: { m: 200, M: 160, h: 10, s: 3 }, answers: ['561', '11.8', '8500'] },

  status: 'verified',
  bank_version: null,
};
