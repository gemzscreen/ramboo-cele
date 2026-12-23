// HGE-FLOW-BEST-001 — lined channel with the least lining: depth, velocity, half-hexagon section.
// Situation. Original scenario and wording (ROADMAP §3).
import { bestChannel } from '../../../js/models/bestChannel.js';
import { figBestChannel } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-BEST-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Lined channel with the least lining: depth, velocity, half-hexagon section',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 3, max: 18, step: 0.5, unit: 'm³/s' },
    n: { min: 0.012, max: 0.018, step: 0.001, unit: '' },
    S: { min: 0.5, max: 2.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'velocity from 1 to 3 m/s', test: (v) => { let r; try { r = bestChannel(v); } catch { return false; } return r.V >= 1 && r.V <= 3; } },
  ],

  stem: 'A rectangular concrete channel must carry {Q} m³/s with uniform flow. Its bed falls {S} m in each 1000 m, and Manning’s roughness coefficient is {n}. The section is chosen to have the least wetted perimeter for its area of flow.',

  figure: figBestChannel,
  model: bestChannel,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the flow.',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveWidth', value: (v, r) => 2 * r.y },
        { name: 'usedSquareSection', value: (v, r) => ((v.Q * v.n * 3 ** (2 / 3)) / Math.sqrt(v.S / 1000)) ** 0.375 },
        { name: 'gaveHydraulicRadius', value: (v, r) => r.y / 2 },
        { name: 'leftOutPower', value: (v, r) => ((v.Q * v.n * 2 ** (2 / 3)) / (2 * Math.sqrt(v.S / 1000))) ** 0.5 },
        { name: 'usedDepthAsRadius', value: (v, r) => ((v.Q * v.n) / (2 * Math.sqrt(v.S / 1000))) ** 0.375 },
      ],
    },
    {
      ask: 'Determine the mean velocity of the flow.',
      pick: 'V', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'leftOutTwoInArea', value: (v, r) => v.Q / r.y ** 2 },
        { name: 'usedDepthAsRadius', value: (v, r) => r.V * 2 ** (2 / 3) },
        { name: 'usedHalfHexagonArea', value: (v, r) => v.Q / (Math.sqrt(3) * r.y ** 2) },
        { name: 'usedDischargeOverPerimeter', value: (v, r) => v.Q / r.P },
        { name: 'usedRadiusToOneHalf', value: (v, r) => (Math.sqrt(v.S / 1000) * r.R ** 0.5) / v.n },
      ],
    },
    {
      ask: 'A trapezoidal channel in the shape of half a regular hexagon would have the same area of flow. Determine its wetted perimeter.',
      pick: 'trap', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveRectangle', value: (v, r) => r.P },
        { name: 'leftOutBottom', value: (v, r) => (2 * r.trap) / 3 },
        { name: 'gaveOneSide', value: (v, r) => r.trap / 3 },
        { name: 'usedWholeHexagon', value: (v, r) => r.trap * Math.SQRT2 },
        { name: 'addedTheTop', value: (v, r) => (5 * r.trap) / 3 },
      ],
    },
  ],

  solution: (v, r) => [
    `For a rectangle, the wetted perimeter is least when the width is twice the depth: A = 2y², P = 4y, R = y/2.`,
    `Manning: ${v.Q} = (1/${v.n})(2y²)(y/2)<sup>2/3</sup>√${g(v.S / 1000)}, so y<sup>8/3</sup> = ${g(r.y ** (8 / 3))} and y = ${say(r.y)} m.`,
    `Area: 2(${g(r.y)})² = ${g(r.A)} m². Velocity: ${v.Q}/${g(r.A)} = ${say(r.V)} m/s.`,
    `Half hexagon with sides a: A = (3√3/4)a² = ${g(r.A)}, so a = ${g(r.trap / 3)} m. The water touches the bottom and two sides: 3a = ${say(r.trap)} m, less than ${g(r.P)} m for the rectangle.`,
  ],

  refs: ['Manning formula', 'Most efficient channel sections'],

  // Hand-solved: y = [0.09(1.5874)/0.063246]^0.375 = 1.3574; 6/3.6851 = 1.6282; a = √(3.6851/1.29904) = 1.6843, 3a = 5.0529.
  reference_instance: { vars: { Q: 6, n: 0.015, S: 1 }, answers: ['1.36', '1.63', '5.05'] },

  status: 'verified',
  bank_version: null,
};
