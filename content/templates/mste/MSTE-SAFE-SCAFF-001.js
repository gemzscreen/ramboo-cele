// MSTE-SAFE-SCAFF-001 — load on each post of a scaffold bay.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { scaffoldPost } from '../../../js/models/scaffoldPost.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => String(Number(x.toPrecision(5)));

export default {
  id: 'MSTE-SAFE-SCAFF-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Scaffold safety: capacity of a post for its own weight and four times the live load',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 1.2, max: 1.8, step: 0.1, unit: 'm' },
    l: { min: 1.8, max: 3, step: 0.2, unit: 'm' },
    q: { min: 1.2, max: 3.6, step: 0.4, unit: 'kPa' },
    G: { min: 1.5, max: 4, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the bay weighs at least 5% of four times the live load', test: (v) => v.G >= 0.05 * 4 * v.q * v.b * v.l },
  ],

  stem: 'One bay of a scaffold is {b} m wide and {l} m long and stands on four posts, one at each corner. The bay weighs {G} kN, planks included, and the largest live load planned on its platform is {q} kPa, spread evenly. The scaffold must be able to carry its own weight plus four times the planned live load.',

  figure: null,
  model: scaffoldPost,
  live: null,

  items: [
    {
      ask: 'Determine the capacity needed in each post.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'didNotMultiplyTheLiveLoad', value: (v, r) => (v.G + r.live) / 4 },
        { name: 'multipliedTheOwnWeightToo', value: (v, r) => v.G + r.live },
        { name: 'ignoredTheOwnWeight', value: (v, r) => r.live },
        { name: 'dividedByTwoPosts', value: (v, r) => 2 * r.N },
        { name: 'gaveLoadOfTheWholeBay', value: (v, r) => 4 * r.N },
      ],
    },
  ],

  solution: (v, r) => [
    `Planned live load: ${v.q}(${v.b})(${v.l}) = ${g(r.live)} kN.`,
    `Design load of the bay: ${v.G} + 4(${g(r.live)}) = ${g(4 * r.N)} kN.`,
    `The load is even, so each of the four posts takes a quarter: ${f(r.N)} kN.`,
  ],

  refs: ['Scaffold rule: own weight plus 4 times the maximum intended load'],

  // Hand-solved: live 2(1.5)(2.4) = 7.2; (3 + 28.8)/4 = 7.95.
  reference_instance: { vars: { b: 1.5, l: 2.4, q: 2, G: 3 }, answers: ['7.95'] },

  status: 'verified',
  bank_version: null,
};
