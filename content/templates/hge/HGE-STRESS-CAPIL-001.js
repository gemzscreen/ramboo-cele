// HGE-STRESS-CAPIL-001 — sand with a capillary zone: effective stress at the top of the zone, at the water table and below it.
// Situation. Original scenario and wording (ROADMAP §3).
import { capillaryZone } from '../../../js/models/capillaryZone.js';
import { figCapillary } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-CAPIL-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Sand with a capillary zone: effective stress at the top of the zone, at the water table and below it',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    gd: { min: 15, max: 17.5, step: 0.5, unit: 'kN/m³' },
    gs: { min: 18.5, max: 21.5, step: 0.25, unit: 'kN/m³' },
    d: { min: 2, max: 5, step: 0.5, unit: 'm' },
    hc: { min: 0.5, max: 1.5, step: 0.25, unit: 'm' },
    z: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the dry sand is 1 m thick or more', test: (v) => v.d - v.hc >= 1 },
    { rule: 'the two unit weights fit solids with a specific gravity from 2.55 to 2.80', test: (v) => ((G) => G >= 2.55 && G <= 2.8)(v.gd / (9.81 - (v.gs - v.gd))) },
  ],

  stem: 'In a deep deposit of fine sand, the water table is {d} m below the ground. Capillary water fills all the voids of the sand up to {hc} m above the water table. The sand above that zone is dry and weighs {gd} kN/m³. The sand below the top of that zone is saturated and weighs {gs} kN/m³. Point A is {z} m below the water table. Use γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figCapillary,
  model: capillaryZone,
  live: null,

  items: [
    {
      ask: 'Determine the vertical effective stress just below the top of the capillary zone.',
      pick: 'top', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSuction', value: (v, r) => r.above },
        { name: 'subtractedSuction', value: (v, r) => r.above - r.suction },
        { name: 'usedSaturatedWeight', value: (v, r) => r.above + v.gs * v.hc },
        { name: 'usedDryToWaterTable', value: (v, r) => v.gd * v.d },
        { name: 'gaveSuction', value: (v, r) => r.suction },
      ],
      valid: (x) => x > 0,
    },
    {
      ask: 'Determine the vertical effective stress at the water table.',
      pick: 'wt', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedDrySand', value: (v, r) => v.gd * v.d },
        { name: 'usedBuoyantWeight', value: (v, r) => r.above + (v.gs - 9.81) * v.hc },
        { name: 'leftOutZone', value: (v, r) => r.above },
        { name: 'usedSaturatedAll', value: (v, r) => v.gs * v.d },
        { name: 'addedSuction', value: (v, r) => r.wt + r.suction },
      ],
    },
    {
      ask: 'Determine the vertical effective stress at point A.',
      pick: 'pt', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutCapillarity', value: (v, r) => v.gd * v.d + (v.gs - 9.81) * v.z },
        { name: 'gaveTotalStress', value: (v, r) => r.wt + v.gs * v.z },
        { name: 'usedPorePressureFromZone', value: (v, r) => r.pt - r.suction },
        { name: 'leftOutDrySand', value: (v, r) => r.pt - r.above },
        { name: 'addedPorePressure', value: (v, r) => r.wt + (v.gs + 9.81) * v.z },
      ],
    },
  ],

  solution: (v, r) => [
    `At the top of the zone the total stress is ${v.gd}(${v.d} − ${v.hc}) = ${g(r.above)} kPa. The pore pressure there is −9.81(${v.hc}) = −${g(r.suction)} kPa. Effective stress: ${g(r.above)} + ${g(r.suction)} = ${say(r.top)} kPa.`,
    `At the water table the pore pressure is zero. Effective stress: ${g(r.above)} + ${v.gs}(${v.hc}) = ${say(r.wt)} kPa.`,
    `At A: total ${g(r.wt)} + ${v.gs}(${v.z}) = ${g(r.wt + v.gs * v.z)} kPa, pore pressure 9.81(${v.z}) = ${g(9.81 * v.z)} kPa. Effective stress: ${say(r.pt)} kPa.`,
  ],

  refs: ['Effective stress: σ′ = σ − u, with u = −γ<sub>w</sub>h in a zone full of capillary water'],

  // Hand-solved: 32 + 9.81 = 41.81; 32 + 20 = 52; 52 + 40.76 = 92.76.
  reference_instance: { vars: { gd: 16, gs: 20, d: 3, hc: 1, z: 4 }, answers: ['41.8', '52.0', '92.8'] },

  status: 'verified',
  bank_version: null,
};
