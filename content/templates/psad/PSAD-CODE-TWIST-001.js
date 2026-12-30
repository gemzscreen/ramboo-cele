// PSAD-CODE-TWIST-001 — rigid floor on walls of unequal stiffness: center of rigidity, torsional moment, force in a wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { wallShare } from '../../../js/models/wallShare.js';
import { figWallsInPlan } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-TWIST-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.seismic-loads',
  archetype: 'Rigid floor on walls of unequal stiffness: center of rigidity, torsional moment, force in a wall',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 16, max: 30, step: 1, unit: 'm' },
    B: { min: 10, max: 18, step: 1, unit: 'm' },
    k1: { min: 30, max: 60, step: 5, unit: 'kN/mm' },
    k2: { min: 10, max: 25, step: 5, unit: 'kN/mm' },
    kx: { min: 15, max: 40, step: 5, unit: 'kN/mm' },
    V: { min: 200, max: 900, step: 20, unit: 'kN' },
  },
  constraints: [
    { rule: 'wall 1 is 1.5 to 4 times as stiff as wall 2', test: (v) => v.k1 >= 1.5 * v.k2 && v.k1 <= 4 * v.k2 },
    { rule: 'the building is longer than wide', test: (v) => v.L >= v.B + 3 },
    { rule: 'the shear fits one roof slab, 0.8 to 2.5 kPa', test: (v) => v.V >= 0.8 * v.L * v.B && v.V <= 2.5 * v.L * v.B },
  ],

  stem: 'In plan, a one-storey building is {L} m long from east to west and {B} m wide from north to south. Its roof is a rigid slab of uniform weight on four walls at the edges. Wall 1, along the west edge, has a stiffness of {k1} kN/mm, and wall 2, along the east edge, {k2} kN/mm. The walls along the north and south edges have {kx} kN/mm each. A wall resists force only along its length. An earthquake force of {V} kN acts to the north at the center of the slab. Add an accidental eccentricity of 5% of the length, in the direction that makes the torsion larger, and do not amplify it (A<sub>x</sub> = 1.0).',

  figure: figWallsInPlan,
  model: wallShare,
  live: null,

  items: [
    {
      ask: 'How far from wall 1 is the center of rigidity?',
      pick: 'xr', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveCenterOfSlab', value: (v, r) => v.L / 2 },
        { name: 'measuredFromWall2', value: (v, r) => v.L - r.xr },
        { name: 'usedRatioOfStiffness', value: (v, r) => (v.k2 * v.L) / v.k1 },
        { name: 'countedAllWalls', value: (v, r) => (v.k2 * v.L + v.kx * v.L) / (v.k1 + v.k2 + 2 * v.kx) },
        { name: 'gaveEccentricity', value: (v, r) => v.L / 2 - r.xr },
        { name: 'halvedIt', value: (v, r) => r.xr / 2 },
      ],
    },
    {
      ask: 'Determine the torsional moment on the slab.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutAccidental', value: (v, r) => v.V * (v.L / 2 - r.xr) },
        { name: 'subtractedAccidental', value: (v, r) => v.V * (v.L / 2 - r.xr - 0.05 * v.L) },
        { name: 'usedAccidentalOnly', value: (v, r) => 0.05 * v.V * v.L },
        { name: 'usedWidthForAccidental', value: (v, r) => v.V * (v.L / 2 - r.xr + 0.05 * v.B) },
        { name: 'usedTenPercent', value: (v, r) => v.V * (v.L / 2 - r.xr + 0.1 * v.L) },
        { name: 'usedDistanceToRigidity', value: (v, r) => v.V * r.xr },
      ],
    },
    {
      ask: 'Determine the force in wall 2.',
      pick: 'F2', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutTorsion', value: (v, r) => r.d2 },
        { name: 'gaveTorsionPart', value: (v, r) => r.t2 },
        { name: 'sharedEqually', value: (v, r) => v.V / 2 },
        { name: 'gaveForceInWall1', value: (v, r) => v.V - r.F2 },
        { name: 'subtractedTorsion', value: (v, r) => Math.abs(r.d2 - r.t2) },
        { name: 'leftOutOtherWalls', value: (v, r) => r.d2 + (r.M * v.k2 * (v.L - r.xr)) / (v.k1 * r.xr ** 2 + v.k2 * (v.L - r.xr) ** 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Only walls 1 and 2 resist a force to the north: x = ${v.k2}(${v.L})/(${v.k1} + ${v.k2}) = ${say(r.xr)} m from wall 1.`,
    `Eccentricity: ${v.L}/2 − ${g(r.xr)} + 0.05(${v.L}) = ${g(r.e)} m. Torsional moment: ${v.V}(${g(r.e)}) = ${say(r.M)} kN·m.`,
    `All four walls resist the torsion: Σkd² = ${v.k1}(${g(r.xr)})² + ${v.k2}(${g(v.L - r.xr)})² + 2(${v.kx})(${v.B / 2})² = ${g(r.J)}.`,
    `Wall 2: ${v.V}(${v.k2})/${v.k1 + v.k2} + ${g(r.M)}(${v.k2})(${g(v.L - r.xr)})/${g(r.J)} = ${g(r.d2)} + ${g(r.t2)} = ${say(r.F2)} kN. The torsion adds to the direct share on the more flexible side.`,
  ],

  refs: ['NSCP 2015 Section 208: horizontal distribution of shear and torsional moments, rigid diaphragm'],

  // Hand-solved: 10(20)/40 = 5; e = 5 + 1 = 6, 400(6) = 2400; 100 + 2400(10)(15)/4440 = 181.1.
  reference_instance: { vars: { L: 20, B: 12, k1: 30, k2: 10, kx: 20, V: 400 }, answers: ['5.00', '2400', '181'] },

  status: 'verified',
  bank_version: null,
};
