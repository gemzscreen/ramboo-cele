// PSAD-CODE-WALLBEAM-001 — interior beam under a floor and a masonry wall: dead load of the floor, load on the beam, factored load.
// Situation. Original scenario and wording (ROADMAP §3).
import { floorBeamLoads } from '../../../js/models/floorBeamLoads.js';
import { figWallBeam } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-WALLBEAM-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.design-loads',
  archetype: 'Interior beam under a floor and a masonry wall: dead load of the floor, load on the beam, factored load',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    t: { min: 100, max: 150, step: 5, unit: 'mm' },
    x: { min: 1.2, max: 2.8, step: 0.1, unit: 'kPa' },
    s: { min: 2.4, max: 4, step: 0.1, unit: 'm' },
    b: { min: 200, max: 300, step: 50, unit: 'mm' },
    h: { min: 400, max: 600, step: 50, unit: 'mm' },
    q: { min: 2.4, max: 3.4, step: 0.1, unit: 'kPa' },
    H: { min: 2.4, max: 3.2, step: 0.1, unit: 'm' },
    LL: { min: 1.9, max: 4.8, step: 0.1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the slab is thick enough for its span', test: (v) => v.t >= (1000 * v.s) / 28 },
  ],

  stem: 'A concrete floor has a slab {t} mm thick on parallel beams {s} m apart, center to center. The beams are {b} mm wide and {h} mm deep, with the slab included in the depth. Finishes, ceiling and movable partitions add {x} kPa of dead load. A masonry wall {H} m high stands along the whole length of one interior beam and weighs {q} kPa of its face. The live load is {LL} kPa. Concrete weighs 24 kN/m³. Leave out the area that the wall takes from the floor.',

  figure: figWallBeam,
  model: floorBeamLoads,
  live: null,

  items: [
    {
      ask: 'Determine the dead load of the floor in kPa, without the beams and the wall.',
      pick: 'd', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSlab', value: (v, r) => v.x },
        { name: 'leftOutFinishes', value: (v, r) => (24 * v.t) / 1000 },
        { name: 'addedLiveLoad', value: (v, r) => r.d + v.LL },
        { name: 'addedWall', value: (v, r) => r.d + v.q },
        { name: 'usedHalfOfFinishes', value: (v, r) => r.d - v.x / 2 },
        { name: 'addedHalfOfLiveLoad', value: (v, r) => r.d + v.LL / 2 },
      ],
    },
    {
      ask: 'Determine the total dead load on that beam.',
      pick: 'wD', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutWall', value: (v, r) => r.wD - r.wall },
        { name: 'leftOutRib', value: (v, r) => r.wD - r.rib },
        { name: 'leftOutFloor', value: (v, r) => r.rib + r.wall },
        { name: 'usedHalfOfSpacing', value: (v, r) => r.wD - (r.d * v.s) / 2 },
        { name: 'leftOutHeightOfWall', value: (v, r) => r.wD - r.wall + v.q },
        { name: 'addedLiveLoad', value: (v, r) => r.wD + r.wL },
        { name: 'countedTwoSpacings', value: (v, r) => r.wD + r.d * v.s },
      ],
    },
    {
      ask: 'Determine the factored load on the beam for 1.2D + 1.6L.',
      pick: 'wu', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutFactors', value: (v, r) => r.wD + r.wL },
        { name: 'swappedFactors', value: (v, r) => 1.6 * r.wD + 1.2 * r.wL },
        { name: 'leftOutWall', value: (v, r) => r.wu - 1.2 * r.wall },
        { name: 'usedDeadLoadCombination', value: (v, r) => 1.4 * r.wD },
        { name: 'usedOldFactors', value: (v, r) => 1.4 * r.wD + 1.7 * r.wL },
        { name: 'leftOutRib', value: (v, r) => r.wu - 1.2 * r.rib },
        { name: 'usedLiveLoadOnOneMeter', value: (v, r) => 1.2 * r.wD + 1.6 * v.LL },
      ],
    },
  ],

  solution: (v, r) => [
    `Floor: 24(${v.t / 1000}) + ${v.x} = ${say(r.d)} kPa.`,
    `The beam carries half of the spacing on each side: ${g(r.d)}(${v.s}) = ${g(r.d * v.s)} kN/m.`,
    `Beam below the slab: 24(${v.b / 1000})(${v.h} − ${v.t})/1000 = ${g(r.rib)} kN/m. Wall: ${v.q}(${v.H}) = ${g(r.wall)} kN/m.`,
    `Dead load: ${g(r.d * v.s)} + ${g(r.rib)} + ${g(r.wall)} = ${say(r.wD)} kN/m. Live load: ${v.LL}(${v.s}) = ${g(r.wL)} kN/m.`,
    `Factored: 1.2(${g(r.wD)}) + 1.6(${g(r.wL)}) = ${say(r.wu)} kN/m.`,
  ],

  refs: ['NSCP 2015 Chapter 2: dead loads and live loads, strength combinations'],

  // Hand-solved: 24(0.125) + 2 = 5.00; 15 + 24(0.3)(0.4) + 7.5 = 25.4; 30.456 + 11.52 = 42.0.
  reference_instance: { vars: { t: 125, x: 2, s: 3, b: 300, h: 525, q: 3, H: 2.5, LL: 2.4 }, answers: ['5.00', '25.4', '42.0'] },

  status: 'verified',
  bank_version: null,
};
