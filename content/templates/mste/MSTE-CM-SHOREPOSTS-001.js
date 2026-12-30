// MSTE-CM-SHOREPOSTS-001 — posts below the forms of a slab: largest distance the other way.
// Single item. Original scenario and wording (ROADMAP §3).
import { shorePosts } from '../../../js/models/shorePosts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-SHOREPOSTS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Posts below the forms of a slab: largest distance the other way',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t: { min: 120, max: 350, step: 10, unit: 'mm' },
    a: { min: 0.9, max: 1.8, step: 0.1, unit: 'm' },
    N: { min: 8, max: 30, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'a usual distance', test: (v) => { let r; try { r = shorePosts(v); } catch { return false; } return r.b >= 0.8 && r.b <= 2; } },
  ],

  stem: 'A concrete slab of {t} mm is cast on forms that rest on steel posts. The posts stand {a} m apart in one direction. One post may carry {N} kN. Count 25 kN/m³ for the fresh concrete with its bars, 0.5 kPa for the forms and 2.4 kPa for workers and equipment.',

  figure: null,
  model: shorePosts,
  live: null,

  items: [
    {
      ask: 'At what distance in the other direction would each post carry just its allowed load?',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'concreteOnly', value: (v, r) => (1000 * v.N) / (25 * v.t * v.a) },
        { name: 'noWorkers', value: (v, r) => v.N / (((25 * v.t) / 1000 + 0.5) * v.a) },
        { name: 'noForms', value: (v, r) => v.N / (((25 * v.t) / 1000 + 2.4) * v.a) },
        { name: 'square', value: (v, r) => Math.sqrt(v.N / r.w) },
        { name: 'noDistance', value: (v, r) => v.N / r.w },
        { name: 'water', value: (v, r) => v.N / (((9.81 * v.t) / 1000 + 2.9) * v.a) },
        { name: 'half', value: (v, r) => r.b / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.035 * r.b,
    },
  ],

  solution: (v, r) => [
    `Load: 25(${v.t / 1000}) + 0.5 + 2.4 = ${g(r.w)} kPa.`,
    `One post carries the area ${v.a} × b. ${g(r.w)}(${v.a})b = ${v.N} gives b = ${say(r.b)} m.`,
    `On the site the distance is rounded down. The forms and beams above the posts must also span this distance, and the posts need braces against sideways movement. Many collapses of forms begin with missing braces.`,
  ],

  refs: ['Construction methods: shoring of slabs'],

  // Hand-solved: 200 mm, 1.2 m, 12 kN: 1.2658.
  reference_instance: { vars: { t: 200, a: 1.2, N: 12 }, answers: ['1.27'] },

  status: 'verified',
  bank_version: null,
};
