// HGE-HYDRO-TANKRODS-001 — long tank held together by two rows of rods: push of the water, pull in a lower rod, diameter of the rod.
// Situation. Original scenario and wording (ROADMAP §3).
import { tankRods } from '../../../js/models/tankRods.js';
import { figTankRods } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TANKRODS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Long tank held together by two rows of rods: push of the water, pull in a lower rod, diameter of the rod',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 2, max: 4.5, step: 0.25, unit: 'm' },
    l: { min: 0.25, max: 1, step: 0.05, unit: 'm' },
    u: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    s: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    f: { min: 100, max: 150, step: 10, unit: 'MPa' },
  },
  constraints: [
    { rule: 'both rows are pulled', test: (v) => v.l >= 0.1 * v.H && v.l <= 0.26 * v.H },
    { rule: 'the upper rods are near the top', test: (v) => v.u >= 0.65 * v.H && v.u <= 0.92 * v.H },
  ],

  stem: 'A long open tank is full of water, {H} m deep. Its two upright side walls are not fixed to the floor. They are held only by two rows of horizontal steel rods that run from wall to wall, {l} m and {u} m above the floor. In each row the rods are {s} m apart. The allowed stress of the steel is {f} MPa. The unit weight of water is 9.81 kN/m³.',

  figure: figTankRods,
  model: tankRods,
  live: null,

  items: [
    {
      ask: 'Determine the push of the water on {s} m of one wall, which is held by one upper and one lower rod.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noHalf', value: (v, r) => 2 * r.F },
        { name: 'oneMeter', value: (v, r) => r.F / v.s },
        { name: 'bothWalls', value: (v, r) => 4 * r.F },
        { name: 'noWidthSquared', value: (v, r) => (9.81 * v.H * v.s) / 2 },
        { name: 'third', value: (v, r) => (9.81 * v.H ** 2 * v.s) / 3 },
        { name: 'toUpperRod', value: (v, r) => (9.81 * v.u ** 2 * v.s) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the pull in one of the lower rods.',
      pick: 'A', unit: 'kN', sig: 3,
      distractors: [
        { name: 'upperRod', value: (v, r) => r.B },
        { name: 'half', value: (v, r) => r.F / 2 },
        { name: 'twoThirds', value: (v, r) => (2 * r.F) / 3 },
        { name: 'bothWalls', value: (v, r) => 2 * r.A },
        { name: 'all', value: (v, r) => r.F },
        { name: 'fromFloor', value: (v, r) => r.F * (1 - v.H / 3 / v.u) },
        { name: 'midDepth', value: (v, r) => Math.abs((r.F * (v.u - v.H / 2)) / (v.u - v.l)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.A) >= 0.03 * r.A,
    },
    {
      ask: 'Determine the diameter of a lower rod that is just enough for this pull.',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noQuarter', value: (v, r) => r.d / 2 },
        { name: 'noPi', value: (v, r) => Math.sqrt((4000 * r.A) / v.f) },
        { name: 'square', value: (v, r) => Math.sqrt((1000 * r.A) / v.f) },
        { name: 'upperRod', value: (v, r) => Math.sqrt((4000 * r.B) / (Math.PI * v.f)) },
        { name: 'bothWalls', value: (v, r) => r.d * Math.SQRT2 },
        { name: 'allPush', value: (v, r) => Math.sqrt((4000 * r.F) / (Math.PI * v.f)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.02 * r.d,
    },
  ],

  solution: (v, r) => [
    `F = 9.81(${v.H})²(${v.s})/2 = ${say(r.F)} kN. It acts ${v.H}/3 = ${g(v.H / 3)} m above the floor.`,
    `Moments about the upper rods: A(${v.u} − ${v.l}) = ${g(r.F)}(${v.u} − ${g(v.H / 3)}), so A = ${say(r.A)} kN. The upper rod takes the rest, ${g(r.B)} kN. The other wall pulls at the other end of the same rod. That is the support of the rod and does not double its pull.`,
    `Area ${g(1000 * r.A)}/${v.f} = ${g((1000 * r.A) / v.f)} mm², d = √(4A/π) = ${say(r.d)} mm. Rods in water rust, so a thicker rod is chosen.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces, tie rods'],

  // Hand-solved: 3 m, 0.5 and 2.5 m, 2 m, 120 MPa: 88.29; 66.22; 26.51.
  reference_instance: { vars: { H: 3, l: 0.5, u: 2.5, s: 2, f: 120 }, answers: ['88.3', '66.2', '26.5'] },

  status: 'verified',
  bank_version: null,
};
