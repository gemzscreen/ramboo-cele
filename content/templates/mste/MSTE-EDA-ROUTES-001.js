// MSTE-EDA-ROUTES-001 — street grid: chance that a shortest route passes a given corner.
// Single item. Original scenario and wording (ROADMAP §3).
import { gridRoutes } from '../../../js/models/gridRoutes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-EDA-ROUTES-001',
  subject: 'MSTE',
  topic: 'Engineering Data Analysis',
  topic_id: 'mste.engineering-data-analysis',
  subtopic_id: 'mste.engineering-data-analysis.probability',
  archetype: 'Street grid: chance that a shortest route passes a given corner',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 2, max: 5, step: 1, unit: 'blocks' },
    b: { min: 2, max: 5, step: 1, unit: 'blocks' },
    W: { min: 3, max: 8, step: 1, unit: 'blocks' },
    H: { min: 3, max: 8, step: 1, unit: 'blocks' },
  },
  constraints: [
    { rule: 'the grid is neither tiny nor even', test: (v) => v.W > v.a && v.H > v.b && v.W + v.H - v.a - v.b >= 3 },
    { rule: 'the chance is 15 to 85%', test: (v) => { let r; try { r = gridRoutes(v); } catch { return false; } return r.P >= 15 && r.P <= 85; } },
  ],

  stem: 'A delivery truck goes from the yard to a site that lies {W} blocks east and {H} blocks north on an even street grid. It only drives east or north. A gas station stands at the corner {a} blocks east and {b} blocks north of the yard. The driver picks one of all the shortest routes, each with the same chance.',

  figure: null,
  model: gridRoutes,
  live: null,

  items: [
    {
      ask: 'What is the chance that the route passes the gas station?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'firstPartOnly', value: (v, r) => (100 * r.n1) / r.N },
        { name: 'secondPartOnly', value: (v, r) => (100 * r.n2) / r.N },
        { name: 'addedRoutes', value: (v, r) => (100 * (r.n1 + r.n2)) / r.N },
        { name: 'missed', value: (v, r) => 100 - r.P },
        { name: 'oneCorner', value: (v, r) => 100 / ((v.W + 1) * (v.H + 1)) },
        { name: 'byBlocks', value: (v, r) => (100 * (v.a + v.b)) / (v.W + v.H) },
        { name: 'onDiagonal', value: (v, r) => 100 / (v.a + v.b + 1) },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.P) >= 1.5,
    },
  ],

  solution: (v, r) => [
    `To the gas station the truck makes ${v.a + v.b} moves, of which ${v.a} go east: C(${v.a + v.b}, ${v.a}) = ${r.n1} routes. From there to the site: C(${r.c + r.d}, ${r.c}) = ${r.n2}.`,
    `All routes: C(${v.W + v.H}, ${v.W}) = ${r.N}.`,
    `Chance: ${r.n1}(${r.n2})/${r.N} = ${say(r.P)}%.`,
  ],

  refs: ['Probability: counting with combinations'],

  // Hand-solved: 18/35.
  reference_instance: { vars: { a: 2, b: 1, W: 4, H: 3 }, answers: ['51.4'] },

  status: 'verified',
  bank_version: null,
};
