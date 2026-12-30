// HGE-STRESS-DAMPSOIL-001 — damp soil above the water table: suction, effective stress, shear strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { dampSoil } from '../../../js/models/dampSoil.js';
import { figDampSoil } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-DAMPSOIL-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Damp soil above the water table: suction, effective stress, shear strength',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    z: { min: 1, max: 4, step: 0.25, unit: 'm' },
    y: { min: 1, max: 5, step: 0.25, unit: 'm' },
    g: { min: 16.5, max: 19.5, step: 0.5, unit: 'kN/m³' },
    x: { min: 0.2, max: 0.7, step: 0.05, unit: '' },
    f: { min: 24, max: 36, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the suction counts', test: (v) => v.x * 9.81 * v.y >= 0.1 * v.g * v.z && v.x * 9.81 * v.y <= 0.8 * v.g * v.z },
  ],

  stem: 'Point A lies {z} m below the ground in damp silty sand, {y} m above the water table. The unit weight of the damp soil is {g} kN/m³. The pore water at A hangs from the water table and is at rest, so its pressure is below that of the air. The effective stress is the total stress plus {x} times this suction. The soil has no cohesion, and its effective friction angle is {f}°. The unit weight of water is 9.81 kN/m³.',

  figure: figDampSoil,
  model: dampSoil,
  live: null,

  items: [
    {
      ask: 'Determine the suction of the pore water at A.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'fromSurface', value: (v, r) => 9.81 * v.z },
        { name: 'allDepth', value: (v, r) => 9.81 * (v.z + v.y) },
        { name: 'share', value: (v, r) => v.x * r.s },
        { name: 'soilWeight', value: (v, r) => v.g * v.y },
        { name: 'half', value: (v, r) => r.s / 2 },
        { name: 'submerged', value: (v, r) => (v.g - 9.81) * v.y },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Determine the effective vertical stress at A.',
      pick: 'E', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noSuction', value: (v, r) => r.t },
        { name: 'allSuction', value: (v, r) => r.t + r.s },
        { name: 'deducted', value: (v, r) => Math.abs(r.t - v.x * r.s) },
        { name: 'allDeducted', value: (v, r) => Math.abs(r.t - r.s) },
        { name: 'otherShare', value: (v, r) => r.t + (1 - v.x) * r.s },
        { name: 'waterFromTop', value: (v, r) => Math.abs(r.t - 9.81 * v.z) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
    {
      ask: 'Determine the shear strength on a horizontal plane at A.',
      pick: 'T', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noSuction', value: (v, r) => r.D },
        { name: 'allSuction', value: (v, r) => (r.t + r.s) * Math.tan((v.f * Math.PI) / 180) },
        { name: 'sine', value: (v, r) => r.E * Math.sin((v.f * Math.PI) / 180) },
        { name: 'deducted', value: (v, r) => Math.abs(r.t - v.x * r.s) * Math.tan((v.f * Math.PI) / 180) },
        { name: 'cosine', value: (v, r) => r.E * Math.cos((v.f * Math.PI) / 180) },
        { name: 'suctionOnly', value: (v, r) => v.x * r.s * Math.tan((v.f * Math.PI) / 180) },
        { name: 'turned', value: (v, r) => r.E / Math.tan((v.f * Math.PI) / 180) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
  ],

  solution: (v, r) => [
    `The water hangs ${v.y} m above the level where its pressure equals that of the air. Suction: 9.81(${v.y}) = ${say(r.s)} kPa.`,
    `Total stress: ${v.g}(${v.z}) = ${g(r.t)} kPa. Effective stress: ${g(r.t)} + ${v.x}(${g(r.s)}) = ${say(r.E)} kPa. Not all of the suction counts, because the water fills only a part of the pores.`,
    `${g(r.E)} tan ${v.f}° = ${say(r.T)} kPa. Without the suction it would be ${g(r.D)} kPa. This extra strength lets a damp cut stand for a while, but it is lost when heavy rain soaks the ground.`,
  ],

  refs: ['Soil mechanics: suction, effective stress above the water table'],

  // Hand-solved: 2 m, 3 m, 18, 0.4, 30 degrees: 29.43; 47.77; 27.58.
  reference_instance: { vars: { z: 2, y: 3, g: 18, x: 0.4, f: 30 }, answers: ['29.4', '47.8', '27.6'] },

  status: 'verified',
  bank_version: null,
};
