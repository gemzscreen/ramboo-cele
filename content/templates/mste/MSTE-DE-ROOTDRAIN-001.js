// MSTE-DE-ROOTDRAIN-001 — separable equation: time to empty a tank that drains through its bottom.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { drainByRoot } from '../../../js/models/drainByRoot.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-ROOTDRAIN-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Separable equation: time to empty a tank that drains through its bottom',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 2, max: 5, step: 0.25, unit: 'm' },
    h: { min: 1, max: 3.5, step: 0.25, unit: 'm' },
    t: { min: 6, max: 30, step: 2, unit: 'minutes' },
  },
  constraints: [
    { rule: 'the depth fell by 20 to 60%', test: (v) => v.h <= 0.8 * v.H && v.h >= 0.4 * v.H },
  ],

  stem: 'A tank with vertical walls drains through a hole in its bottom. The depth h of the water follows dh/dt = −k√h. The depth is {H} m when the hole is opened and {h} m after {t} minutes.',

  figure: null,
  model: drainByRoot,
  live: null,

  items: [
    {
      ask: 'How long after the hole is opened is the tank empty?',
      pick: 'T', unit: 'minutes', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => (v.t * v.H) / (v.H - v.h) },
        { name: 'gaveTimeLeft', value: (v, r) => r.left },
        { name: 'usedRatioOfDepths', value: (v, r) => (v.t * v.H) / v.h },
        { name: 'countedTwice', value: (v, r) => r.T + v.t },
        { name: 'usedRootOfRatio', value: (v, r) => v.t * Math.sqrt(v.H / v.h) },
        { name: 'usedSquares', value: (v, r) => (v.t * v.H ** 2) / (v.H ** 2 - v.h ** 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Separate the variables: dh/√h = −k dt, so 2√h = 2√${v.H} − kt.`,
    `At ${v.t} minutes: 2√${v.h} = 2√${v.H} − ${v.t}k, so k = ${g(r.k)}.`,
    `Empty when h = 0: t = 2√${v.H}/k = ${say(r.T)} minutes. The level falls more slowly as the depth drops, so this is longer than a straight line would give.`,
  ],

  refs: ['Differential equations: separable first-order equations, Torricelli’s law'],

  // Hand-solved: 2(2 − 1.5)/10 = 0.1; 4/0.1 = 40.
  reference_instance: { vars: { H: 4, h: 2.25, t: 10 }, answers: ['40.0'] },

  status: 'verified',
  bank_version: null,
};
