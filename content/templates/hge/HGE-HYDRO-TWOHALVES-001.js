// HGE-HYDRO-TWOHALVES-001 — round tank of two half-spheres bolted together: pressure at the joint, lift of the water on the upper half, pull in a bolt.
// Situation. Original scenario and wording (ROADMAP §3).
import { twoHalves } from '../../../js/models/twoHalves.js';
import { figTwoHalves } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TWOHALVES-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Round tank of two half-spheres bolted together: pressure at the joint, lift of the water on the upper half, pull in a bolt',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 1.6, max: 4, step: 0.2, unit: 'm' },
    h: { min: 1, max: 6, step: 0.5, unit: 'm' },
    G: { min: 3, max: 25, step: 1, unit: 'kN' },
    N: { min: 12, max: 36, step: 4, unit: '' },
  },
  constraints: [
    { rule: 'a shell of a usual weight', test: (v) => v.G >= 1.5 * v.D * v.D && v.G <= 3 * v.D * v.D },
    { rule: 'the lift is larger than the weight', test: (v) => { let r; try { r = twoHalves(v); } catch { return false; } return r.F >= 3 * v.G; } },
  ],

  stem: 'A round steel tank has an inside diameter of {D} m. It consists of two half-spheres that are bolted together at mid-height by {N} equal bolts. The lower half rests on a stand. The tank is full of water, and the water stands {h} m above the top of the tank in a thin open pipe. The upper half weighs {G} kN. The unit weight of water is 9.81 kN/m³.',

  figure: figTwoHalves,
  model: twoHalves,
  live: null,

  items: [
    {
      ask: 'Determine the water pressure at the level of the joint.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'pipeOnly', value: (v, r) => 9.81 * v.h },
        { name: 'bottom', value: (v, r) => 9.81 * (v.h + v.D) },
        { name: 'radiusOnly', value: (v, r) => (9.81 * v.D) / 2 },
        { name: 'halfRadius', value: (v, r) => 9.81 * (v.h + v.D / 4) },
        { name: 'diameterOnly', value: (v, r) => 9.81 * v.D },
        { name: 'oneAndHalf', value: (v, r) => 9.81 * (v.h + 0.75 * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the upward force of the water on the upper half.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noWeight', value: (v, r) => r.p * Math.PI * (v.D / 2) ** 2 },
        { name: 'added', value: (v, r) => r.F + 2 * r.W },
        { name: 'topPressure', value: (v, r) => (9.81 * v.h * Math.PI * v.D * v.D) / 4 },
        { name: 'wholeSphere', value: (v, r) => r.F - r.W },
        { name: 'surface', value: (v, r) => r.p * 2 * Math.PI * (v.D / 2) ** 2 },
        { name: 'waterWeight', value: (v, r) => r.W },
        { name: 'cone', value: (v, r) => r.p * Math.PI * (v.D / 2) ** 2 - r.W / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the pull in one bolt. Neglect any tightening of the bolts beforehand.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noShell', value: (v, r) => r.F / v.N },
        { name: 'shellAdded', value: (v, r) => (r.F + v.G) / v.N },
        { name: 'halfTheBolts', value: (v, r) => 2 * r.T },
        { name: 'noWater', value: (v, r) => (r.F + r.W - v.G) / v.N },
        { name: 'pipeOnly', value: (v, r) => Math.abs((9.81 * v.h * Math.PI * v.D * v.D) / 4 - v.G) / v.N },
        { name: 'surface', value: (v, r) => (r.p * 2 * Math.PI * (v.D / 2) ** 2 - v.G) / v.N },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `The joint is ${v.h} + ${v.D / 2} = ${g(v.h + v.D / 2)} m below the water level. p = 9.81(${g(v.h + v.D / 2)}) = ${say(r.p)} kPa.`,
    `Take the water in the upper half as a free body. The pressure at the joint pushes it up with ${g(r.p)}π(${v.D / 2})² = ${g(r.F + r.W)} kN. Its own weight is 9.81(2/3)π(${v.D / 2})³ = ${g(r.W)} kN. The difference, ${say(r.F)} kN, lifts the shell.`,
    `T = (${g(r.F)} − ${v.G})/${v.N} = ${say(r.T)} kN. In practice the bolts are tightened to more than this, so that the joint stays closed and dry. A thin pipe of water is enough to load the bolts, because only its height counts.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 2 m, 3 m, 10 kN, 12: 39.24; 102.73; 7.727.
  reference_instance: { vars: { D: 2, h: 3, G: 10, N: 12 }, answers: ['39.2', '103', '7.73'] },

  status: 'verified',
  bank_version: null,
};
