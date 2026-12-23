// MSTE-DE-COIL-001 — linear equation: current in a coil after a battery is connected.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { coilCurrent } from '../../../js/models/coilCurrent.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-COIL-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Linear equation: current in a coil after a battery is connected',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    E: { min: 6, max: 48, step: 6, unit: 'V' },
    R: { min: 2, max: 12, step: 1, unit: 'Ω' },
    L: { min: 0.2, max: 2, step: 0.1, unit: 'H' },
    t: { min: 50, max: 400, step: 10, unit: 'ms' },
  },
  constraints: [
    { rule: 'the time is 0.4 to 2.5 time constants', test: (v) => { let r; try { r = coilCurrent(v); } catch { return false; } return v.t / r.tau >= 0.4 && v.t / r.tau <= 2.5; } },
  ],

  stem: 'A battery of {E} V is connected to the coil of a lifting magnet with a resistance R = {R} Ω and an inductance L = {L} H. The current i follows L(di/dt) + Ri = E and starts from zero.',

  figure: null,
  model: coilCurrent,
  live: null,

  items: [
    {
      ask: 'Determine the current {t} ms after the battery is connected.',
      pick: 'i', unit: 'A', sig: 3,
      distractors: [
        { name: 'gaveFinalCurrent', value: (v, r) => r.end },
        { name: 'gaveMissingPart', value: (v, r) => r.end - r.i },
        { name: 'usedStraightLine', value: (v, r) => (v.E * v.t) / (1000 * v.L) },
        { name: 'swappedConstants', value: (v, r) => r.end * (1 - Math.exp((-v.t * v.L) / (1000 * v.R))) },
        { name: 'leftOutResistanceInExponent', value: (v, r) => r.end * (1 - Math.exp(-v.t / (1000 * v.L))) },
        { name: 'usedOneTimeConstant', value: (v, r) => 0.63212 * r.end },
      ],
      valid: (x, v) => x > 0.01 && x <= v.E / v.R,
    },
  ],

  solution: (v, r) => [
    `When the current stops changing, i = E/R = ${v.E}/${v.R} = ${g(r.end)} A.`,
    `Divide by L, multiply by e<sup>Rt/L</sup> and integrate, with i = 0 at t = 0: i = (E/R)(1 − e<sup>−Rt/L</sup>).`,
    `Rt/L = ${v.R}(${v.t / 1000})/${v.L} = ${g(v.t / r.tau)}.`,
    `i = ${g(r.end)}(1 − e<sup>−${g(v.t / r.tau)}</sup>) = ${say(r.i)} A.`,
  ],

  refs: ['Differential equations: first-order linear equation'],

  // Hand-solved: 12/4 = 3 A; 4(0.2)/0.5 = 1.6; 3(1 − 0.20190) = 2.39.
  reference_instance: { vars: { E: 12, R: 4, L: 0.5, t: 200 }, answers: ['2.39'] },

  status: 'verified',
  bank_version: null,
};
