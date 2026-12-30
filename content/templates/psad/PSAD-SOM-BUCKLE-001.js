// PSAD-SOM-BUCKLE-001 — pinned column braced at midheight in one direction: critical load in each direction, safe load.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracedColumn } from '../../../js/models/bracedColumn.js';
import { figBracedColumn } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-SOM-BUCKLE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.column-buckling',
  archetype: 'Pinned column braced at midheight in one direction: critical load in each direction, safe load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 9, max: 13, step: 0.5, unit: 'm' },
    Ix: { min: 40, max: 90, step: 5, unit: '×10⁶ mm⁴' },
    Iy: { min: 8, max: 30, step: 1, unit: '×10⁶ mm⁴' },
    FS: { min: 2, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'weak inertia is 15% to 38% of the strong', test: (v) => v.Iy / v.Ix >= 0.15 && v.Iy / v.Ix <= 0.38 },
    { rule: 'the two critical loads differ by 8% or more', test: (v) => Math.abs((4 * v.Iy) / v.Ix - 1) >= 0.08 },
  ],

  stem: 'A steel column {L} m high is pinned at both ends in all directions. Its moments of inertia are {Ix}×10⁶ mm⁴ about the strong axis and {Iy}×10⁶ mm⁴ about the weak axis. A brace at midheight keeps that point from moving sideways when the column buckles about its weak axis, but gives no support against buckling about the strong axis. Use E = 200 GPa and a factor of safety of {FS}, and take the column as elastic up to buckling.',

  figure: figBracedColumn,
  model: bracedColumn,
  live: null,

  items: [
    {
      ask: 'Determine the critical load for buckling about the strong axis.',
      pick: 'strong', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedHalfHeight', value: (v, r) => 4 * r.strong },
        { name: 'usedWeakInertia', value: (v, r) => (r.strong * v.Iy) / v.Ix },
        { name: 'usedFixedBase', value: (v, r) => r.strong / 0.49 },
        { name: 'leftOutPi', value: (v, r) => r.strong / Math.PI },
        { name: 'gaveSafeLoad', value: (v, r) => r.strong / v.FS },
      ],
    },
    {
      ask: 'Determine the critical load for buckling about the weak axis.',
      pick: 'weak', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedFullHeight', value: (v, r) => r.weak / 4 },
        { name: 'leftOutTheSquare', value: (v, r) => r.weak / 2 },
        { name: 'usedStrongInertia', value: (v, r) => 4 * r.strong },
        { name: 'gaveSafeLoad', value: (v, r) => r.weak / v.FS },
        { name: 'leftOutPi', value: (v, r) => r.weak / Math.PI },
      ],
    },
    {
      ask: 'What is the safe axial load of the column?',
      pick: 'safe', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedTheLargerLoad', value: (v, r) => Math.max(r.strong, r.weak) / v.FS },
        { name: 'leftOutFactorOfSafety', value: (v, r) => Math.min(r.strong, r.weak) },
        { name: 'leftOutTheBrace', value: (v, r) => r.weak / 4 / v.FS },
        { name: 'addedBothDirections', value: (v, r) => (r.strong + r.weak) / v.FS },
        { name: 'tookTheAverage', value: (v, r) => (r.strong + r.weak) / 2 / v.FS },
      ],
    },
  ],

  solution: (v, r) => [
    `About the strong axis the column buckles over its whole height: P = π²EI<sub>x</sub>/L² = π²(200)(${v.Ix})/${v.L}² = ${f(r.strong)} kN. With E in GPa, I in 10⁶ mm⁴ and L in m, the result is in kN.`,
    `About the weak axis the brace halves the length: P = π²(200)(${v.Iy})/(${g(v.L / 2)})² = ${f(r.weak)} kN.`,
    `The smaller load governs, here about the ${r.governs} axis. Safe load: ${g(Math.min(r.strong, r.weak))}/${v.FS} = ${f(r.safe)} kN. In design, yielding and inelastic buckling are checked too.`,
  ],

  refs: ['Euler’s formula for elastic buckling, P = π²EI/(KL)²'],

  // Hand-solved: π²(200)(45)/100 = 888.3; π²(200)(15)/25 = 1184.4; 888.3/2.5 = 355.3.
  reference_instance: { vars: { L: 10, Ix: 45, Iy: 15, FS: 2.5 }, answers: ['888', '1180', '355'] },

  status: 'verified',
  bank_version: null,
};
