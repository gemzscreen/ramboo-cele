// MSTE-NM-BAND-001 — three equations with a band matrix: last unknown by elimination.
// Single item. Original scenario and wording (ROADMAP §3).
import { threeSprings } from '../../../js/models/threeSprings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-BAND-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Three equations with a band matrix: last unknown by elimination',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 6, max: 14, step: 1, unit: '' },
    b: { min: 2, max: 6, step: 1, unit: '' },
    c: { min: 7, max: 15, step: 1, unit: '' },
    d: { min: 3, max: 7, step: 1, unit: '' },
    e: { min: 6, max: 14, step: 1, unit: '' },
    P: { min: 20, max: 90, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the parts that are taken away matter', test: (v) => { const u = v.c - (v.b * v.b) / v.a; const w = v.e - (v.d * v.d) / u; return v.a > v.b && v.c >= v.b + v.d && v.e > v.d && u >= 0.4 * v.c && u <= 0.9 * v.c && w >= 0.4 * v.e && w <= 0.85 * v.e; } },
  ],

  stem: 'The movements x, y and z of three joints, in mm, follow from these equations, with forces in kN: {a}x − {b}y = 0, −{b}x + {c}y − {d}z = 0 and −{d}y + {e}z = {P}.',

  figure: null,
  model: threeSprings,
  live: null,

  items: [
    {
      ask: 'Determine z.',
      pick: 'z', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutOthers', value: (v, r) => v.P / v.e },
        { name: 'oneStepOnly', value: (v, r) => v.P / (v.e - (v.d * v.d) / v.c) },
        { name: 'wrongSign', value: (v, r) => v.P / (v.e + (v.d * v.d) / r.u) },
        { name: 'gaveY', value: (v, r) => r.y },
        { name: 'gaveX', value: (v, r) => r.x },
        { name: 'subtractedOnly', value: (v, r) => v.P / Math.abs(v.e - v.d + 1e-9) },
        { name: 'wrongFirstSign', value: (v, r) => v.P / Math.abs(v.e - (v.d * v.d) / (v.c + (v.b * v.b) / v.a)) },
        { name: 'pivotAsAnswer', value: (v, r) => r.w },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.03 * r.z,
    },
  ],

  solution: (v, r) => [
    `From the first equation, x = ${v.b}y/${v.a}. The second becomes (${v.c} − ${v.b}²/${v.a})y = ${v.d}z, or ${g(r.u)}y = ${v.d}z.`,
    `So y = ${g(v.d / r.u)}z. The third becomes (${v.e} − ${v.d}²/${g(r.u)})z = ${v.P}, or ${g(r.w)}z = ${v.P}.`,
    `z = ${say(r.z)} mm. With it, y = ${g(r.y)} and x = ${g(r.x)} mm.`,
  ],

  refs: ['Numerical methods: Gauss elimination'],

  // Hand-solved: pivots 4, 4, 2.
  reference_instance: { vars: { a: 8, b: 4, c: 10, d: 4, e: 6, P: 30 }, answers: ['7.50'] },

  status: 'verified',
  bank_version: null,
};
