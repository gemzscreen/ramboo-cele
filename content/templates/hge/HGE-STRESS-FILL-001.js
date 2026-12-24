// HGE-STRESS-FILL-001 — wide fill on soft clay: effective stress before, pore pressure right after, effective stress later.
// Situation. Original scenario and wording (ROADMAP §3).
import { fillOnClay } from '../../../js/models/fillOnClay.js';
import { figFillOnClay } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-FILL-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Wide fill on soft clay: effective stress before, pore pressure right after, effective stress later',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 10, step: 1, unit: 'm' },
    gc: { min: 15.5, max: 18, step: 0.5, unit: 'kN/m³' },
    hf: { min: 2, max: 4.5, step: 0.5, unit: 'm' },
    gf: { min: 17, max: 20, step: 0.5, unit: 'kN/m³' },
    U: { min: 30, max: 80, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A layer of soft clay {H} m thick lies on dense sand. The water table is at the surface of the clay, and the saturated clay weighs {gc} kN/m³. A very wide fill, {hf} m high and weighing {gf} kN/m³, is placed on the clay within a few days. The clay has no time to drain while the fill is placed, and the water table stays at the surface of the clay. Water weighs 9.81 kN/m³.',

  figure: figFillOnClay,
  model: fillOnClay,
  live: null,

  items: [
    {
      ask: 'Determine the effective vertical stress at the middle of the clay before the fill is placed.',
      pick: 's0', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotalStress', value: (v, r) => (v.gc * v.H) / 2 },
        { name: 'usedWholeThickness', value: (v, r) => 2 * r.s0 },
        { name: 'gavePorePressure', value: (v, r) => r.w },
        { name: 'addedFill', value: (v, r) => r.s0 + r.q },
        { name: 'addedPorePressure', value: (v, r) => (v.gc * v.H) / 2 + r.w },
        { name: 'tookHalfAgain', value: (v, r) => r.s0 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s0) >= 0.05 * Math.abs(r.s0),
    },
    {
      ask: 'Determine the pore water pressure at the middle of the clay right after the fill is placed.',
      pick: 'u', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutFill', value: (v, r) => r.w },
        { name: 'leftOutWaterBefore', value: (v, r) => r.q },
        { name: 'usedWholeThickness', value: (v, r) => 2 * r.w + r.q },
        { name: 'gaveTotalStress', value: (v, r) => (v.gc * v.H) / 2 + r.q },
        { name: 'usedHalfOfFill', value: (v, r) => r.w + r.q / 2 },
        { name: 'countedWaterToTopOfFill', value: (v, r) => r.w + 9.81 * v.hf },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.u) >= 0.05 * Math.abs(r.u),
    },
    {
      ask: 'Determine the effective vertical stress there when {U}% of the extra pore water pressure has gone.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedWholeFill', value: (v, r) => r.s0 + r.q },
        { name: 'usedPartThatRemains', value: (v, r) => r.s0 + (1 - v.U / 100) * r.q },
        { name: 'leftOutStressBefore', value: (v, r) => (v.U / 100) * r.q },
        { name: 'keptStressBefore', value: (v, r) => r.s0 },
        { name: 'tookPartOfAll', value: (v, r) => (v.U / 100) * (r.s0 + r.q) },
        { name: 'usedTotalStress', value: (v, r) => (v.gc * v.H) / 2 + (v.U / 100) * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
  ],

  solution: (v, r) => [
    `Before the fill: (${v.gc} − 9.81)(${v.H / 2}) = ${say(r.s0)} kPa.`,
    `The water carries the whole fill at first: 9.81(${v.H / 2}) + ${v.hf}(${v.gf}) = ${g(r.w)} + ${g(r.q)} = ${say(r.u)} kPa. The effective stress has not changed yet, so the clay is no stronger than before.`,
    `Later ${v.U}% of the ${g(r.q)} kPa has passed to the grains: ${g(r.s0)} + ${v.U / 100}(${g(r.q)}) = ${say(r.s)} kPa.`,
  ],

  refs: ['Soil mechanics: effective stress and consolidation'],

  // Hand-solved: 7.19(3) = 21.6; 29.43 + 54 = 83.4; 21.57 + 32.4 = 54.0.
  reference_instance: { vars: { H: 6, gc: 17, hf: 3, gf: 18, U: 60 }, answers: ['21.6', '83.4', '54.0'] },

  status: 'verified',
  bank_version: null,
};
