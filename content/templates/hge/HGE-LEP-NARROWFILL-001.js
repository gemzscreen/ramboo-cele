// HGE-LEP-NARROWFILL-001 — fill between a wall and rock: side pressure, vertical stress, greatest side pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { narrowFill } from '../../../js/models/narrowFill.js';
import { figNarrowFill } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-NARROWFILL-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Fill between a wall and rock: side pressure, vertical stress, greatest side pressure',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    B: { min: 0.5, max: 1.8, step: 0.1, unit: 'm' },
    z: { min: 2, max: 8, step: 0.5, unit: 'm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    q: { min: 29, max: 37, step: 1, unit: '°' },
    dl: { min: 15, max: 27, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the fill is narrow', test: (v) => v.z >= 2.5 * v.B && v.z <= 7 * v.B },
    { rule: 'the faces are smoother than the sand', test: (v) => v.dl <= 0.75 * v.q && v.dl >= 0.5 * v.q },
  ],

  stem: 'A basement wall was built {B} m in front of an upright face of sound rock, and the narrow space between them was filled with dry sand. The sand weighs {g} kN/m³ and has φ = {q}°. The friction angle on the wall and on the rock is δ = {dl}°. The fill hangs partly on both faces, so the side pressure at a depth z is σ<sub>h</sub> = [γB/(2 tan δ)][1 − e<sup>−2K(z/B) tan δ</sup>]. Use K = 1 − sin φ, because the wall does not move.',

  figure: figNarrowFill,
  model: narrowFill,
  live: null,

  items: [
    {
      ask: 'Determine the side pressure on the wall {z} m below the top of the fill.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'wideFill', value: (v, r) => r.K * v.g * v.z },
        { name: 'active', value: (v, r) => ((1 - Math.sin((v.q * Math.PI) / 180)) / (1 + Math.sin((v.q * Math.PI) / 180))) * v.g * v.z },
        { name: 'greatDepth', value: (v, r) => r.sm },
        { name: 'leftOutTwo', value: (v, r) => r.sm * (1 - Math.exp(-r.e / 2)) },
        { name: 'exponentialOnly', value: (v, r) => r.sm * Math.exp(-r.e) },
        { name: 'noTwoInFront', value: (v, r) => 2 * r.s },
        { name: 'noK', value: (v, r) => r.sm * (1 - Math.exp(-r.e / r.K)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Determine the vertical stress in the fill at this depth, taking K as the ratio of the side pressure to the vertical stress.',
      pick: 'sv', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'wholeWeight', value: (v, r) => v.g * v.z },
        { name: 'multiplied', value: (v, r) => r.s * r.K },
        { name: 'sidePressure', value: (v, r) => r.s },
        { name: 'active', value: (v, r) => r.s / Math.tan(Math.PI / 4 - (v.q * Math.PI) / 360) ** 2 },
        { name: 'greatDepth', value: (v, r) => r.sm / r.K },
        { name: 'hungPart', value: (v, r) => v.g * v.z - r.sv },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.sv) >= 0.03 * r.sv,
    },
    {
      ask: 'What value does the side pressure approach when the fill is very deep?',
      pick: 'sm', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noTwo', value: (v, r) => 2 * r.sm },
        { name: 'withK', value: (v, r) => r.sm * r.K },
        { name: 'usedSandFriction', value: (v, r) => (v.g * v.B) / (2 * Math.tan((v.q * Math.PI) / 180)) },
        { name: 'vertical', value: (v, r) => r.sm / r.K },
        { name: 'weightOfWidth', value: (v, r) => v.g * v.B },
        { name: 'usedSine', value: (v, r) => (v.g * v.B) / (2 * Math.sin((v.dl * Math.PI) / 180)) },
        { name: 'atThisDepth', value: (v, r) => r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.sm) >= 0.03 * r.sm,
    },
  ],

  solution: (v, r) => [
    `K = 1 − sin ${v.q}° = ${g(r.K)}. γB/(2 tan δ) = ${v.g}(${v.B})/(2 × ${g(r.t)}) = ${g(r.sm)} kPa, and 2K(z/B) tan δ = 2(${g(r.K)})(${g(v.z / v.B)})(${g(r.t)}) = ${g(r.e)}. σ<sub>h</sub> = ${g(r.sm)}(1 − e<sup>−${g(r.e)}</sup>) = ${say(r.s)} kPa. A wide fill would give Kγz = ${g(r.K * v.g * v.z)} kPa.`,
    `σ<sub>v</sub> = σ<sub>h</sub>/K = ${g(r.s)}/${g(r.K)} = ${say(r.sv)} kPa. The full weight would be γz = ${g(v.g * v.z)} kPa. The faces carry the rest by friction.`,
    `At great depth the term with e goes to zero: σ<sub>h</sub> = γB/(2 tan δ) = ${say(r.sm)} kPa. There each new layer hangs completely on the two faces.`,
  ],

  refs: ['Soil mechanics: arching in narrow fills'],

  // Hand-solved: 1 m, 4 m, 18, 32, 20 deg: K = 0.470081; tan 20 = 0.363970; 24.7273; exponent 1.36876; 24.7273(0.745578).
  reference_instance: { vars: { B: 1, z: 4, g: 18, q: 32, dl: 20 }, answers: ['18.4', '39.2', '24.7'] },

  status: 'verified',
  bank_version: null,
};
