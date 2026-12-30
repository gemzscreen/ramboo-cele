// HGE-STRESS-LAYEREDPOINT-001 — point load on clay with sand seams (Westergaard): stress below, stress to the side, Boussinesq value.
// Situation. Original scenario and wording (ROADMAP §3).
import { westergaardPoint } from '../../../js/models/westergaardPoint.js';
import { figLayeredPoint } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-LAYEREDPOINT-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Point load on clay with sand seams (Westergaard): stress below, stress to the side, Boussinesq value',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 300, max: 2500, step: 50, unit: 'kN' },
    z: { min: 2, max: 6, step: 0.5, unit: 'm' },
    r: { min: 1, max: 5, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'point B is not too far', test: (v) => v.r / v.z >= 0.3 && v.r / v.z <= 1.2 },
    { rule: 'the stress matters', test: (v) => { let r; try { r = westergaardPoint(v); } catch { return false; } return r.b >= 2; } },
  ],

  stem: 'A column footing brings {Q:comma} kN to the ground and is small enough to be taken as a point load at the surface. The ground is clay with many thin level seams of sand that keep it from spreading sideways. For such ground, Westergaard’s formula with a Poisson’s ratio of zero gives Δσ = Q/(πz²) × 1/[1 + 2(r/z)²]<sup>1.5</sup>. Points A and B are both {z} m deep. A is straight below the load, and B is {r} m to the side of A.',

  figure: figLayeredPoint,
  model: westergaardPoint,
  live: null,

  items: [
    {
      ask: 'Determine the increase in vertical stress at A.',
      pick: 'a', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'boussinesq', value: (v, r) => r.A },
        { name: 'twoPi', value: (v, r) => r.a / 2 },
        { name: 'depthNotSquared', value: (v, r) => v.Q / (Math.PI * v.z) },
        { name: 'noPi', value: (v, r) => v.Q / (v.z * v.z) },
        { name: 'pointB', value: (v, r) => r.b },
        { name: 'squareRoot', value: (v, r) => r.a / Math.sqrt(2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'Determine the increase in vertical stress at B.',
      pick: 'b', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noTwo', value: (v, r) => r.a / (1 + r.k ** 2) ** 1.5 },
        { name: 'noPower', value: (v, r) => r.a / (1 + 2 * r.k ** 2) },
        { name: 'powerFive', value: (v, r) => r.a / (1 + 2 * r.k ** 2) ** 2.5 },
        { name: 'ratioNotSquared', value: (v, r) => r.a / (1 + 2 * r.k) ** 1.5 },
        { name: 'boussinesq', value: (v, r) => r.B },
        { name: 'turned', value: (v, r) => r.a / (1 + 2 / r.k ** 2) ** 1.5 },
        { name: 'half', value: (v, r) => r.b / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
    {
      ask: 'If the ground were uniform, with the same stiffness in all directions, what would Boussinesq’s formula give at B?',
      pick: 'B', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'westergaard', value: (v, r) => r.b },
        { name: 'belowLoad', value: (v, r) => r.A },
        { name: 'powerThreeHalves', value: (v, r) => r.A / (1 + r.k ** 2) ** 1.5 },
        { name: 'noPower', value: (v, r) => r.A / (1 + r.k ** 2) },
        { name: 'noThree', value: (v, r) => r.B / 3 },
        { name: 'twoLeft', value: (v, r) => r.A / (1 + 2 * r.k ** 2) ** 2.5 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
  ],

  solution: (v, r) => [
    `At A, r = 0 and the second factor is 1. Δσ = ${v.Q}/[π(${v.z})²] = ${say(r.a)} kPa.`,
    `r/z = ${v.r}/${v.z} = ${g(r.k)}. Δσ = ${g(r.a)}/[1 + 2(${g(r.k)})²]<sup>1.5</sup> = ${g(r.a)}/${g((1 + 2 * r.k ** 2) ** 1.5)} = ${say(r.b)} kPa.`,
    `Δσ = 3Q/(2πz²) × 1/[1 + (r/z)²]<sup>2.5</sup> = ${g(r.A)}/${g((1 + r.k ** 2) ** 2.5)} = ${say(r.B)} kPa. Near the load Boussinesq gives the larger stress, so it is on the safe side when it is not certain that the ground is layered.`,
  ],

  refs: ['Soil mechanics: Westergaard and Boussinesq, point load'],

  // Hand-solved: 900 kN, 3 m, 1.5 m: 900/(9 pi) = 31.8310; /1.5^1.5 = 17.3267; 47.7465/1.25^2.5 = 27.3313.
  reference_instance: { vars: { Q: 900, z: 3, r: 1.5 }, answers: ['31.8', '17.3', '27.3'] },

  status: 'verified',
  bank_version: null,
};
