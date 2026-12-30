// HGE-FLOW-VEEDITCH-001 — road ditch with a V-shaped section: uniform depth, critical depth, critical slope.
// Situation. Original scenario and wording (ROADMAP §3).
import { veeDitch } from '../../../js/models/veeDitch.js';
import { figVeeDitch } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-VEEDITCH-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.open-channel',
  archetype: 'Road ditch with a V-shaped section: uniform depth, critical depth, critical slope',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Q: { min: 0.3, max: 2.5, step: 0.1, unit: 'm³/s' },
    z: { min: 1.5, max: 4, step: 0.5, unit: '' },
    S: { min: 0.3, max: 4, step: 0.1, unit: '%' },
    n: { min: 0.014, max: 0.03, step: 0.002, unit: '' },
  },
  constraints: [
    { rule: 'the ditch is clearly tranquil or clearly rapid', test: (v) => { let r; try { r = veeDitch(v); } catch { return false; } return Math.abs(r.y - r.c) >= 0.06 * r.c && r.v <= 4.5 && r.y >= 0.25; } },
  ],

  stem: 'A roadside ditch has a V-shaped section. Both sides slope 1 vertical to {z} horizontal. The bed falls {S}%, and Manning’s n is {n}. In a storm the ditch carries {Q} m³/s in uniform flow.',

  figure: figVeeDitch,
  model: veeDitch,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the water at the bottom of the V.',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'oneSideWetted', value: (v, r) => ((v.Q * v.n) / (v.z * (2 * r.k) ** (2 / 3) * Math.sqrt(v.S / 100))) ** 0.375 },
        { name: 'oneSideArea', value: (v, r) => ((2 * v.Q * v.n) / (v.z * r.k ** (2 / 3) * Math.sqrt(v.S / 100))) ** 0.375 },
        { name: 'depthAsRadius', value: (v, r) => ((v.Q * v.n) / (v.z * Math.sqrt(v.S / 100))) ** 0.375 },
        { name: 'halfDepthAsRadius', value: (v, r) => ((v.Q * v.n * 2 ** (2 / 3)) / (v.z * Math.sqrt(v.S / 100))) ** 0.375 },
        { name: 'squareRoot', value: (v, r) => Math.sqrt((v.Q * v.n) / (v.z * r.k ** (2 / 3) * Math.sqrt(v.S / 100))) },
        { name: 'critical', value: (v, r) => r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'Determine the critical depth for this flow.',
      pick: 'c', unit: 'm', sig: 3,
      distractors: [
        { name: 'rectangle', value: (v, r) => ((v.Q / (2 * v.z)) ** 2 / 9.81) ** (1 / 3) },
        { name: 'noTwo', value: (v, r) => r.c / 2 ** 0.2 },
        { name: 'oneSide', value: (v, r) => r.c * 4 ** 0.2 },
        { name: 'normal', value: (v, r) => r.y },
        { name: 'twoThirds', value: (v, r) => (2 * r.y) / 3 },
        { name: 'oneSlope', value: (v, r) => ((2 * v.Q * v.Q) / (9.81 * v.z)) ** 0.2 },
        { name: 'cubeRoot', value: (v, r) => ((2 * v.Q * v.Q) / (9.81 * v.z * v.z)) ** (1 / 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'Which bed slope would make this flow critical?',
      pick: 'Sc', unit: '%', sig: 3,
      distractors: [
        { name: 'depthRatio', value: (v, r) => (v.S * r.y) / r.c },
        { name: 'cubeOfRatio', value: (v, r) => v.S * (r.y / r.c) ** 3 },
        { name: 'turned', value: (v, r) => v.S * (r.c / r.y) ** (16 / 3) },
        { name: 'froude', value: (v, r) => v.S / r.Fr },
        { name: 'wideChannel', value: (v, r) => v.S * (r.y / r.c) ** (10 / 3) },
        { name: 'givenSlope', value: (v, r) => v.S },
        { name: 'noSquare', value: (v, r) => v.S * (r.y / r.c) ** (8 / 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Sc) >= 0.04 * r.Sc,
    },
  ],

  solution: (v, r) => [
    `A = ${v.z}y², P = 2y√(1 + ${v.z}²) and R = A/P = ${g(r.k)}y. Manning: ${v.Q} = (1/${v.n})(${v.z}y²)(${g(r.k)}y)<sup>2/3</sup>(${g(v.S / 100)})<sup>1/2</sup>. y<sup>8/3</sup> = ${g(r.y ** (8 / 3))}, so y = ${say(r.y)} m.`,
    `At the critical depth Q²T/(gA³) = 1. With T = 2zy and A = zy²: y<sub>c</sub><sup>5</sup> = 2Q²/(gz²) = 2(${v.Q})²/[9.81(${v.z})²] = ${g(r.c ** 5)}, so y<sub>c</sub> = ${say(r.c)} m. The water is ${r.y > r.c ? 'deeper than this, so the flow is tranquil' : 'shallower than this, so the flow is rapid'}.`,
    `Put y = y<sub>c</sub> into Manning’s formula. For the same Q the slope varies as 1/y<sup>16/3</sup>: S<sub>c</sub> = ${v.S}(${g(r.y)}/${g(r.c)})<sup>16/3</sup> = ${say(r.Sc)}%. In uniform flow the speed is ${g(r.v)} m/s, which decides whether the lining of the ditch can stand the wear.`,
  ],

  refs: ['Fluid flow: Manning formula, critical flow in a triangular channel'],

  // Hand-solved: 1.2 m3/s, 2, 1%, 0.02: y^(8/3) = 0.24/1.169607: 0.552159; (2.88/39.24)^0.2 = 0.593107; ratio^(16/3) = 0.682812.
  reference_instance: { vars: { Q: 1.2, z: 2, S: 1, n: 0.02 }, answers: ['0.552', '0.593', '0.683'] },

  status: 'verified',
  bank_version: null,
};
