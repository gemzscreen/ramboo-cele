// HGE-STRESS-POINT-001 — point load on the ground (Boussinesq): stress increase below, to the side, and depth for a given stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { pointLoadStress } from '../../../js/models/pointLoadStress.js';
import { figPointLoadStress } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-STRESS-POINT-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Point load on the ground (Boussinesq): stress increase below, to the side, and depth for a given stress',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 400, max: 2000, step: 50, unit: 'kN' },
    z: { min: 2, max: 5, step: 0.5, unit: 'm' },
    r: { min: 1, max: 4, step: 0.5, unit: 'm' },
    p: { min: 8, max: 30, step: 1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the side point is off the load by 0.4 to 1.2 times the depth', test: (v) => v.r / v.z >= 0.4 && v.r / v.z <= 1.2 },
    { rule: 'the stress below the load is well above the target', test: (v) => pointLoadStress(v).below >= 1.25 * v.p },
    { rule: 'stress at the side point at least 3 kPa', test: (v) => pointLoadStress(v).aside >= 3 },
  ],

  stem: 'A single column puts a vertical load of {Q} kN on the surface of a deep, uniform soil. Treat it as a point load. Point A is {z} m deep, right below the load. Point B is at the same depth as A, at a horizontal distance of {r} m from it. Point C is also right below the load, at the depth where the increase in vertical stress is {p} kPa. Use the Boussinesq solution.',

  figure: figPointLoadStress,
  model: pointLoadStress,
  live: null,

  items: [
    {
      ask: 'Determine the increase in vertical stress at point A.',
      pick: 'below', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutTheFactorThree', value: (v, r) => r.below / 3 },
        { name: 'usedLoadOverDepthSquared', value: (v, r) => v.Q / v.z ** 2 },
        { name: 'usedPiInsteadOfTwoPi', value: (v, r) => 2 * r.below },
        { name: 'spreadTwoToOneWithNoWidth', value: (v, r) => v.Q / (Math.PI * v.z ** 2) },
        { name: 'usedDepthOnce', value: (v, r) => (3 * v.Q) / (2 * Math.PI * v.z) },
      ],
    },
    {
      ask: 'Determine the increase in vertical stress at point B.',
      pick: 'aside', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedPowerThreeHalves', value: (v, r) => r.below / (1 + (v.r / v.z) ** 2) ** 1.5 },
        { name: 'usedPowerTwo', value: (v, r) => r.below / (1 + (v.r / v.z) ** 2) ** 2 },
        { name: 'usedSlantDistanceOnly', value: (v, r) => r.below / (1 + (v.r / v.z) ** 2) },
        { name: 'leftOutTheFactorThree', value: (v, r) => r.aside / 3 },
        { name: 'gaveStressAtPointA', value: (v, r) => r.below },
      ],
    },
    {
      ask: 'Determine the depth of point C.',
      pick: 'zp', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedLoadOverDepthSquared', value: (v, r) => Math.sqrt(v.Q / v.p) },
        { name: 'leftOutTheFactorThree', value: (v, r) => r.zp / Math.sqrt(3) },
        { name: 'scaledDepthInDirectProportion', value: (v, r) => (v.z * r.below) / v.p },
        { name: 'usedPiInsteadOfTwoPi', value: (v, r) => r.zp * Math.SQRT2 },
        { name: 'scaledFromPointB', value: (v, r) => v.z * Math.sqrt(r.aside / v.p) },
      ],
    },
  ],

  solution: (v, r) => [
    `Right below the load: Δσ<sub>z</sub> = 3Q/(2πz²) = 3(${v.Q})/[2π(${v.z})²] = ${f(r.below)} kPa.`,
    `Off to the side the stress is divided by [1 + (r/z)²]<sup>5/2</sup> = [1 + (${v.r}/${v.z})²]<sup>5/2</sup> = ${g(r.below / r.aside)}. At B: ${g(r.below)}/${g(r.below / r.aside)} = ${f(r.aside)} kPa.`,
    `At C, right below the load, the increase is ${v.p} kPa: z² = 3Q/(2πp) = 3(${v.Q})/[2π(${v.p})] = ${g(r.zp ** 2)} m², so z = ${f(r.zp)} m.`,
  ],

  refs: ['Boussinesq: Δσz = 3Q/(2πz²) · 1/[1 + (r/z)²]^(5/2) for a point load on an elastic half-space'],

  // Hand-solved: A: 3600/(18π) = 63.662; B: 63.662/1.25^2.5 = 63.662/1.74693 = 36.442; C: z = √(3600/(40π)) = 5.3524.
  reference_instance: { vars: { Q: 1200, z: 3, r: 1.5, p: 20 }, answers: ['63.7', '36.4', '5.35'] },

  status: 'verified',
  bank_version: null,
};
