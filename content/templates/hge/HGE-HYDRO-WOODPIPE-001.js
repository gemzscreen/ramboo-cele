// HGE-HYDRO-WOODPIPE-001 — pipe of wooden boards with steel hoops: pressure, pull across the wall, spacing of the hoops.
// Situation. Original scenario and wording (ROADMAP §3).
import { woodPipe } from '../../../js/models/woodPipe.js';
import { figWoodPipe } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-WOODPIPE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Pipe of wooden boards with steel hoops: pressure, pull across the wall, spacing of the hoops',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 600, max: 2000, step: 50, unit: 'mm' },
    d: { min: 10, max: 25, step: 1, unit: 'mm' },
    h: { min: 8, max: 45, step: 1, unit: 'm' },
    f: { min: 90, max: 130, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'hoops at a usual spacing', test: (v) => { let r; try { r = woodPipe(v); } catch { return false; } return r.s >= 60 && r.s <= 300; } },
  ],

  stem: 'An old water line consists of a pipe of wooden boards with an inside diameter of {D} mm. The boards only lie side by side, so round steel hoops around the pipe carry all of the ring tension. Each hoop is made of round steel bar with a diameter of {d} mm and may be stressed to {f} MPa. The water level of the reservoir is {h} m above the axis of the pipe, and the water is at rest. The unit weight of water is 9.81 kN/m³. Take the pressure as uniform in the section.',

  figure: figWoodPipe,
  model: woodPipe,
  live: null,

  items: [
    {
      ask: 'Determine the water pressure in the pipe.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'mercury', value: (v, r) => 13.6 * r.p },
        { name: 'withDiameter', value: (v, r) => 9.81 * (v.h + v.D / 1000) },
        { name: 'density', value: (v, r) => v.h },
        { name: 'absolute', value: (v, r) => r.p + 101.3 },
        { name: 'half', value: (v, r) => r.p / 2 },
        { name: 'lessDiameter', value: (v, r) => 9.81 * (v.h - v.D / 1000) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.02 * r.p,
    },
    {
      ask: 'Determine the ring tension that the hoops carry on one side of the pipe for each meter of its length.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'bothSides', value: (v, r) => 2 * r.T },
        { name: 'longitudinal', value: (v, r) => r.T / 2 },
        { name: 'halfCircle', value: (v, r) => (r.p * Math.PI * v.D) / 2000 },
        { name: 'fullCircle', value: (v, r) => (r.p * Math.PI * v.D) / 1000 },
        { name: 'area', value: (v, r) => (r.p * Math.PI * (v.D / 1000) ** 2) / 4 },
        { name: 'radiusSquared', value: (v, r) => r.p * (v.D / 2000) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the largest spacing of the hoops.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'oneSide', value: (v, r) => r.s / 2 },
        { name: 'bothSides', value: (v, r) => 2 * r.s },
        { name: 'fourTimes', value: (v, r) => 4 * r.s },
        { name: 'halfCircle', value: (v, r) => (2 * r.s) / Math.PI },
        { name: 'noPi', value: (v, r) => (v.f * v.d * v.d) / (4 * r.T) },
        { name: 'square', value: (v, r) => (v.f * v.d * v.d) / r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `p = 9.81(${v.h}) = ${say(r.p)} kPa.`,
    `Cut the pipe along a diameter. The pressure pushes the two halves apart with ${g(r.p)}(${v.D / 1000}) = ${g(2 * r.T)} kN for each meter. The hoops are cut on two sides, so one side carries ${say(r.T)} kN.`,
    `One hoop may carry ${v.f}(π/4)(${v.d})² = ${g(v.f * r.A)} N on each side. s = ${g((v.f * r.A) / 1000)}/${g(r.T)} = ${g(r.s / 1000)} m = ${say(r.s)} mm. Where the pipe lies higher, the head is smaller and the hoops can be farther apart.`,
  ],

  refs: ['Hydrostatics: ring tension in pipes, hoops'],

  // Hand-solved: 1000 mm, 12 mm, 20 m, 100 MPa: 196.2; 98.1; 115.29.
  reference_instance: { vars: { D: 1000, d: 12, h: 20, f: 100 }, answers: ['196', '98.1', '115'] },

  status: 'verified',
  bank_version: null,
};
