// HGE-LEP-BASEKEY-001 — retaining wall with a key: safety with friction alone, passive push with the key, least depth of the key.
// Situation. Original scenario and wording (ROADMAP §3).
import { baseKey } from '../../../js/models/baseKey.js';
import { figBaseKey } from '../../../js/figures/jetsAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-BASEKEY-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Retaining wall with a key: safety with friction alone, passive push with the key, least depth of the key',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 180, max: 360, step: 10, unit: 'kN' },
    Pa: { min: 80, max: 160, step: 5, unit: 'kN' },
    u: { min: 0.4, max: 0.5, step: 0.05, unit: '' },
    q: { min: 28, max: 36, step: 1, unit: '°' },
    g: { min: 17, max: 19, step: 0.5, unit: 'kN/m³' },
    t: { min: 0.6, max: 1, step: 0.1, unit: 'm' },
    k: { min: 0.3, max: 0.6, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'friction alone is not enough', test: (v) => { let r; try { r = baseKey(v); } catch { return false; } return r.F >= 0.95 && r.F <= 1.3; } },
    { rule: 'a key is needed, and it stays short', test: (v) => { let r; try { r = baseKey(v); } catch { return false; } return r.k0 >= 0.15 && r.k0 <= 0.9 && Math.abs(r.k0 - v.k) >= 0.06; } },
  ],

  stem: 'For 1 m of length, a concrete retaining wall presses on its base with {N} kN, and the earth behind it pushes it forward with {Pa} kN. The base stands on dense gravel, with a friction factor of {u}. In front of the wall, level dry sand with φ = {q}° and γ = {g} kN/m³ reaches {t} m above the underside of the base. A concrete key can be cast under the base. The passive push of the sand then acts from its surface down to the bottom of the key, by Rankine. The sand in front will never be dug away. Take the push from behind and the friction under the base as unchanged by the key.',

  figure: figBaseKey,
  model: baseKey,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against sliding with the friction alone.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => v.N / v.Pa },
        { name: 'inverted', value: (v, r) => v.Pa / (v.u * v.N) },
        { name: 'withFrontSand', value: (v, r) => (v.u * v.N + r.P0) / v.Pa },
        { name: 'tangent', value: (v, r) => (v.N * Math.tan((v.q * Math.PI) / 180)) / v.Pa },
        { name: 'halfOnly', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'A key {k} m deep is planned. Determine the passive push of the sand in front.',
      pick: 'Pp', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noKey', value: (v, r) => r.P0 },
        { name: 'keyOnly', value: (v, r) => (r.Kp * v.g * v.k ** 2) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Pp },
        { name: 'activeForPassive', value: (v, r) => (v.g * (v.t + v.k) ** 2) / 2 / r.Kp },
        { name: 'atRest', value: (v, r) => (v.g * (v.t + v.k) ** 2) / 2 },
        { name: 'addedParts', value: (v, r) => r.P0 + (r.Kp * v.g * v.k ** 2) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pp) >= 0.03 * r.Pp,
    },
    {
      ask: 'How deep must the key reach below the base for a factor of safety of 1.5 against sliding, with friction and passive push together?',
      pick: 'k0', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromSurface', value: (v, r) => r.k0 + v.t },
        { name: 'noFriction', value: (v, r) => Math.sqrt((3 * v.Pa) / (r.Kp * v.g)) - v.t },
        { name: 'safetyOfOne', value: (v, r) => Math.sqrt(Math.max(0, (2 * (1.2 * v.Pa - v.u * v.N)) / (r.Kp * v.g))) },
        { name: 'leftOutHalf', value: (v, r) => Math.abs(Math.sqrt(r.need / (r.Kp * v.g)) - v.t) },
        { name: 'planned', value: (v, r) => v.k },
        { name: 'doubled', value: (v, r) => 2 * r.k0 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.k0) >= 0.03 * r.k0,
    },
  ],

  solution: (v, r) => [
    `F = ${v.u}(${v.N})/${v.Pa} = ${say(r.F)}, which is less than the usual 1.5.`,
    `K<sub>p</sub> = tan²(45° + ${v.q}°/2) = ${g(r.Kp)}. P<sub>p</sub> = ½K<sub>p</sub>γ(t + k)² = ½(${g(r.Kp)})(${v.g})(${g(v.t + v.k)})² = ${say(r.Pp)} kN. Without the key it would be only ${g(r.P0)} kN.`,
    `Needed from the sand: 1.5(${v.Pa}) − ${v.u}(${v.N}) = ${g(r.need)} kN. (t + k)² = 2(${g(r.need)})/[${g(r.Kp)}(${v.g})], so t + k = ${g(v.t + r.k0)} m and k = ${say(r.k0)} m. The planned key is ${v.k > r.k0 ? 'deep enough' : 'too short'}. The full passive push needs some movement of the wall, so many designers count only a part of it.`,
  ],

  refs: ['Lateral earth pressure: Rankine passive pressure, sliding of retaining walls'],

  // Hand-solved: 1; 38.9; 0.561.
  reference_instance: { vars: { N: 220, Pa: 100, u: 0.5, q: 30, g: 18, t: 0.8, k: 0.5 }, answers: ['1.10', '45.6', '0.417'] },

  status: 'verified',
  bank_version: null,
};
