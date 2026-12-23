// MSTE-HWY-GUTTER-001 — spread of rainwater on a road beside its curb.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gutterSpread } from '../../../js/models/gutterSpread.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-GUTTER-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Spread of rainwater on a road beside its curb',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 15, max: 60, step: 5, unit: 'L/s' },
    n: { min: 0.013, max: 0.016, step: 0.001, unit: '' },
    Sx: { min: 2, max: 3, step: 0.5, unit: '%' },
    S: { min: 0.5, max: 3, step: 0.5, unit: '%' },
  },
  constraints: [
    { rule: 'the spread is 1.2 to 3.5 m', test: (v) => { let r; try { r = gutterSpread(v); } catch { return false; } return r.T >= 1.2 && r.T <= 3.5; } },
  ],

  stem: 'Rain falling on a road runs to its curb and along it as a shallow triangular stream. The pavement slopes {Sx}% toward the curb and {S}% along the road, and n = {n}. The flow is Q = (0.376/n)S<sub>x</sub><sup>5/3</sup>S<sup>1/2</sup>T<sup>8/3</sup>, with Q in m³/s, the slopes as decimals and T, the width of the stream, in meters.',

  figure: null,
  model: gutterSpread,
  live: null,

  items: [
    {
      ask: 'How far from the curb does the water reach when the flow is {Q} L/s?',
      pick: 'T', unit: 'm', sig: 3,
      distractors: [
        { name: 'swappedSlopes', value: (v, r) => (((v.Q / 1000) * v.n) / (0.376 * (v.S / 100) ** (5 / 3) * Math.sqrt(v.Sx / 100))) ** 0.375 },
        { name: 'tookSquareRoot', value: (v, r) => Math.sqrt(r.X) },
        { name: 'leftOutPower', value: (v, r) => r.X },
        { name: 'usedOneMoreFactor', value: (v, r) => r.T * 2 ** 0.375 },
        { name: 'usedPowerTwoThirds', value: (v, r) => r.X ** (2 / 3) },
        { name: 'leftOutRootOfSlope', value: (v, r) => r.T * (v.S / 100) ** (-0.1875) },
      ],
    },
  ],

  solution: (v, r) => [
    `T<sup>8/3</sup> = Qn/(0.376S<sub>x</sub><sup>5/3</sup>S<sup>1/2</sup>).`,
    `S<sub>x</sub><sup>5/3</sup> = ${v.Sx / 100}<sup>5/3</sup> = ${g((v.Sx / 100) ** (5 / 3))} and S<sup>1/2</sup> = √${v.S / 100} = ${g(Math.sqrt(v.S / 100))}.`,
    `T<sup>8/3</sup> = ${v.Q / 1000}(${v.n})/[0.376(${g((v.Sx / 100) ** (5 / 3))})(${g(Math.sqrt(v.S / 100))})] = ${g(r.X)}.`,
    `T = ${g(r.X)}<sup>3/8</sup> = ${say(r.T)} m. The water at the curb is ${g(r.y)} mm deep.`,
  ],

  refs: ['Highway drainage: flow in a triangular gutter (modified Manning equation)'],

  // Hand-solved: 0.000375/(0.376 × 0.0014736 × 0.1) = 6.768; ^0.375 = 2.048.
  reference_instance: { vars: { Q: 25, n: 0.015, Sx: 2, S: 1 }, answers: ['2.05'] },

  status: 'verified',
  bank_version: null,
};
