// HGE-STRESS-DUGSAND-001 — level stress in sand before and after digging: total stress, overconsolidation ratio, effective stress left.
// Situation. Original scenario and wording (ROADMAP §3).
import { sideStress } from '../../../js/models/sideStress.js';
import { figDugSand } from '../../../js/figures/troughsAndDikes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-DUGSAND-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Level stress in sand before and after digging: total stress, overconsolidation ratio, effective stress left',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    w: { min: 2, max: 5, step: 0.5, unit: 'm' },
    z: { min: 6, max: 12, step: 0.5, unit: 'm' },
    e: { min: 1, max: 4.5, step: 0.5, unit: 'm' },
    g: { min: 16.5, max: 18.5, step: 0.5, unit: 'kN/m³' },
    s: { min: 19, max: 20.5, step: 0.5, unit: 'kN/m³' },
    f: { min: 29, max: 38, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the dig stays above the water table and matters', test: (v) => v.e <= v.w - 0.5 && v.e >= 1.5 && v.z - v.w >= 2 },
    { rule: 'a clear overconsolidation ratio', test: (v) => { let r; try { r = sideStress(v); } catch { return false; } return r.O >= 1.25 && r.O <= 3; } },
  ],

  stem: 'A deep layer of sand has never carried more than its own weight. The water table is {w} m below the ground. The sand weighs {g} kN/m³ above the water table and {s} kN/m³ below it, and its effective friction angle is {f}°. Point P is {z} m below the ground. Later the top {e} m of sand are dug away over a very large area. The water table does not change. The unit weight of water is 9.81 kN/m³. For the earth pressure at rest use K<sub>0</sub> = (1 − sin φ′)OCR<sup>sin φ′</sup>.',

  figure: figDugSand,
  model: sideStress,
  live: null,

  items: [
    {
      ask: 'Determine the total horizontal stress at P before the digging.',
      pick: 'h0', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'effectiveOnly', value: (v, r) => r.h0 - r.u },
        { name: 'onTotal', value: (v, r) => r.K * (r.v0 + r.u) },
        { name: 'noK', value: (v, r) => r.v0 + r.u },
        { name: 'activeState', value: (v, r) => (r.v0 * (1 - r.k)) / (1 + r.k) + r.u },
        { name: 'waterFromGround', value: (v, r) => r.K * r.v0 + 9.81 * v.z },
        { name: 'halfAtRest', value: (v, r) => 0.4 * r.v0 + r.u * 0.4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h0) >= 0.03 * r.h0,
    },
    {
      ask: 'Determine the overconsolidation ratio at P after the digging.',
      pick: 'O', unit: '', sig: 3,
      distractors: [
        { name: 'totalStresses', value: (v, r) => (r.v0 + r.u) / (r.v1 + r.u) },
        { name: 'depths', value: (v, r) => v.z / (v.z - v.e) },
        { name: 'buoyantLayer', value: (v, r) => r.v0 / (r.v0 - (v.s - 9.81) * v.e) },
        { name: 'removedShare', value: (v, r) => 1 + (v.g * v.e) / r.v0 },
        { name: 'saturatedLayer', value: (v, r) => r.v0 / (r.v0 - v.s * v.e) },
        { name: 'power', value: (v, r) => r.O ** r.k },
        { name: 'squared', value: (v, r) => r.O * r.O },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.O) >= 0.03 * r.O,
    },
    {
      ask: 'Determine the effective horizontal stress at P after the digging.',
      pick: 'h1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noOverconsolidation', value: (v, r) => r.K * r.v1 },
        { name: 'noChange', value: (v, r) => r.K * r.v0 },
        { name: 'oldVertical', value: (v, r) => r.K1 * r.v0 },
        { name: 'squareRoot', value: (v, r) => r.K * Math.sqrt(r.O) * r.v1 },
        { name: 'waterAdded', value: (v, r) => r.h1 + r.u },
        { name: 'vertical', value: (v, r) => r.v1 },
        { name: 'passive', value: (v, r) => r.v1 * (1 - r.k) * r.O ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h1) >= 0.03 * r.h1,
    },
  ],

  solution: (v, r) => [
    `σ<sub>v</sub>′ = ${v.g}(${v.w}) + (${v.s} − 9.81)(${v.z - v.w}) = ${g(r.v0)} kPa and u = 9.81(${v.z - v.w}) = ${g(r.u)} kPa. With OCR = 1, K<sub>0</sub> = 1 − sin ${v.f}° = ${g(r.K)}. K<sub>0</sub> applies to effective stress only: σ<sub>h</sub> = ${g(r.K)}(${g(r.v0)}) + ${g(r.u)} = ${say(r.h0)} kPa.`,
    `Digging takes away ${v.g}(${v.e}) = ${g(v.g * v.e)} kPa, so σ<sub>v</sub>′ = ${g(r.v1)} kPa. OCR = ${g(r.v0)}/${g(r.v1)} = ${say(r.O)}.`,
    `K<sub>0</sub> = ${g(r.K)}(${g(r.O)})<sup>${g(r.k)}</sup> = ${g(r.K1)}. σ<sub>h</sub>′ = ${g(r.K1)}(${g(r.v1)}) = ${say(r.h1)} kPa. The vertical stress fell by ${g(100 * (1 - r.v1 / r.v0))}%, the horizontal one by only ${g(100 * (1 - r.h1 / (r.h0 - r.u)))}%. Sand keeps part of the side pressure that it once had.`,
  ],

  refs: ['Stresses in soil: earth pressure at rest, overconsolidation'],

  // Hand-solved: 3 m, 8 m, 2 m, 18 and 20, 30 degrees: 101.53; 1.5221; 42.533.
  reference_instance: { vars: { w: 3, z: 8, e: 2, g: 18, s: 20, f: 30 }, answers: ['102', '1.52', '42.5'] },

  status: 'verified',
  bank_version: null,
};
