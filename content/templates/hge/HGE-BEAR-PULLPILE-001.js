// HGE-BEAR-PULLPILE-001 — bored pile in clay that is pulled up: friction, allowable pull, length for a given pull.
// Situation. Original scenario and wording (ROADMAP §3).
import { pulledPile } from '../../../js/models/pulledPile.js';
import { figPulledPile } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-PULLPILE-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Bored pile in clay that is pulled up: friction, allowable pull, length for a given pull',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 0.4, max: 0.8, step: 0.1, unit: 'm' },
    L: { min: 8, max: 16, step: 1, unit: 'm' },
    c: { min: 50, max: 110, step: 5, unit: 'kPa' },
    a: { min: 0.45, max: 0.6, step: 0.05, unit: '' },
    F: { min: 2.5, max: 3, step: 0.5, unit: '' },
    T: { min: 200, max: 900, step: 20, unit: 'kN' },
  },
  constraints: [
    { rule: 'the wanted pull differs clearly from the allowable one, and the new length fits', test: (v) => { let r; try { r = pulledPile(v); } catch { return false; } return Math.abs(r.P - v.T) >= 0.12 * v.T && r.Ln >= 6 && r.Ln <= 22; } },
  ],

  stem: 'A tower for a power line pulls up on one of its bored piles when the wind blows. The pile is {d} m in diameter and {L} m long, all in clay with an undrained strength of {c} kPa. The adhesion factor is {a}. The concrete weighs 24 kN/m³. There is no groundwater, and nothing holds the tip.',

  figure: figPulledPile,
  model: pulledPile,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate friction along the pile.',
      pick: 'Qs', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutAdhesion', value: (v, r) => r.Qs / v.a },
        { name: 'withTip', value: (v, r) => r.Qs + (9 * v.c * Math.PI * v.d * v.d) / 4 },
        { name: 'radius', value: (v, r) => r.Qs / 2 },
        { name: 'squarePile', value: (v, r) => (4 * r.Qs) / Math.PI },
        { name: 'safeOne', value: (v, r) => r.Qs / v.F },
        { name: 'leftOutPi', value: (v, r) => r.Qs / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Qs) >= 0.03 * r.Qs,
    },
    {
      ask: 'Determine the allowable pull. Divide the friction by a factor of safety of {F}, then add the whole weight of the pile, not divided.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => r.Qs / v.F },
        { name: 'weightTaken', value: (v, r) => r.Qs / v.F - r.W },
        { name: 'noSafety', value: (v, r) => r.Qs + r.W },
        { name: 'weightOverSafety', value: (v, r) => (r.Qs + r.W) / v.F },
        { name: 'weightTwice', value: (v, r) => r.Qs / v.F + 2 * r.W },
        { name: 'usedTwo', value: (v, r) => r.Qs / 2 + r.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'How long must the pile be to carry a pull of {T} kN with the same safety?',
      pick: 'Ln', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutWeight', value: (v, r) => (v.T * v.F * v.L) / r.Qs },
        { name: 'noSafety', value: (v, r) => (v.T * v.L) / (r.Qs + r.W) },
        { name: 'upsideDown', value: (v, r) => (v.L * r.P) / v.T },
        { name: 'weightTaken', value: (v, r) => (v.T * v.L) / (r.Qs / v.F - r.W) },
        { name: 'oneFourthMore', value: (v, r) => 1.25 * r.Ln },
        { name: 'sameLength', value: (v, r) => v.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Ln) >= 0.03 * r.Ln,
    },
  ],

  solution: (v, r) => [
    `Q<sub>s</sub> = αc<sub>u</sub>(πdL) = ${v.a}(${v.c})(π)(${v.d})(${v.L}) = ${say(r.Qs)} kN. The clay under the tip cannot pull, so it adds nothing.`,
    `The pile weighs 24(π/4)(${v.d})²(${v.L}) = ${g(r.W)} kN. ${g(r.Qs)}/${v.F} + ${g(r.W)} = ${say(r.P)} kN.`,
    `Friction and weight both grow with the length. One meter carries ${g(r.P)}/${v.L} = ${g(r.P / v.L)} kN, so L = ${v.T}/${g(r.P / v.L)} = ${say(r.Ln)} m. The bars must run down the whole pile, because concrete alone would crack under the pull.`,
  ],

  refs: ['Geotechnical: piles in tension, alpha method'],

  // Hand-solved: 754; 434; 13.8.
  reference_instance: { vars: { d: 0.5, L: 12, c: 80, a: 0.5, F: 2.5, T: 500 }, answers: ['754', '358', '16.8'] },

  status: 'verified',
  bank_version: null,
};
