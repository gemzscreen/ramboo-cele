// MSTE-HWY-AXLE-001 — overloaded trucks: life of a pavement with the fourth-power rule.
// Single item. Original scenario and wording (ROADMAP §3).
import { overloadLife } from '../../../js/models/overloadLife.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-AXLE-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Overloaded trucks: life of a pavement with the fourth-power rule',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    n: { min: 15, max: 30, step: 1, unit: 'years' },
    w: { min: 9, max: 13, step: 0.5, unit: 't' },
    W: { min: 13.5, max: 19, step: 0.5, unit: 't' },
    p: { min: 10, max: 40, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'overloads of 20 to 80%', test: (v) => v.W >= 1.2 * v.w && v.W <= 1.8 * v.w },
  ],

  stem: 'A pavement is designed to last {n} years when the heavy axle of every truck carries the design load of {w} tonnes. The number of trucks a day stays the same over the years. In service, {p}% of the trucks run with {W} tonnes on this axle, and the others with the design load. The damage of one pass grows with the fourth power of the axle load. Leave out all other axles.',

  figure: null,
  model: overloadLife,
  live: null,

  items: [
    {
      ask: 'How long will the pavement last?',
      pick: 'Y', unit: 'years', sig: 3,
      distractors: [
        { name: 'linearRule', value: (v, r) => v.n / (1 - v.p / 100 + ((v.p / 100) * v.W) / v.w) },
        { name: 'secondPower', value: (v, r) => v.n / (1 - v.p / 100 + (v.p / 100) * (v.W / v.w) ** 2) },
        { name: 'allOverloaded', value: (v, r) => v.n / r.k },
        { name: 'addedOverload', value: (v, r) => v.n / (1 + (v.p / 100) * r.k) },
        { name: 'powerOfMeanLoad', value: (v, r) => v.n / (1 - v.p / 100 + ((v.p / 100) * v.W) / v.w) ** 4 },
        { name: 'tookShareAway', value: (v, r) => v.n * (1 - v.p / 100) },
        { name: 'swappedShares', value: (v, r) => v.n / (v.p / 100 + (1 - v.p / 100) * r.k) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
  ],

  solution: (v, r) => [
    `One overloaded pass does the damage of (${v.W}/${v.w})⁴ = ${g(r.k)} design passes.`,
    `Mean damage of a truck: ${g(1 - v.p / 100)}(1) + ${v.p / 100}(${g(r.k)}) = ${g(r.m)} design passes.`,
    `Life: ${v.n}/${g(r.m)} = ${say(r.Y)} years. The ${v.p}% of overloaded trucks do ${g((v.p * r.k) / r.m)}% of the damage.`,
  ],

  refs: ['Pavement design: load equivalency, fourth-power rule'],

  // Hand-solved: 17/8.5 = 2.
  reference_instance: { vars: { n: 17, w: 10, W: 18, p: 50 }, answers: ['2.96'] },

  status: 'verified',
  bank_version: null,
};
