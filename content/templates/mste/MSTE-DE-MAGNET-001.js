// MSTE-DE-MAGNET-001 — current in a lifting magnet after switching on: time to a share of the final current.
// Single item. Original scenario and wording (ROADMAP §3).
import { liftMagnet } from '../../../js/models/liftMagnet.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-MAGNET-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Current in a lifting magnet after switching on: time to a share of the final current',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    U: { min: 110, max: 330, step: 110, unit: 'V' },
    R: { min: 3, max: 12, step: 0.5, unit: 'Ω' },
    L: { min: 8, max: 40, step: 1, unit: 'H' },
    p: { min: 60, max: 95, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the time constant is 1 to 8 s', test: (v) => v.L / v.R >= 1 && v.L / v.R <= 8 },
  ],

  stem: 'The magnet of a scrap crane is switched on to a direct voltage of {U} V. Its coil has a resistance of {R} Ω and an inductance of {L} H, so the current i follows L(di/dt) + Ri = U. The current is zero at first.',

  figure: null,
  model: liftMagnet,
  live: null,

  items: [
    {
      ask: 'After how many seconds has the current reached {p}% of its final value?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'timeConstant', value: (v, r) => r.T },
        { name: 'straightLine', value: (v, r) => (r.T * v.p) / 100 },
        { name: 'falling', value: (v, r) => -r.T * Math.log(v.p / 100) },
        { name: 'commonLog', value: (v, r) => -r.T * Math.log10(1 - v.p / 100) },
        { name: 'halfTwice', value: (v, r) => (-r.T * Math.log(1 - v.p / 100)) / Math.LN2 },
        { name: 'inverted', value: (v, r) => (-v.R / v.L) * Math.log(1 - v.p / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The final current makes di/dt zero: U/R = ${v.U}/${v.R} = ${g(r.I)} A.`,
    `The solution with i(0) = 0 is i = (U/R)(1 − e<sup>−Rt/L</sup>), and L/R = ${v.L}/${v.R} = ${g(r.T)} s.`,
    `1 − e<sup>−t/${g(r.T)}</sup> = ${v.p / 100}, so t = −${g(r.T)} ln ${g(1 - v.p / 100)} = ${say(r.t)} s. The voltage does not affect this time.`,
  ],

  refs: ['Differential equations: first-order linear equations, RL circuit'],

  // Hand-solved: L/R = 4; -4 ln 0.2 = 6.4378.
  reference_instance: { vars: { U: 220, R: 5, L: 20, p: 80 }, answers: ['6.44'] },

  status: 'verified',
  bank_version: null,
};
