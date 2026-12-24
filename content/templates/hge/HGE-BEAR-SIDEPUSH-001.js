// HGE-BEAR-SIDEPUSH-001 — short pile pushed sideways in sand: ultimate push, depth and size of the largest moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { shortPile } from '../../../js/models/shortPile.js';
import { figShortPile } from '../../../js/figures/pilesAndBerms.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-SIDEPUSH-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Short pile pushed sideways in sand: ultimate push, depth and size of the largest moment',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    L: { min: 2.5, max: 5, step: 0.25, unit: 'm' },
    e: { min: 1, max: 4, step: 0.25, unit: 'm' },
    g: { min: 15.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    q: { min: 29, max: 38, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'a short pile', test: (v) => v.L <= 7 * v.D && v.L >= 4 * v.D },
    { rule: 'the push is above the ground', test: (v) => v.e >= 0.4 * v.L },
  ],

  stem: 'A short, stiff pile with a diameter of {D} m carries a road sign. It stands {L} m deep in dry sand with a unit weight of {g} kN/m³ and a friction angle of {q}°. The wind acts on it as a single force {e} m above the ground, and its head is free to turn. By the method of Broms, the sand can push back with a pressure of 3K<sub>p</sub>γz on the width of the pile at a depth z, and at failure the pile turns about its toe, where a single force holds it.',

  figure: figShortPile,
  model: shortPile,
  live: null,

  items: [
    {
      ask: 'Determine the push that makes the sand fail.',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'rankineOnly', value: (v, r) => r.H / 3 },
        { name: 'noHeight', value: (v, r) => (v.g * v.D * v.L ** 2 * r.Kp) / 2 },
        { name: 'activeCoefficient', value: (v, r) => r.H / r.Kp ** 2 },
        { name: 'noKp', value: (v, r) => r.H / r.Kp },
        { name: 'sumOfForces', value: (v, r) => 1.5 * v.g * v.D * v.L ** 2 * r.Kp },
        { name: 'thirdArm', value: (v, r) => (v.g * v.D * v.L ** 3 * r.Kp) / (v.e + v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'At this push, how far below the ground is the largest bending moment in the pile?',
      pick: 'f', unit: 'm', sig: 3,
      distractors: [
        { name: 'thirdOfDepth', value: (v, r) => v.L / 3 },
        { name: 'twoThirds', value: (v, r) => (2 * v.L) / 3 },
        { name: 'rankineOnly', value: (v, r) => Math.sqrt(3) * r.f },
        { name: 'halfDepth', value: (v, r) => v.L / 2 },
        { name: 'leftOutHalf', value: (v, r) => r.f / Math.SQRT2 },
        { name: 'noKp', value: (v, r) => r.f * Math.sqrt(r.Kp) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'How large is this bending moment?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'atGround', value: (v, r) => r.H * v.e },
        { name: 'fullArm', value: (v, r) => r.H * (v.e + r.f) },
        { name: 'thirdArm', value: (v, r) => r.H * (v.e + r.f / 3) },
        { name: 'toe', value: (v, r) => r.H * (v.e + v.L) },
        { name: 'wrongSign', value: (v, r) => r.H * (v.e + (4 * r.f) / 3) },
        { name: 'buriedOnly', value: (v, r) => (2 * r.H * r.f) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.025 * r.M,
    },
  ],

  solution: (v, r) => [
    `K<sub>p</sub> = tan²(45° + ${v.q / 2}°) = ${g(r.Kp)}. The soil pushes with 3K<sub>p</sub>γLD = ${g(3 * r.Kp * v.g * v.L * v.D)} kN/m at the toe and zero at the ground, ${g(1.5 * r.Kp * v.g * v.L ** 2 * v.D)} kN in all, L/3 above the toe. Moments about the toe: H(${v.e} + ${v.L}) = ${g(1.5 * r.Kp * v.g * v.L ** 2 * v.D)}(${g(v.L / 3)}), so H = ${say(r.H)} kN. In design it is divided by a safety factor.`,
    `The moment is largest where the shear is zero: H = 1.5K<sub>p</sub>γDf². f = √[${g(r.H)}/(1.5 × ${g(r.Kp)} × ${v.g} × ${v.D})] = ${say(r.f)} m.`,
    `Above this depth the soil force equals H and acts f/3 above it. M = H(e + f) − Hf/3 = H(e + 2f/3) = ${g(r.H)}(${v.e} + ${g((2 * r.f) / 3)}) = ${say(r.M)} kN·m.`,
  ],

  refs: ['Foundation engineering: laterally loaded short piles (Broms)'],

  // Hand-solved: Kp = 3; 16(0.6)(27)(3)/(2 x 5) = 77.76; f = sqrt(77.76/43.2) = 1.34164; 77.76(2 + 0.894427).
  reference_instance: { vars: { D: 0.6, L: 3, e: 2, g: 16, q: 30 }, answers: ['77.8', '1.34', '225'] },

  status: 'verified',
  bank_version: null,
};
