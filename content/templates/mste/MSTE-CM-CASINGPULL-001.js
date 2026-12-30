// MSTE-CM-CASINGPULL-001 — bored pile with a steel casing that is pulled out: drop of the fresh concrete.
// Single item. Original scenario and wording (ROADMAP §3).
import { casingPull } from '../../../js/models/casingPull.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-CASINGPULL-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Bored pile with a steel casing that is pulled out: drop of the fresh concrete',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 700, max: 1450, step: 10, unit: 'mm' },
    D: { min: 740, max: 1520, step: 10, unit: 'mm' },
    h: { min: 6, max: 20, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'a wall of 10 to 30 mm', test: (v) => v.D - v.d >= 20 && v.D - v.d <= 60 },
  ],

  stem: 'A bored pile is cast in a steel casing with an inside diameter of {d} mm and an outside diameter of {D} mm, which reaches to the bottom of the hole. The fresh concrete stands {h} m high in the casing. Then the whole casing is pulled out, and the concrete fills the space that the steel leaves. The bars are neglected, and the ground keeps the shape of the hole.',

  figure: null,
  model: casingPull,
  live: null,

  items: [
    {
      ask: 'How far does the top of the concrete drop?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'diameterOnly', value: (v, r) => 1000 * v.h * (1 - v.d / v.D) },
        { name: 'ofInside', value: (v, r) => 1000 * v.h * ((v.D / v.d) ** 2 - 1) },
        { name: 'half', value: (v, r) => r.s / 2 },
        { name: 'wallOnce', value: (v, r) => 1000 * v.h * (1 - (((v.d + v.D) / 2 / v.D) ** 2)) },
        { name: 'twice', value: (v, r) => 2 * r.s },
        { name: 'cube', value: (v, r) => 1000 * v.h * (1 - (v.d / v.D) ** 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
  ],

  solution: (v, r) => [
    `The volume stays the same. The height falls with the square of the diameters: H = ${v.h}(${v.d}/${v.D})² = ${g(r.H)} m.`,
    `Drop: ${v.h} − ${g(r.H)} = ${g(r.s / 1000)} m = ${say(r.s)} mm.`,
    `The casing must hold this much extra concrete before it is pulled. Otherwise the top of the pile ends too low, or soil and water get into the shaft.`,
  ],

  refs: ['Construction methods: bored piles'],

  // Hand-solved: 950 and 1000 mm, 12 m: 1170.
  reference_instance: { vars: { d: 950, D: 1000, h: 12 }, answers: ['1170'] },

  status: 'verified',
  bank_version: null,
};
