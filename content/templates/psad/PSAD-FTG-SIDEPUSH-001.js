// PSAD-FTG-SIDEPUSH-001 — footing of a frame pushed sideways at ground level: safety against sliding, largest pressure, pull of a tie.
// Situation. Original scenario and wording (ROADMAP §3).
import { sidePushFooting } from '../../../js/models/sidePushFooting.js';
import { figSidePush } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-SIDEPUSH-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Footing of a frame pushed sideways at ground level: safety against sliding, largest pressure, pull of a tie',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 250, max: 800, step: 10, unit: 'kN' },
    H: { min: 50, max: 220, step: 5, unit: 'kN' },
    B: { min: 2, max: 3.4, step: 0.1, unit: 'm' },
    D: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    u: { min: 0.35, max: 0.55, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'sliding is the danger', test: (v) => { let r; try { r = sidePushFooting(v); } catch { return false; } return r.S >= 1.05 && r.S <= 1.85; } },
    { rule: 'all of the footing presses', test: (v) => { let r; try { r = sidePushFooting(v); } catch { return false; } return r.x <= 0.92 * (v.B / 6); } },
    { rule: 'a pressure that good soil can take', test: (v) => { let r; try { r = sidePushFooting(v); } catch { return false; } return r.q <= 320; } },
  ],

  stem: 'The foot of a steel frame brings a vertical load of {P} kN and a horizontal push of {H} kN to a square footing, both at the center and at ground level. The footing is {B} m by {B} m, and its bottom is {D} m below the ground. Take 22 kN/m³ for the footing and the soil on it together. The friction factor between footing and soil is {u}. Neglect the soil at the sides.',

  figure: figSidePush,
  model: sidePushFooting,
  live: null,

  items: [
    {
      ask: 'What is the factor of safety against sliding?',
      pick: 'S', unit: '', sig: 3,
      distractors: [
        { name: 'weightLeftOut', value: (v, r) => (v.u * v.P) / v.H },
        { name: 'inverted', value: (v, r) => 1 / r.S },
        { name: 'noFriction', value: (v, r) => r.N / v.H },
        { name: 'halfWeight', value: (v, r) => (v.u * (r.N - r.G / 2)) / v.H },
        { name: 'weightTwice', value: (v, r) => (v.u * (r.N + r.G)) / v.H },
        { name: 'loadOverPush', value: (v, r) => v.P / v.H },
        { name: 'onePlus', value: (v, r) => 1 + 1 / r.S },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.03 * r.S,
    },
    {
      ask: 'What is the largest pressure under the footing?',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noMoment', value: (v, r) => r.N / (v.B * v.B) },
        { name: 'smallest', value: (v, r) => r.N / (v.B * v.B) - (6 * v.H * v.D) / v.B ** 3 },
        { name: 'weightLeftOut', value: (v, r) => v.P / (v.B * v.B) + (6 * v.H * v.D) / v.B ** 3 },
        { name: 'twiceTheMoment', value: (v, r) => r.N / (v.B * v.B) + (12 * v.H * v.D) / v.B ** 3 },
        { name: 'halfTheMoment', value: (v, r) => r.N / (v.B * v.B) + (3 * v.H * v.D) / v.B ** 3 },
        { name: 'momentOnly', value: (v, r) => (6 * v.H * v.D) / v.B ** 3 },
        { name: 'halfDepth', value: (v, r) => (2 * r.N) / (v.B * v.B) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'A steel tie at ground level joins this footing to the one under the other foot of the frame, which is pushed the other way. The tie takes a part of the push, and friction must hold the rest with a safety factor of 2. What pull must the tie take?',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'allOfThePush', value: (v, r) => v.H },
        { name: 'noFactor', value: (v, r) => Math.abs(v.H - v.u * r.N) },
        { name: 'weightLeftOut', value: (v, r) => v.H - (v.u * v.P) / 2 },
        { name: 'halfPush', value: (v, r) => v.H / 2 },
        { name: 'factorOnPush', value: (v, r) => 2 * v.H - v.u * r.N },
        { name: 'friction', value: (v, r) => (v.u * r.N) / 2 },
        { name: 'oneAndHalf', value: (v, r) => v.H - (v.u * r.N) / 1.5 },
        { name: 'halfOfTie', value: (v, r) => r.T / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `Footing and soil weigh 22(${v.B})²(${v.D}) = ${g(r.G)} kN, so N = ${g(r.N)} kN. Safety: μN/H = ${v.u}(${g(r.N)})/${v.H} = ${say(r.S)}. ${r.S < 1.5 ? 'It is below the usual 1.5.' : 'The usual requirement is 1.5.'}`,
    `The push acts ${v.D} m above the bottom: M = ${v.H}(${v.D}) = ${g(v.H * v.D)} kN·m, and e = M/N = ${g(r.x)} m, less than B/6 = ${g(v.B / 6)} m. q = N/B² + 6M/B³ = ${g(r.N / (v.B * v.B))} + ${g((6 * v.H * v.D) / v.B ** 3)} = ${say(r.q)} kPa.`,
    `With the tie, friction must hold twice the rest of the push: μN = 2(H − T). T = ${v.H} − ${g(v.u * r.N)}/2 = ${say(r.T)} kN. Many designers let the tie take the whole push of ${v.H} kN, because even a small slide of the footings bends the frame. A tie also lowers the largest pressure.`,
  ],

  refs: ['Footings: sliding and eccentric load'],

  // Hand-solved: 88 kN, 488 kN; 219.6/140 = 1.568571; 122 + 105 = 227; 140 - 109.8 = 30.2.
  reference_instance: { vars: { P: 400, H: 140, B: 2, D: 1, u: 0.45 }, answers: ['1.57', '227', '30.2'] },

  status: 'verified',
  bank_version: null,
};
