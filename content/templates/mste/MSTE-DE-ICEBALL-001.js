// MSTE-DE-ICEBALL-001 — melting ball: rate in proportion to the surface, time until a part of the volume is left.
// Single item. Original scenario and wording (ROADMAP §3).
import { iceBall } from '../../../js/models/iceBall.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-ICEBALL-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'Melting ball: rate in proportion to the surface, time until a part of the volume is left',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D0: { min: 200, max: 500, step: 10, unit: 'mm' },
    D1: { min: 150, max: 450, step: 10, unit: 'mm' },
    t1: { min: 1.5, max: 5, step: 0.5, unit: 'h' },
    p: { min: 10, max: 40, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the reading comes first and shows a clear change', test: (v) => v.D1 <= 0.92 * v.D0 && v.D1 >= 1.08 * v.D0 * Math.cbrt(v.p / 100) },
  ],

  stem: 'A ball of ice melts so that its volume falls at a rate proportional to its surface area, and it stays spherical. Its diameter is {D0} mm at the start and {D1} mm after {t1} hours.',

  figure: null,
  model: iceBall,
  live: null,

  items: [
    {
      ask: 'How many hours after the start is only {p}% of the first volume left?',
      pick: 't', unit: 'h', sig: 3,
      distractors: [
        { name: 'volumeFallsEvenly', value: (v, r) => ((1 - v.p / 100) * v.t1) / (1 - (v.D1 / v.D0) ** 3) },
        { name: 'volumeByPower', value: (v, r) => (v.t1 * Math.log(v.p / 100)) / (3 * Math.log(v.D1 / v.D0)) },
        { name: 'usedSquareRoot', value: (v, r) => (v.D0 * (1 - Math.sqrt(v.p / 100))) / r.b },
        { name: 'usedPartDirectly', value: (v, r) => (v.D0 * (1 - v.p / 100)) / r.b },
        { name: 'afterTheReading', value: (v, r) => r.t - v.t1 },
        { name: 'allMelted', value: (v, r) => v.D0 / r.b },
        { name: 'fromTheReading', value: (v, r) => (v.D1 * (1 - Math.cbrt(v.p / 100))) / r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `V = πD³/6, so dV/dt = (πD²/2)dD/dt. This is −k(πD²), so dD/dt = −2k: the diameter falls evenly.`,
    `Fall: (${v.D0} − ${v.D1})/${v.t1} = ${g(r.b)} mm per hour.`,
    `${v.p}% of the volume is left when D = ${v.D0}(${v.p / 100})<sup>1/3</sup> = ${g(r.D)} mm. t = (${v.D0} − ${g(r.D)})/${g(r.b)} = ${say(r.t)} h.`,
  ],

  refs: ['Differential equations: applications'],

  // Hand-solved: 200/50 = 4.
  reference_instance: { vars: { D0: 500, D1: 400, t1: 2, p: 10 }, answers: ['5.36'] },

  status: 'verified',
  bank_version: null,
};
