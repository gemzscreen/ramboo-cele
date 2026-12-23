// MSTE-NM-TABLE2-001 — interpolation in a table with two entries.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoWayTable } from '../../../js/models/twoWayTable.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-TABLE2-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.interpolation',
  archetype: 'Interpolation in a table with two entries',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A: { min: 10, max: 20, step: 0.5, unit: 'kPa' },
    B: { min: 22, max: 30, step: 0.5, unit: 'kPa' },
    C: { min: 25, max: 40, step: 0.5, unit: 'kPa' },
    D: { min: 45, max: 70, step: 0.5, unit: 'kPa' },
    w: { min: 6, max: 9, step: 0.5, unit: 'm' },
    c: { min: 2.4, max: 3.6, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the two parts of the way differ', test: (v) => Math.abs((v.w - 5) / 5 - (v.c - 2) / 2) >= 0.05 },
  ],

  stem: 'A design chart gives the settlement of a raft for two widths and two thicknesses of the clay below it. For 2 m of clay it is {A} mm for a width of 5 m and {B} mm for 10 m. For 4 m of clay it is {C} mm for 5 m and {D} mm for 10 m.',

  figure: null,
  model: twoWayTable,
  live: null,

  items: [
    {
      ask: 'Determine the settlement for a width of {w} m and {c} m of clay. Interpolate in a straight line both ways.',
      pick: 'z', unit: 'mm', sig: 3,
      distractors: [
        { name: 'swappedParts', value: (v, r) => (v.A + r.q * (v.B - v.A)) * (1 - r.p) + (v.C + r.q * (v.D - v.C)) * r.p },
        { name: 'tookMeanOfFour', value: (v, r) => (v.A + v.B + v.C + v.D) / 4 },
        { name: 'usedWidthOnly', value: (v, r) => r.top },
        { name: 'usedLowerRowOnly', value: (v, r) => r.low },
        { name: 'tookDiagonal', value: (v, r) => v.A + ((r.p + r.q) / 2) * (v.D - v.A) },
        { name: 'usedPartFromFarSide', value: (v, r) => v.D - r.p * (v.D - v.C) - r.q * (v.D - r.p * (v.D - v.C) - v.B + r.p * (v.B - v.A)) },
        { name: 'addedBothSteps', value: (v, r) => v.A + r.p * (v.B - v.A) + r.q * (v.C - v.A) },
      ],
    },
  ],

  solution: (v, r) => [
    `The width is ${g(r.p)} of the way from 5 to 10 m, and the cover ${g(r.q)} of the way from 2 to 4 m. Along 2 m of cover: ${v.A} + ${g(r.p)}(${v.B} − ${v.A}) = ${g(r.top)} kPa.`,
    `Along 4 m of cover: ${v.C} + ${g(r.p)}(${v.D} − ${v.C}) = ${g(r.low)} kPa.`,
    `Between the two covers: ${g(r.top)} + ${g(r.q)}(${g(r.low)} − ${g(r.top)}) = ${say(r.z)} kPa.`,
  ],

  refs: ['Numerical methods: linear interpolation in two directions'],

  // Hand-solved: 10 + 0.4(12) = 14.8; 30 + 0.4(20) = 38; 14.8 + 0.7(23.2) = 31.0.
  reference_instance: { vars: { A: 10, B: 22, C: 30, D: 50, w: 7, c: 3.4 }, answers: ['31.0'] },

  status: 'verified',
  bank_version: null,
};
