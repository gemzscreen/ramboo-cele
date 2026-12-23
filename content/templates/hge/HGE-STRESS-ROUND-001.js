// HGE-STRESS-ROUND-001 — round and ring-shaped loads: stress below the center, depth of influence.
// Situation. Original scenario and wording (ROADMAP §3).
import { roundLoadStress } from '../../../js/models/roundLoadStress.js';
import { figRoundLoad } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-ROUND-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Round and ring-shaped loads: stress below the center, depth of influence',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    q: { min: 80, max: 240, step: 10, unit: 'kPa' },
    R: { min: 3, max: 9, step: 0.5, unit: 'm' },
    z: { min: 2, max: 9, step: 0.5, unit: 'm' },
    Ri: { min: 1, max: 4, step: 0.5, unit: 'm' },
    k: { min: 10, max: 30, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the hole is 25 to 60% of the radius', test: (v) => v.Ri >= 0.25 * v.R && v.Ri <= 0.6 * v.R },
    { rule: 'the depth is 0.5 to 1.6 times the radius', test: (v) => v.z >= 0.5 * v.R && v.z <= 1.6 * v.R },
    { rule: 'the second depth is clearly another one', test: (v) => { let r; try { r = roundLoadStress(v); } catch { return false; } return r.zk >= 1.15 * v.z; } },
  ],

  stem: 'A round storage tank {R} m in radius puts a uniform pressure of {q} kPa on the surface of a deep, uniform soil. On the same site, far enough away that the two loads do not affect each other, a tower stands on a ring-shaped footing with the same outside radius and the same pressure, with a hole {Ri} m in radius. Point A is {z} m below the center of the tank, and point B is just as deep below the center of the ring. At point C, also below the center of the tank, the increase in vertical stress is {k}% of the pressure on the surface. Below the center of a full circle of radius R, at a depth z, the increase in vertical stress is q(1 − 1/[1 + (R/z)²]<sup>1.5</sup>).',

  figure: figRoundLoad,
  model: roundLoadStress,
  live: null,

  items: [
    {
      ask: 'Determine the increase in vertical stress at point A.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutOne', value: (v, r) => v.q - r.s },
        { name: 'usedPowerOne', value: (v, r) => v.q * (1 - 1 / (1 + (v.R / v.z) ** 2)) },
        { name: 'usedDiameter', value: (v, r) => v.q * (1 - (1 + ((2 * v.R) / v.z) ** 2) ** -1.5) },
        { name: 'invertedRatio', value: (v, r) => v.q * (1 - (1 + (v.z / v.R) ** 2) ** -1.5) },
        { name: 'usedTwoToOne', value: (v, r) => (v.q * (2 * v.R) ** 2) / (2 * v.R + v.z) ** 2 },
      ],
    },
    {
      ask: 'Determine the increase in vertical stress at point B.',
      pick: 'sr', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveFullCircle', value: (v, r) => r.s },
        { name: 'gaveHole', value: (v, r) => r.s - r.sr },
        { name: 'usedRingWidth', value: (v, r) => v.q * (1 - (1 + ((v.R - v.Ri) / v.z) ** 2) ** -1.5) },
        { name: 'scaledByArea', value: (v, r) => r.s * (1 - (v.Ri / v.R) ** 2) },
        { name: 'addedHole', value: (v, r) => 2 * r.s - r.sr },
        { name: 'scaledByRadius', value: (v, r) => r.s * (1 - v.Ri / v.R) },
      ],
    },
    {
      ask: 'How deep is point C?',
      pick: 'zk', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedPowerHalf', value: (v, r) => v.R / Math.sqrt((1 - v.k / 100) ** -2 - 1) },
        { name: 'leftOutRoot', value: (v, r) => v.R / ((1 - v.k / 100) ** (-2 / 3) - 1) },
        { name: 'usedShareItself', value: (v, r) => v.R / Math.sqrt((v.k / 100) ** (-2 / 3) - 1) },
        { name: 'usedDiameter', value: (v, r) => 2 * r.zk },
        { name: 'usedTwoToOne', value: (v, r) => 2 * v.R * (Math.sqrt(100 / v.k) - 1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Tank: R/z = ${v.R}/${v.z} = ${g(v.R / v.z)}. Increase: ${v.q}(1 − 1/[1 + ${g(v.R / v.z)}²]<sup>1.5</sup>) = ${say(r.s)} kPa.`,
    `Ring: take the full circle and subtract a circle of the size of the hole. The hole alone would give ${g(r.s - r.sr)} kPa.`,
    `Below the ring: ${g(r.s)} − ${g(r.s - r.sr)} = ${say(r.sr)} kPa.`,
    `Share of ${v.k}%: 1/[1 + (R/z)²]<sup>1.5</sup> = ${g(1 - v.k / 100)}, so (R/z)² = ${g((1 - v.k / 100) ** (-2 / 3) - 1)}.`,
    `z = ${v.R}/√${g((1 - v.k / 100) ** (-2 / 3) - 1)} = ${say(r.zk)} m.`,
  ],

  refs: ['Soil mechanics: Boussinesq stress below a circular load, superposition'],

  // Hand-solved: 150(1 − 0.216) = 117.6; hole 150(1 − 0.576) = 63.6; 54.0; 4/√0.1604 = 9.99.
  reference_instance: { vars: { q: 150, R: 4, z: 3, Ri: 2, k: 20 }, answers: ['118', '54.0', '9.99'] },

  status: 'verified',
  bank_version: null,
};
