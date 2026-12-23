// MSTE-DE-SINK-001 — sinking block with drag in proportion to speed: speed after a time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { sinkInWater } from '../../../js/models/sinkInWater.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-SINK-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Sinking block with drag in proportion to speed: speed after a time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 80, max: 300, step: 10, unit: 'N' },
    m: { min: 15, max: 60, step: 5, unit: 'kg' },
    k: { min: 20, max: 80, step: 5, unit: 'N·s/m' },
    t: { min: 0.4, max: 2, step: 0.1, unit: 's' },
  },
  constraints: [
    { rule: 'the block has the density of concrete', test: (v) => v.W >= 0.54 * 9.81 * v.m && v.W <= 0.615 * 9.81 * v.m },
    { rule: 'the speed is still changing', test: (v) => (v.k * v.t) / v.m >= 0.5 && (v.k * v.t) / v.m <= 2.2 },
  ],

  stem: 'A concrete block with a mass of {m} kg weighs {W} N in water. It is let go from rest under the surface of a calm lake and sinks. The drag of the water, in newtons, is {k} times the speed in meters per second. Neglect the water that moves along with the block.',

  figure: null,
  model: sinkInWater,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the block {t} s after it is let go.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'gaveFinalSpeed', value: (v, r) => r.vt },
        { name: 'leftOutDrag', value: (v, r) => (v.W * v.t) / v.m },
        { name: 'gaveWhatIsMissing', value: (v, r) => r.vt - r.v },
        { name: 'usedWeightInAir', value: (v, r) => (r.v * 9.81 * v.m) / v.W },
        { name: 'invertedExponent', value: (v, r) => r.vt * (1 - Math.exp(-v.m / (v.k * v.t))) },
        { name: 'tookHalfOfFinal', value: (v, r) => r.vt / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Newton’s second law: ${v.m} dv/dt = ${v.W} − ${v.k}v.`,
    `Separate the variables and start from rest: v = (${v.W}/${v.k})(1 − e<sup>−${v.k}t/${v.m}</sup>).`,
    `The speed the block approaches is ${v.W}/${v.k} = ${g(r.vt)} m/s.`,
    `At ${v.t} s: v = ${g(r.vt)}(1 − e<sup>−${g((v.k * v.t) / v.m)}</sup>) = ${say(r.v)} m/s.`,
  ],

  refs: ['Differential equations: motion with a drag in proportion to speed'],

  // Hand-solved: 3(1 − e^−1.6) = 2.394.
  reference_instance: { vars: { W: 120, m: 20, k: 40, t: 0.8 }, answers: ['2.39'] },

  status: 'verified',
  bank_version: null,
};
