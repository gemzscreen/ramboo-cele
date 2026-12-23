// MSTE-HWY-SN-001 — subbase thickness from the structural number of a flexible pavement.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { structuralNumber } from '../../../js/models/structuralNumber.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-SN-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-design',
  archetype: 'Subbase thickness from the structural number of a flexible pavement',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    SN: { min: 3.4, max: 5.2, step: 0.1, unit: '' },
    a1: { min: 0.4, max: 0.44, step: 0.02, unit: '' },
    D1: { min: 75, max: 125, step: 25, unit: 'mm' },
    a2: { min: 0.12, max: 0.14, step: 0.01, unit: '' },
    m2: { min: 0.8, max: 1.1, step: 0.1, unit: '' },
    D2: { min: 150, max: 250, step: 25, unit: 'mm' },
    a3: { min: 0.09, max: 0.11, step: 0.01, unit: '' },
    m3: { min: 0.8, max: 1.1, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'subbase between 150 and 450 mm', test: (v) => { const k = ((v.SN - (v.a1 * v.D1 + v.a2 * v.m2 * v.D2) / 25.4) * 25.4) / (v.a3 * v.m3); return k >= 150 && k <= 450; } },
    { rule: 'leaving out drainage changes the answer by 6% or more', test: (v) => { const s = v.SN * 25.4 - v.a1 * v.D1; const a = (s - v.a2 * v.m2 * v.D2) / (v.a3 * v.m3); const b = (s - v.a2 * v.D2) / v.a3; return Math.abs(a / b - 1) >= 0.06; } },
    { rule: 'drainage of base and subbase is not perfect in both', test: (v) => !(v.m2 === 1 && v.m3 === 1) },
  ],

  stem: 'A flexible pavement needs a structural number of {SN}. The asphalt surface is {D1} mm thick with a layer coefficient of {a1}. The crushed stone base is {D2} mm thick with a layer coefficient of {a2} and a drainage coefficient of {m2}. The subbase has a layer coefficient of {a3} and a drainage coefficient of {m3}. The layer coefficients are for each inch of thickness (25.4 mm).',

  figure: null,
  model: structuralNumber,
  live: null,

  items: [
    {
      ask: 'Determine the thickness of subbase that is needed.',
      pick: 'D3', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutDrainage', value: (v, r) => (v.SN * 25.4 - v.a1 * v.D1 - v.a2 * v.D2) / v.a3 },
        { name: 'leftOutBase', value: (v, r) => (v.SN * 25.4 - v.a1 * v.D1) / (v.a3 * v.m3) },
        { name: 'leftOutSurface', value: (v, r) => (v.SN * 25.4 - v.a2 * v.m2 * v.D2) / (v.a3 * v.m3) },
        { name: 'leftOutSubbaseDrainage', value: (v, r) => r.D3 * v.m3 },
        { name: 'usedBaseCoefficient', value: (v, r) => (r.n3 * 25.4) / (v.a2 * v.m2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Surface: ${v.a1}(${v.D1}/25.4) = ${g(r.n1)}. Base: ${v.a2}(${v.m2})(${v.D2}/25.4) = ${g(r.n2)}.`,
    `The subbase must supply ${v.SN} − ${g(r.n1)} − ${g(r.n2)} = ${g(r.n3)}.`,
    `D₃ = ${g(r.n3)}/(${v.a3} × ${v.m3}) = ${g(r.D3 / 25.4)} in = ${f(r.D3)} mm.`,
  ],

  refs: ['AASHTO Guide for Design of Pavement Structures (1993): SN = a1D1 + a2m2D2 + a3m3D3'],

  // Hand-solved: 1.73228 + 0.99213 = 2.72441; 1.27559/0.099 = 12.885 in = 327.3 mm.
  reference_instance: { vars: { SN: 4, a1: 0.44, D1: 100, a2: 0.14, m2: 0.9, D2: 200, a3: 0.11, m3: 0.9 }, answers: ['327'] },

  status: 'verified',
  bank_version: null,
};
