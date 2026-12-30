// PSAD-EM-CHAINHOIST-001 — chain hoist with two wheels of almost the same size: pull without friction, length of chain, efficiency.
// Situation. Original scenario and wording (ROADMAP §3).
import { chainHoist } from '../../../js/models/chainHoist.js';
import { figChainHoist } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-CHAINHOIST-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Chain hoist with two wheels of almost the same size: pull without friction, length of chain, efficiency',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 120, max: 200, step: 5, unit: 'mm' },
    r: { min: 100, max: 185, step: 5, unit: 'mm' },
    W: { min: 0.5, max: 3, step: 0.1, unit: 't' },
    h: { min: 1, max: 4, step: 0.5, unit: 'm' },
    F: { min: 200, max: 600, step: 20, unit: 'N' },
  },
  constraints: [
    { rule: 'two wheels of almost the same size', test: (v) => v.R - v.r >= 10 && v.R - v.r <= 30 },
    { rule: 'a common efficiency', test: (v) => { let r; try { r = chainHoist(v); } catch { return false; } return r.e >= 25 && r.e <= 65; } },
  ],

  stem: 'A chain hoist has two wheels that are fixed together on one axle at the top. Their radii are {R} mm and {r} mm. One endless chain runs over both wheels and carries a loose pulley with a load of {W} t. The worker pulls the chain down where it leaves the large wheel. The chain does not slip on the wheels. Neglect the weight of the chain and of the loose pulley, and take the two parts of the chain that hold the loose pulley as vertical.',

  figure: figChainHoist,
  model: chainHoist,
  live: null,

  items: [
    {
      ask: 'With no friction at all, what pull holds the load?',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'halfLeftOut', value: (v, r) => 2 * r.P },
        { name: 'smallRadiusBelow', value: (v, r) => (9810 * v.W * (v.R - v.r)) / (2 * v.r) },
        { name: 'sumOfRadii', value: (v, r) => (9810 * v.W * (v.R - v.r)) / (v.R + v.r) },
        { name: 'halvedTwice', value: (v, r) => r.P / 2 },
        { name: 'twoParts', value: (v, r) => (9810 * v.W) / 2 },
        { name: 'ratioOfRadii', value: (v, r) => (9810 * v.W * v.r) / (2 * v.R) },
        { name: 'pTimesRatio', value: (v, r) => (r.P * v.r) / v.R },
        { name: 'threeParts', value: (v, r) => (2 * r.P) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'What length of chain must the worker pull to lift the load by {h} m?',
      pick: 'c', unit: 'm', sig: 3,
      distractors: [
        { name: 'halfLeftOut', value: (v, r) => r.c / 2 },
        { name: 'smallWheel', value: (v, r) => (2 * v.r * v.h) / (v.R - v.r) },
        { name: 'sumOfRadii', value: (v, r) => ((v.R + v.r) * v.h) / (v.R - v.r) },
        { name: 'twoParts', value: (v, r) => 2 * v.h },
        { name: 'fourParts', value: (v, r) => 2 * r.c },
        { name: 'perHalfTurn', value: (v, r) => (v.R * v.h) / (2 * (v.R - v.r)) },
        { name: 'withPi', value: (v, r) => Math.PI * r.c },
        { name: 'threeHalves', value: (v, r) => 1.5 * r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'In a test the worker needs a pull of {F} N to lift the load slowly. What is the efficiency of the hoist?',
      pick: 'e', unit: '%', sig: 3,
      distractors: [
        { name: 'lostPart', value: (v, r) => 100 - r.e },
        { name: 'halved', value: (v, r) => r.e / 2 },
        { name: 'squared', value: (v, r) => (r.e * r.e) / 100 },
        { name: 'doubled', value: (v, r) => 2 * r.e },
        { name: 'ofTheSum', value: (v, r) => (100 * r.P) / (r.P + v.F) },
        { name: 'root', value: (v, r) => 10 * Math.sqrt(r.e) },
        { name: 'halfOfLoss', value: (v, r) => 50 + r.e / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e && x < 97,
    },
  ],

  solution: (v, r) => [
    `Each of the two parts of the chain carries half of the load, ${g(4905 * v.W)} N. One pulls down on the large wheel, and the other pulls down on the small wheel on the other side of the axle. About the axle: P(${v.R}) = ${g(4905 * v.W)}(${v.R} − ${v.r}), so P = ${say(r.P)} N.`,
    `In one turn the worker pulls 2π(${v.R}) mm of chain. The loop that holds the load gets shorter by 2π(${v.R} − ${v.r}) mm, and the load rises by half of this. The chain moves 2(${v.R})/(${v.R} − ${v.r}) = ${g(r.n)} times as far as the load: ${g(r.n)}(${v.h}) = ${say(r.c)} m.`,
    `Without friction ${g(r.P)} N would be enough, so the efficiency is ${g(r.P)}/${v.F} = ${say(r.e)}%. ${r.e < 50 ? 'It is below 50%. If friction takes the same work on the way down, the load stays up when the worker lets go.' : 'It is above 50%, so the load can run down when the worker lets go, and the hoist needs a brake.'}`,
  ],

  refs: ['Engineering mechanics: machines, virtual work'],

  // Hand-solved: n = 300/15 = 20; 5886/20 = 294.3; 40 m; 294.3/520 = 56.596%.
  reference_instance: { vars: { R: 150, r: 135, W: 0.6, h: 2, F: 520 }, answers: ['294', '40.0', '56.6'] },

  status: 'verified',
  bank_version: null,
};
