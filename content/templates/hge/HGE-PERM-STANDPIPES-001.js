// HGE-PERM-STANDPIPES-001 — sand layer between two clays with two standpipes: flow, speed of the water, time to reach a well.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandLayerFlow } from '../../../js/models/sandLayerFlow.js';
import { figSandLayer } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-STANDPIPES-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Sand layer between two clays with two standpipes: flow, speed of the water, time to reach a well',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h1: { min: 12, max: 18, step: 0.1, unit: 'm' },
    h2: { min: 10, max: 16, step: 0.1, unit: 'm' },
    l: { min: 80, max: 300, step: 10, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
    x: { min: 200, max: 900, step: 50, unit: 'm' },
    k: { min: 10, max: 60, step: 5, unit: 'm/day' },
    n: { min: 28, max: 40, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the levels differ by 0.8 to 4 m', test: (v) => v.h1 - v.h2 >= 0.79 && v.h1 - v.h2 <= 4 },
    { rule: 'the water needs 100 days to 5 years', test: (v) => { let r; try { r = sandLayerFlow(v); } catch { return false; } return r.t >= 100 && r.t <= 1800; } },
  ],

  stem: 'A level sand layer {b} m thick lies between two layers of clay and is full of water. Two standpipes that end in the sand are {l} m apart along the direction of the flow. The water in them stands {h1} m and {h2} m above the same level. The sand has k = {k} m/day and a porosity of {n}%. The gradient stays the same beyond the second pipe.',

  figure: figSandLayer,
  model: sandLayerFlow,
  live: null,

  items: [
    {
      ask: 'How much water flows through a 100 m wide strip of the layer in a day?',
      pick: 'q', unit: 'm³/day', sig: 3,
      distractors: [
        { name: 'perMeter', value: (v, r) => r.q / 100 },
        { name: 'withPorosity', value: (v, r) => (r.q * v.n) / 100 },
        { name: 'wholeHead', value: (v, r) => (100 * v.k * v.b * v.h1) / v.l },
        { name: 'dividedByPorosity', value: (v, r) => (100 * r.q) / v.n },
        { name: 'levelAsThickness', value: (v, r) => (r.q * v.h2) / v.b },
        { name: 'halfOnly', value: (v, r) => r.q / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'How fast does the water itself move through the pores?',
      pick: 'v', unit: 'm/day', sig: 3,
      distractors: [
        { name: 'darcySpeed', value: (v, r) => v.k * r.i },
        { name: 'timesVoids', value: (v, r) => v.k * r.i * (1 - v.n / 100) },
        { name: 'voidRatio', value: (v, r) => (v.k * r.i * (1 - v.n / 100)) / (v.n / 100) },
        { name: 'bySolids', value: (v, r) => (v.k * r.i) / (1 - v.n / 100) },
        { name: 'permeabilityOnly', value: (v, r) => v.k / v.n },
        { name: 'doubled', value: (v, r) => 2 * r.v },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.03 * r.v,
    },
    {
      ask: 'Fuel leaks into the sand at the second pipe. A village well lies {x} m farther along the flow. After how many days does the fuel reach it, if it moves at the average speed of the water in the pores?',
      pick: 't', unit: 'days', sig: 3,
      distractors: [
        { name: 'darcySpeed', value: (v, r) => v.x / (v.k * r.i) },
        { name: 'betweenPipes', value: (v, r) => v.l / r.v },
        { name: 'fromFirstPipe', value: (v, r) => (v.x + v.l) / r.v },
        { name: 'bySolids', value: (v, r) => (v.x * (1 - v.n / 100)) / (v.k * r.i) },
        { name: 'halfOnly', value: (v, r) => r.t / 2 },
        { name: 'permeabilityOnly', value: (v, r) => v.x / v.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `i = (${v.h1} − ${v.h2})/${v.l} = ${g(r.i)}. q = kiA = ${v.k}(${g(r.i)})(${v.b} × 100) = ${say(r.q)} m³/day.`,
    `Darcy’s speed is ki = ${g(v.k * r.i)} m/day, counted over the whole section. The water has only the pores: ${g(v.k * r.i)}/${v.n / 100} = ${say(r.v)} m/day.`,
    `${v.x}/${g(r.v)} = ${say(r.t)} days. This is the time at the average speed. Some of the fuel can arrive sooner, because it spreads as it moves and a pumping well speeds up the flow. The village must act well before then.`,
  ],

  refs: ['Geotechnical: Darcy’s law, seepage velocity'],

  // Hand-solved: 200; 1; 300.
  reference_instance: { vars: { h1: 12, h2: 10, l: 100, b: 5, x: 300, k: 20, n: 40 }, answers: ['200', '1.00', '300'] },

  status: 'verified',
  bank_version: null,
};
