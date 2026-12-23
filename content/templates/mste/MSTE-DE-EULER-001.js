// MSTE-DE-EULER-001 — cauchy-Euler equation with two real powers: value at a point.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { cauchyEuler } from '../../../js/models/cauchyEuler.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-EULER-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Cauchy-Euler equation with two real powers: value at a point',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    a: { min: -3, max: 3, step: 1, unit: '' },
    b: { min: -12, max: -2, step: 1, unit: '' },
    y0: { min: 1, max: 6, step: 1, unit: '' },
    s: { min: -4, max: 6, step: 1, unit: '' },
    x: { min: 1.5, max: 3, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'both powers are whole numbers', test: (v) => Number.isInteger(Math.sqrt((v.a - 1) ** 2 - 4 * v.b)) && (1 - v.a + Math.sqrt((v.a - 1) ** 2 - 4 * v.b)) % 2 === 0 },
    { rule: 'both parts of the solution count, and a is not zero', test: (v) => { let r; try { r = cauchyEuler(v); } catch { return false; } return v.a !== 0 && Math.abs(r.c1) >= 0.2 && Math.abs(r.c2) >= 0.2 && r.m1 <= 4 && Math.abs(r.c2 * v.x ** r.m2) >= 0.06 * r.y && r.y >= 1 && r.y <= 200; } },
  ],

  stem: 'A function y satisfies the differential equation x²y″ {a:term}xy′ {b:term}y = 0 for x > 0. At x = 1, y = {y0} and y′ = {s:signed}.',

  figure: null,
  model: cauchyEuler,
  live: null,

  items: [
    {
      ask: 'Determine y at x = {x}.',
      pick: 'y', unit: '', sig: 3,
      distractors: [
        { name: 'usedExponentials', value: (v, r) => r.c1 * Math.exp(r.m1 * (v.x - 1)) + r.c2 * Math.exp(r.m2 * (v.x - 1)) },
        { name: 'swappedConstants', value: (v, r) => r.c2 * v.x ** r.m1 + r.c1 * v.x ** r.m2 },
        { name: 'usedFirstPowerOnly', value: (v, r) => v.y0 * v.x ** r.m1 },
        { name: 'usedFirstTermOnly', value: (v, r) => r.c1 * v.x ** r.m1 },
        { name: 'usedStraightLine', value: (v, r) => v.y0 + v.s * (v.x - 1) },
        { name: 'addedConstants', value: (v, r) => v.y0 * v.x ** r.m1 + v.y0 * v.x ** r.m2 },
        { name: 'leftOutSlope', value: (v, r) => (v.y0 * (v.x ** r.m1 + v.x ** r.m2)) / 2 },
      ],
      valid: (x) => x > 0 && x < 2000,
    },
  ],

  solution: (v, r) => [
    `Try y = x<sup>m</sup>: m(m − 1) ${v.a < 0 ? '−' : '+'} ${Math.abs(v.a) === 1 ? '' : Math.abs(v.a)}m − ${-v.b} = 0, or m²${v.a === 1 ? '' : (v.a < 1 ? ' − ' : ' + ') + (Math.abs(v.a - 1) === 1 ? '' : Math.abs(v.a - 1)) + 'm'} − ${-v.b} = 0.`,
    `Powers: m = ${String(r.m1).replace('-', '−')} and m = ${String(r.m2).replace('-', '−')}, so y = Ax<sup>${String(r.m1).replace('-', '−')}</sup> + Bx<sup>${String(r.m2).replace('-', '−')}</sup>.`,
    `At x = 1: A + B = ${v.y0} and (${String(r.m1).replace('-', '−')})A + (${String(r.m2).replace('-', '−')})B = ${String(v.s).replace('-', '−')}. So A = ${g(r.c1).replace('-', '−')} and B = ${g(r.c2).replace('-', '−')}.`,
    `At x = ${v.x}: y = ${g(r.c1 * v.x ** r.m1).replace('-', '−')} + (${g(r.c2 * v.x ** r.m2).replace('-', '−')}) = ${say(r.y)}.`,
  ],

  refs: ['Differential equations: Cauchy-Euler equation'],

  // Hand-solved: a = 2, b = −6: m² + m − 6 = 0, m = 2 and −3; A + B = 5, 2A − 3B = 0: A = 3, B = 2; 3(2.25) + 2/3.375 = 7.34.
  reference_instance: { vars: { a: 2, b: -6, y0: 5, s: 0, x: 1.5 }, answers: ['7.34'] },

  status: 'verified',
  bank_version: null,
};
