// HGE-STRESS-TWOWATERS-001 — clay between two sands with different water levels: total stress, effective stress at the bottom and middle.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoWaters } from '../../../js/models/twoWaters.js';
import { figTwoWaters } from '../../../js/figures/hillsAndPlots.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-TWOWATERS-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Clay between two sands with different water levels: total stress, effective stress at the bottom and middle',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    d: { min: 1, max: 2.5, step: 0.5, unit: 'm' },
    a: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    c: { min: 3, max: 6, step: 0.5, unit: 'm' },
    u: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    g1: { min: 16.5, max: 17.8, step: 0.1, unit: 'kN/m³' },
    g2: { min: 18.6, max: 19.8, step: 0.1, unit: 'kN/m³' },
    g3: { min: 17.2, max: 19.4, step: 0.1, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the lower sand stays full of water under pressure', test: (v) => v.u <= v.a + v.c - 1.5 },
  ],

  stem: 'Sand lies on clay, and the clay lies on a lower sand. The water table in the upper sand is {d} m below the ground, and {a} m of the upper sand are below it. The clay is {c} m thick. Wells of a town have lowered the water in the lower sand for many years. In a standpipe there it now stands {u} m below the water table of the upper sand. The flow of water down through the clay is steady. Unit weights: sand above the water table {g1} kN/m³, sand below it {g2} kN/m³, clay {g3} kN/m³.',

  figure: figTwoWaters,
  model: twoWaters,
  live: null,

  items: [
    {
      ask: 'Determine the total vertical stress at the bottom of the clay.',
      pick: 'T', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'effective', value: (v, r) => r.E },
        { name: 'submerged', value: (v, r) => r.T - 9.81 * (v.a + v.c) },
        { name: 'topOfClay', value: (v, r) => r.top },
        { name: 'waterAdded', value: (v, r) => r.T + 9.81 * v.a },
        { name: 'allWet', value: (v, r) => (v.d + v.a) * v.g2 + v.c * v.g3 + 9.81 * v.d },
        { name: 'middle', value: (v, r) => r.top + (v.c * v.g3) / 2 },
        { name: 'noTopSand', value: (v, r) => v.a * v.g2 + v.c * v.g3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the effective vertical stress at the bottom of the clay.',
      pick: 'E', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'oneWaterTable', value: (v, r) => r.E0 },
        { name: 'levelRaised', value: (v, r) => r.T - 9.81 * (v.a + v.c + v.u) },
        { name: 'total', value: (v, r) => r.T },
        { name: 'clayWaterOnly', value: (v, r) => r.T - 9.81 * v.c },
        { name: 'halfDrop', value: (v, r) => r.T - 9.81 * (v.a + v.c - v.u / 2) },
        { name: 'fromGround', value: (v, r) => r.T - 9.81 * (v.d + v.a + v.c - v.u) },
        { name: 'dropOnly', value: (v, r) => r.T - 9.81 * v.u },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
    {
      ask: 'Determine the effective vertical stress in the middle of the clay.',
      pick: 'M', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noDrop', value: (v, r) => r.M - (9.81 * v.u) / 2 },
        { name: 'fullDrop', value: (v, r) => r.M + (9.81 * v.u) / 2 },
        { name: 'halfOfBottom', value: (v, r) => r.E / 2 },
        { name: 'dropAdded', value: (v, r) => r.M - 9.81 * v.u },
        { name: 'totalThere', value: (v, r) => r.top + (v.c * v.g3) / 2 },
        { name: 'meanOfTotals', value: (v, r) => (r.top + r.E) / 2 },
        { name: 'topOfClay', value: (v, r) => r.top - 9.81 * v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
  ],

  solution: (v, r) => [
    `σ = ${v.d}(${v.g1}) + ${v.a}(${v.g2}) + ${v.c}(${v.g3}) = ${say(r.T)} kPa. The water levels do not change this, as long as the unit weights stay the same.`,
    `The bottom of the clay touches the lower sand, so the pore pressure there is set by the standpipe: u = 9.81(${v.a} + ${v.c} − ${v.u}) = ${g(r.U)} kPa. σ′ = ${g(r.T)} − ${g(r.U)} = ${say(r.E)} kPa. With one common water table it would be ${g(r.E0)} kPa, so pumping has added 9.81(${v.u}) = ${g(9.81 * v.u)} kPa.`,
    `In steady flow the head falls evenly through the clay, by ${v.u / 2} m down to its middle. There σ = ${g(r.top)} + ${v.c / 2}(${v.g3}) = ${g(r.top + (v.c * v.g3) / 2)} kPa and u = 9.81(${v.a} + ${v.c / 2} − ${v.u / 2}) = ${g(9.81 * (v.a + (v.c - v.u) / 2))} kPa, so σ′ = ${say(r.M)} kPa.`,
    `The added effective stress presses the clay together, and the ground sinks. Pumping from deep wells has done this in many cities on clay.`,
  ],

  refs: ['Stresses in soil: effective stress with downward seepage'],

  // Hand-solved: 1, 2, 4, 2 m, 17, 19, 18: 127; 127 - 39.24 = 87.76; 91 - 29.43 = 61.57.
  reference_instance: { vars: { d: 1, a: 2, c: 4, u: 2, g1: 17, g2: 19, g3: 18 }, answers: ['127', '87.8', '61.6'] },

  status: 'verified',
  bank_version: null,
};
