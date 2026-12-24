// MSTE-MAT-FLYASH-001 — concrete with fly ash: water allowed by the water-cement ratio.
// Single item. Original scenario and wording (ROADMAP §3).
import { ashMix } from '../../../js/models/ashMix.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-FLYASH-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Concrete with fly ash: water allowed by the water-cement ratio',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    c: { min: 260, max: 380, step: 10, unit: 'kg' },
    f: { min: 60, max: 130, step: 10, unit: 'kg' },
    k: { min: 0.2, max: 0.4, step: 0.2, unit: '' },
    r: { min: 0.4, max: 0.55, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the ash is less than a third of the cement', test: (v) => v.f <= 0.33 * v.c && v.f >= 0.18 * v.c },
  ],

  stem: 'One cubic meter of concrete has {c} kg of cement and {f} kg of fly ash. For the water-cement ratio, 1 kg of this ash counts as {k} kg of cement. The ratio must not be larger than {r}.',

  figure: null,
  model: ashMix,
  live: null,

  items: [
    {
      ask: 'What is the largest mass of water in 1 m³ of this concrete?',
      pick: 'w', unit: 'kg', sig: 3,
      distractors: [
        { name: 'cementOnly', value: (v, r) => v.r * v.c },
        { name: 'fullAsh', value: (v, r) => v.r * (v.c + v.f) },
        { name: 'restOfAsh', value: (v, r) => v.r * (v.c + (1 - v.k) * v.f) },
        { name: 'subtracted', value: (v, r) => v.r * (v.c - v.k * v.f) },
        { name: 'ashAdded', value: (v, r) => v.r * v.c + v.k * v.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.02 * r.w,
    },
  ],

  solution: (v, r) => [
    `The ash counts as ${v.k}(${v.f}) = ${g(v.k * v.f)} kg of cement.`,
    `Together: ${v.c} + ${g(v.k * v.f)} = ${g(r.b)} kg.`,
    `Water: ${v.r}(${g(r.b)}) = ${say(r.w)} kg. Wet sand and gravel bring part of this water with them, and it must be taken off at the mixer.`,
  ],

  refs: ['Construction materials: mix design with fly ash'],

  // Hand-solved: 0.5(300 + 0.4(80)) = 166.
  reference_instance: { vars: { c: 300, f: 80, k: 0.4, r: 0.5 }, answers: ['166'] },

  status: 'verified',
  bank_version: null,
};
