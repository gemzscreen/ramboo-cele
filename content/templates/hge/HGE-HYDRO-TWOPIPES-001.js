// HGE-HYDRO-TWOPIPES-001 — mercury gauge between a water pipe and an oil pipe: difference of pressure, pressure, reading after a rise.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoPipeGauge } from '../../../js/models/twoPipeGauge.js';
import { figTwoPipeGauge } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TWOPIPES-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Mercury gauge between a water pipe and an oil pipe: difference of pressure, pressure, reading after a rise',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: 0.5, max: 0.9, step: 0.05, unit: 'm' },
    z: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    h: { min: 0.15, max: 0.4, step: 0.05, unit: 'm' },
    s: { min: 0.8, max: 0.9, step: 0.02, unit: '' },
    pB: { min: 80, max: 240, step: 10, unit: 'kPa' },
    dp: { min: 10, max: 30, step: 2, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the tube is long enough on both sides', test: (v) => v.a + v.z - v.h >= 0.4 },
  ],

  stem: 'A U-tube with mercury (specific gravity 13.6) joins two pipes. Pipe A carries water. Pipe B carries oil with a specific gravity of {s}, and its center is {z} m higher than the center of A. On the side of A the mercury surface is {a} m below the center of A. On the side of B the mercury stands {h} m higher than on the side of A. The tube has the same bore everywhere.',

  figure: figTwoPipeGauge,
  model: twoPipeGauge,
  live: null,

  items: [
    {
      ask: 'By how much is the pressure in A higher than in B?',
      pick: 'd', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutColumns', value: (v, r) => 9.81 * 13.6 * v.h },
        { name: 'leftOutOil', value: (v, r) => 9.81 * (13.6 * v.h - v.a) },
        { name: 'leftOutWater', value: (v, r) => 9.81 * (13.6 * v.h + v.s * (v.a + v.z - v.h)) },
        { name: 'usedNetMercury', value: (v, r) => 9.81 * 12.6 * v.h },
        { name: 'usedOilToA', value: (v, r) => 9.81 * (13.6 * v.h + v.s * (v.a - v.h) - v.a) },
        { name: 'addedWater', value: (v, r) => 9.81 * (13.6 * v.h + v.s * (v.a + v.z - v.h) + v.a) },
        { name: 'usedWaterForOil', value: (v, r) => 9.81 * (12.6 * v.h + v.z) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'The gauge pressure in B is {pB} kPa. Determine the gauge pressure in A.',
      pick: 'pA', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'subtracted', value: (v, r) => Math.abs(v.pB - r.d) },
        { name: 'gaveB', value: (v, r) => v.pB },
        { name: 'leftOutColumns', value: (v, r) => v.pB + 9.81 * 13.6 * v.h },
        { name: 'addedAir', value: (v, r) => r.pA + 101.3 },
        { name: 'halvedDifference', value: (v, r) => v.pB + r.d / 2 },
        { name: 'addedWater', value: (v, r) => r.pA + 9.81 * v.a },
        { name: 'doubledDifference', value: (v, r) => v.pB + 2 * r.d },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.pA) >= 0.03 * r.pA,
    },
    {
      ask: 'The pressure in A then rises by {dp} kPa and the pressure in B stays. Determine the new difference of the mercury levels.',
      pick: 'h2', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedMercuryAlone', value: (v, r) => v.h + v.dp / (9.81 * 13.6) },
        { name: 'movedOneSide', value: (v, r) => v.h + r.x },
        { name: 'movedTwice', value: (v, r) => v.h + 4 * r.x },
        { name: 'gaveChange', value: (v, r) => 2 * r.x },
        { name: 'gaveTravel', value: (v, r) => r.x },
        { name: 'fellInstead', value: (v, r) => Math.abs(v.h - 2 * r.x) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h2) >= 0.02 * r.h2,
    },
  ],

  solution: (v, r) => [
    `Go from A to B: down ${v.a} m of water, up ${v.h} m of mercury, then up ${v.a} + ${v.z} − ${v.h} = ${g(v.a + v.z - v.h)} m of oil. p<sub>A</sub> − p<sub>B</sub> = 9.81[13.6(${v.h}) + ${v.s}(${g(v.a + v.z - v.h)}) − ${v.a}] = ${say(r.d)} kPa.`,
    `p<sub>A</sub> = ${v.pB} + ${g(r.d)} = ${say(r.pA)} kPa.`,
    `The mercury falls x on the side of A and rises x on the side of B. The water column grows by x, the mercury column by 2x, and the oil column gets shorter by x: 9.81(27.2 − 1 − ${v.s})x = ${v.dp}, so x = ${g(r.x)} m. New reading: ${v.h} + 2(${g(r.x)}) = ${say(r.h2)} m.`,
  ],

  refs: ['Hydrostatics: differential manometers'],

  // Hand-solved: 34.6; 134.6; 0.411.
  reference_instance: { vars: { a: 0.6, z: 0.5, h: 0.25, s: 0.84, pB: 100, dp: 20 }, answers: ['34.5', '134', '0.411'] },

  status: 'verified',
  bank_version: null,
};
