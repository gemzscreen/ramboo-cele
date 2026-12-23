// HGE-STRESS-DRAWDOWN-001 — water table lowered in sand over clay: effective stress before and after, compression of the clay.
// Situation. Original scenario and wording (ROADMAP §3).
import { waterTableDrop } from '../../../js/models/waterTableDrop.js';
import { figDrawdown } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-DRAWDOWN-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Water table lowered in sand over clay: effective stress before and after, compression of the clay',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    g: { min: 16.5, max: 18, step: 0.5, unit: 'kN/m³' },
    gs: { min: 19, max: 20.5, step: 0.5, unit: 'kN/m³' },
    gc: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    d1: { min: 1, max: 2, step: 0.5, unit: 'm' },
    d2: { min: 3, max: 6, step: 0.5, unit: 'm' },
    H1: { min: 5, max: 8, step: 1, unit: 'm' },
    H2: { min: 2, max: 6, step: 1, unit: 'm' },
    mv: { min: 0.1, max: 0.5, step: 0.05, unit: 'm²/MN' },
  },
  constraints: [
    { rule: 'the water table stays in the sand', test: (v) => v.d2 <= v.H1 - 1 },
    { rule: 'the moist sand is heavier than the same sand dry', test: (v) => v.gs - v.g < 3.5 },
    { rule: 'the water table falls by 2 m or more', test: (v) => v.d2 - v.d1 >= 2 },
  ],

  stem: 'A layer of sand {H1} m thick lies on a layer of clay {H2} m thick, over rock. Pumping from wells lowers the water table in the sand for good, from {d1} m to {d2} m below the ground. The sand weighs {g} kN/m³ above the water table and {gs} kN/m³ below it. The clay is saturated, weighs {gc} kN/m³ and has a coefficient of volume compressibility of {mv} m²/MN. Point A is at the middle of the clay. Use γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figDrawdown,
  model: waterTableDrop,
  live: null,

  items: [
    {
      ask: 'Determine the vertical effective stress at A before the pumping.',
      pick: 's1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotalStress', value: (v, r) => v.g * v.d1 + v.gs * (v.H1 - v.d1) + (v.gc * v.H2) / 2 },
        { name: 'usedWholeClay', value: (v, r) => r.s1 + ((v.gc - 9.81) * v.H2) / 2 },
        { name: 'leftOutClay', value: (v, r) => r.s1 - ((v.gc - 9.81) * v.H2) / 2 },
        { name: 'usedWaterFromGround', value: (v, r) => r.s1 - 9.81 * v.d1 },
        { name: 'usedMoistSand', value: (v, r) => r.s1 + (v.g - v.gs + 9.81) * (v.H1 - v.d1) },
      ],
    },
    {
      ask: 'Determine the vertical effective stress at A long after the water table is lowered.',
      pick: 's2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'addedWholeWaterDrop', value: (v, r) => r.s1 + 9.81 * (v.d2 - v.d1) },
        { name: 'leftOutTheChange', value: (v, r) => r.s1 },
        { name: 'tookWaterDropAway', value: (v, r) => r.s1 - 9.81 * (v.d2 - v.d1) },
        { name: 'usedWholeClay', value: (v, r) => r.s2 + ((v.gc - 9.81) * v.H2) / 2 },
        { name: 'leftOutClay', value: (v, r) => r.s2 - ((v.gc - 9.81) * v.H2) / 2 },
      ],
    },
    {
      ask: 'Determine the final compression of the clay caused by the pumping.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedHalfThickness', value: (v, r) => r.S / 2 },
        { name: 'usedWholeWaterDrop', value: (v, r) => v.mv * 9.81 * (v.d2 - v.d1) * v.H2 },
        { name: 'usedFinalStress', value: (v, r) => v.mv * r.s2 * v.H2 },
        { name: 'usedSandThickness', value: (v, r) => v.mv * r.rise * v.H1 },
        { name: 'leftOutThickness', value: (v, r) => v.mv * r.rise },
      ],
    },
  ],

  solution: (v, r) => [
    `Before: ${v.g}(${v.d1}) + (${v.gs} − 9.81)(${v.H1 - v.d1}) + (${v.gc} − 9.81)(${v.H2 / 2}) = ${say(r.s1)} kPa.`,
    `After: ${v.g}(${v.d2}) + (${v.gs} − 9.81)(${v.H1 - v.d2}) + (${v.gc} − 9.81)(${v.H2 / 2}) = ${say(r.s2)} kPa.`,
    `The effective stress grows by ${g(r.s2)} − ${g(r.s1)} = ${g(r.rise)} kPa, the same at every depth in the clay.`,
    `Compression: m<sub>v</sub>Δσ′H = ${v.mv}(${g(r.rise)})(${v.H2}) = ${say(r.S)} mm, since m²/MN times kPa gives mm for each meter.`,
  ],

  refs: ['Effective stress: σ′ = σ − u', 'One-dimensional compression: S = m<sub>v</sub>Δσ′H'],

  // Hand-solved: 17 + 50.95 + 16.38 = 84.33; 68 + 20.38 + 16.38 = 104.76; 0.25(20.43)(4) = 20.43.
  reference_instance: { vars: { g: 17, gs: 20, gc: 18, d1: 1, d2: 4, H1: 6, H2: 4, mv: 0.25 }, answers: ['84.3', '105', '20.4'] },

  status: 'verified',
  bank_version: null,
};
