// MSTE-HWY-CULVERT-001 — round drain that just runs full: diameter from Manning’s formula.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { fullPipeSize } from '../../../js/models/fullPipeSize.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-CULVERT-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Round drain that just runs full: diameter from Manning’s formula',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 0.2, max: 2, step: 0.05, unit: 'm³/s' },
    n: { min: 0.012, max: 0.015, step: 0.001, unit: '' },
    S: { min: 2, max: 12, step: 0.5, unit: 'm per 1000 m' },
  },
  constraints: [
    { rule: 'the water moves at 0.8 to 4 m/s', test: (v) => { let r; try { r = fullPipeSize(v); } catch { return false; } return r.V >= 0.8 && r.V <= 4; } },
  ],

  stem: 'A round concrete drain under a road shoulder must carry {Q} m³/s of rainwater. It falls {S} m in every 1000 m, and its roughness coefficient is n = {n}. For this flow it should run just full, without pressure. Use Manning’s formula.',

  figure: null,
  model: fullPipeSize,
  live: null,

  items: [
    {
      ask: 'Determine the inside diameter that the drain needs.',
      pick: 'D', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveRadius', value: (v, r) => r.D / 2 },
        { name: 'usedRadiusForHydraulicRadius', value: (v, r) => ((4 * v.Q * v.n) / (Math.PI * Math.sqrt(v.S / 1000))) ** 0.375 },
        { name: 'usedHalfRadius', value: (v, r) => r.D * 2 ** 0.25 },
        { name: 'gaveHydraulicRadius', value: (v, r) => r.D / 4 },
        { name: 'usedChezyExponent', value: (v, r) => ((v.Q * v.n * 8) / (Math.PI * Math.sqrt(v.S / 1000))) ** 0.4 },
        { name: 'leftOutPiOverFour', value: (v, r) => ((v.Q * v.n * 4 ** (2 / 3)) / Math.sqrt(v.S / 1000)) ** 0.375 },
        { name: 'halvedTheFlowArea', value: (v, r) => r.D * 2 ** 0.375 },
      ],
    },
  ],

  solution: (v, r) => [
    `For a full pipe, A = πD²/4 and R = D/4.`,
    `Q = (1/n)AR<sup>2/3</sup>S<sup>1/2</sup> = (πD²/4)(D/4)<sup>2/3</sup>√${v.S / 1000}/${v.n}.`,
    `D<sup>8/3</sup> = 4<sup>5/3</sup>(${v.n})(${v.Q})/(π√${v.S / 1000}) = ${g(r.D ** (8 / 3))}.`,
    `D = ${say(r.D)} m. The water moves at ${g(r.V)} m/s. In practice the next larger standard size is used.`,
  ],

  refs: ['Highway drainage: Manning’s formula for a pipe that runs full'],

  // Hand-solved: D^(8/3) = 0.39568; D = 0.706.
  reference_instance: { vars: { Q: 0.6, n: 0.013, S: 4 }, answers: ['0.706'] },

  status: 'verified',
  bank_version: null,
};
