// HGE-HYDRO-TROUGHTIES-001 — v-shaped trough held together by ties: push on a side, pull in a tie, largest spacing.
// Situation. Original scenario and wording (ROADMAP §3).
import { troughTies } from '../../../js/models/troughTies.js';
import { figTroughTies } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TROUGHTIES-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'V-shaped trough held together by ties: push on a side, pull in a tie, largest spacing',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 0.6, max: 1.4, step: 0.05, unit: 'm' },
    H: { min: 0.8, max: 1.6, step: 0.05, unit: 'm' },
    a: { min: 40, max: 65, step: 5, unit: '°' },
    s: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    N: { min: 2, max: 10, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the ties are a little above the water', test: (v) => v.H - v.h >= 0.1 && v.H - v.h <= 0.3 },
    { rule: 'the ties are not far from their strength', test: (v) => { let r; try { r = troughTies(v); } catch { return false; } return r.T <= 0.95 * v.N && r.T >= 0.3 * v.N && r.T >= 1 && r.S <= 4; } },
  ],

  stem: 'A long wooden trough that holds water for a concrete mixer has a V-shaped section. Both sides rise at {a}° from the horizontal and are joined at the bottom edge, which rests on the ground and acts as a hinge. Level steel ties connect the two sides at a height of {H} m above the bottom edge. They are {s} m apart along the trough. The water is {h} m deep. Neglect the weight of the sides. The unit weight of water is 9.81 kN/m³.',

  figure: figTroughTies,
  model: troughTies,
  live: null,

  items: [
    {
      ask: 'Determine the force of the water on one side, for each meter of trough.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'levelPart', value: (v, r) => r.F * r.k },
        { name: 'byCosine', value: (v, r) => (9.81 * v.h * v.h) / (2 * Math.cos((v.a * Math.PI) / 180)) },
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'verticalPart', value: (v, r) => r.F * Math.cos((v.a * Math.PI) / 180) },
        { name: 'sineTwice', value: (v, r) => r.F / r.k },
        { name: 'tieHeight', value: (v, r) => (9.81 * v.H * v.H) / (2 * r.k) },
        { name: 'byTangent', value: (v, r) => (9.81 * v.h * v.h) / (2 * Math.tan((v.a * Math.PI) / 180)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the pull in one tie.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'perMeter', value: (v, r) => r.t },
        { name: 'levelPart', value: (v, r) => r.F * r.k * v.s },
        { name: 'armByDepth', value: (v, r) => (r.F * v.h * v.s) / (3 * v.H) },
        { name: 'bothSides', value: (v, r) => 2 * r.T },
        { name: 'tieAtSurface', value: (v, r) => (r.T * v.H) / v.h },
        { name: 'twoThirds', value: (v, r) => 2 * r.T },
        { name: 'halfDepth', value: (v, r) => 1.5 * r.T },
        { name: 'halfOfThePush', value: (v, r) => (r.F * v.s) / 2 },
        { name: 'levelThird', value: (v, r) => (r.F * r.k * v.h * v.s) / (3 * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.04 * r.T,
    },
    {
      ask: 'One tie can safely carry {N} kN. What is the largest spacing of the ties at this water depth, before it is rounded down?',
      pick: 'S', unit: 'm', sig: 3,
      distractors: [
        { name: 'armByDepth', value: (v, r) => r.S / r.k },
        { name: 'levelPart', value: (v, r) => v.N / (r.F * r.k) },
        { name: 'push', value: (v, r) => v.N / r.F },
        { name: 'bothSides', value: (v, r) => r.S / 2 },
        { name: 'tieAtSurface', value: (v, r) => (r.S * v.h) / v.H },
        { name: 'halfDepth', value: (v, r) => r.S / 1.5 },
        { name: 'double', value: (v, r) => 2 * r.S },
        { name: 'sine', value: (v, r) => r.S * r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.S) >= 0.04 * r.S,
    },
  ],

  solution: (v, r) => [
    `The wet length of a side is ${v.h}/sin ${v.a}° = ${g(r.l)} m, and the mean pressure is 9.81(${v.h})/2 = ${g((9.81 * v.h) / 2)} kPa. F = ${g((9.81 * v.h) / 2)}(${g(r.l)}) = ${say(r.F)} kN per meter, at a right angle to the side.`,
    `F acts at one third of the wet length from the bottom edge: ${g(r.l / 3)} m. The tie is level, so its arm about the edge is its height, ${v.H} m. Pull per meter: ${g(r.F)}(${g(r.l / 3)})/${v.H} = ${g(r.t)} kN. One tie takes ${v.s} m: ${say(r.T)} kN.`,
    `s = ${v.N}/${g(r.t)} = ${say(r.S)} m. The pull grows with the cube of the water depth, so a trough that is filled a little higher needs much closer ties.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces'],

  // Hand-solved: 0.9 m, 1.1 m, 50 degrees, 1.5 m, 5 kN: 5.1865; 2.7697; 2.7078.
  reference_instance: { vars: { h: 0.9, H: 1.1, a: 50, s: 1.5, N: 5 }, answers: ['5.19', '2.77', '2.71'] },

  status: 'verified',
  bank_version: null,
};
