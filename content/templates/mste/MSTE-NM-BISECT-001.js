// MSTE-NM-BISECT-001 — bisection: number of halvings for a wanted accuracy.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { bisectSteps } from '../../../js/models/bisectSteps.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-BISECT-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Bisection: number of halvings for a wanted accuracy',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    w: { min: 0.5, max: 4, step: 0.5, unit: 'm' },
    e: { min: 1, max: 20, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: '5 to 12 halvings, not near a whole power', test: (v) => { let r; try { r = bisectSteps(v); } catch { return false; } return r.n >= 5 && r.n <= 12 && Math.abs(r.x - Math.round(r.x)) >= 0.03; } },
  ],

  stem: 'The depth of flow in a canal is found by bisection. The first two trial depths have the root between them and are {w} m apart. Each step halves the interval that holds the root.',

  figure: null,
  model: bisectSteps,
  live: null,

  items: [
    {
      ask: 'How many steps are needed until this interval is not longer than {e} mm?',
      pick: 'n', unit: 'steps', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => r.n - 1 },
        { name: 'countedFirstInterval', value: (v, r) => r.n + 1 },
        { name: 'usedNaturalLog', value: (v, r) => Math.ceil(Math.log((1000 * v.w) / v.e)) },
        { name: 'usedCommonLog', value: (v, r) => Math.ceil(Math.log10((1000 * v.w) / v.e)) },
        { name: 'addedTwo', value: (v, r) => r.n + 2 },
        { name: 'subtractedTwo', value: (v, r) => r.n - 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `After n steps the interval is ${g(1000 * v.w)}/2ⁿ mm.`,
    `${g(1000 * v.w)}/2ⁿ ≤ ${v.e} gives 2ⁿ ≥ ${g((1000 * v.w) / v.e)}, so n ≥ ${g(r.x)}.`,
    `Take ${r.n} steps. The interval is then ${g(r.left)} mm.`,
  ],

  refs: ['Numerical methods: bisection'],

  // Hand-solved: 2000/5 = 400; 2⁸ = 256 is too small, 2⁹ = 512 is enough: 9 steps.
  reference_instance: { vars: { w: 2, e: 5 }, answers: ['9'] },

  status: 'verified',
  bank_version: null,
};
