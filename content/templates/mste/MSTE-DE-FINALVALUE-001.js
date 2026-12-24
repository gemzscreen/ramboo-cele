// MSTE-DE-FINALVALUE-001 — laplace transform: value that is reached after a long time.
// Single item. Original scenario and wording (ROADMAP §3).
import { steadyValue } from '../../../js/models/steadyValue.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-FINALVALUE-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.laplace',
  archetype: 'Laplace transform: value that is reached after a long time',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    K: { min: 2, max: 9, step: 1, unit: '' },
    A: { min: 10, max: 90, step: 1, unit: '' },
    a: { min: 1, max: 4, step: 1, unit: '' },
    b: { min: 5, max: 9, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the final value is 0.5 to 15', test: (v) => v.A >= 0.5 * v.a * v.b && v.A <= 15 * v.a * v.b },
  ],

  stem: 'The water level y in a surge tank, in centimeters above its initial level, has the Laplace transform Y(s) = ({K}s + {A})/[s(s + {a})(s + {b})], with the time t in seconds.',

  figure: null,
  model: steadyValue,
  live: null,

  items: [
    {
      ask: 'What level does the water reach after a long time?',
      pick: 'y', unit: 'cm', sig: 3,
      distractors: [
        { name: 'sumOfPoles', value: (v, r) => v.A / (v.a + v.b) },
        { name: 'usedK', value: (v, r) => v.K / (v.a * v.b) },
        { name: 'leftOutOne', value: (v, r) => v.A / v.a },
        { name: 'leftOutOther', value: (v, r) => v.A / v.b },
        { name: 'bothTops', value: (v, r) => (v.K + v.A) / (v.a * v.b) },
        { name: 'poleDifference', value: (v, r) => v.A / (v.b - v.a) },
        { name: 'atOne', value: (v, r) => (v.K + v.A) / ((1 + v.a) * (1 + v.b)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The other parts of y die away like e<sup>−${v.a}t</sup> and e<sup>−${v.b}t</sup>. So the final value theorem holds: y(∞) is the limit of sY(s) as s goes to 0.`,
    `sY(s) = (${v.K}s + ${v.A})/[(s + ${v.a})(s + ${v.b})]. At s = 0 it is ${v.A}/[${v.a}(${v.b})] = ${say(r.y)} cm.`,
  ],

  refs: ['Laplace transform: final value theorem'],

  // Hand-solved: 24/12.
  reference_instance: { vars: { K: 3, A: 24, a: 2, b: 6 }, answers: ['2.00'] },

  status: 'verified',
  bank_version: null,
};
