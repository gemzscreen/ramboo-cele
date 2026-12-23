// MSTE-NM-BLEND-001 — three equations: shares of three aggregates in a blend.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { threeBlend } from '../../../js/models/threeBlend.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-BLEND-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.linear-systems',
  archetype: 'Three equations: shares of three aggregates in a blend',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    p: { min: 40, max: 60, step: 5, unit: '%' },
    q: { min: 30, max: 60, step: 5, unit: '%' },
    P1: { min: 45, max: 60, step: 5, unit: '%' },
    P2: { min: 10, max: 18, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'each aggregate makes at least 12% of the blend', test: (v) => { let r; try { r = threeBlend(v); } catch { return false; } return Math.min(r.A, r.B, r.C) >= 12; } },
    { rule: 'the three shares differ by at least 2 points', test: (v) => { let r; try { r = threeBlend(v); } catch { return false; } return Math.min(Math.abs(r.A - r.B), Math.abs(r.B - r.C), Math.abs(r.A - r.C)) >= 2; } },
  ],

  stem: 'Three aggregates are blended by weight for an asphalt mix. Of aggregate A, 5% passes the 4.75 mm sieve and nothing passes the 0.30 mm sieve. Of aggregate B, {p}% and 5% pass these sieves, and of aggregate C, 100% and {q}%. The blend must have {P1}% passing the 4.75 mm sieve and {P2}% passing the 0.30 mm sieve.',

  figure: null,
  model: threeBlend,
  live: null,

  items: [
    {
      ask: 'What percent of the blend must be aggregate A?',
      pick: 'A', unit: '%', sig: 3,
      distractors: [
        { name: 'gaveB', value: (v, r) => r.B },
        { name: 'gaveC', value: (v, r) => r.C },
        { name: 'leftOutB', value: (v, r) => (100 * (100 - v.P1)) / 95 },
        { name: 'tookTheRest', value: (v, r) => 100 - v.P1 - v.P2 },
        { name: 'leftOutFinesOfB', value: (v, r) => 100 - (100 * v.P2) / v.q - (100 * (v.P1 - 5 - (95 * v.P2) / v.q)) / (v.p - 5) },
      ],
    },
  ],

  solution: (v, r) => [
    `Let A, B and C be the shares in percent. A + B + C = 100.`,
    `4.75 mm sieve: 0.05A + ${v.p / 100}B + C = ${v.P1}. 0.30 mm sieve: 0.05B + ${v.q / 100}C = ${v.P2}.`,
    `Put A = 100 − B − C in the second equation: ${g((v.p - 5) / 100)}B + 0.95C = ${v.P1 - 5}.`,
    `Solve this with the third equation: B = [${v.P1 - 5}(${v.q / 100}) − 0.95(${v.P2})]/[${g((v.p - 5) / 100)}(${v.q / 100}) − 0.95(0.05)] = ${g(r.B)}% and C = ${g(r.C)}%.`,
    `A = 100 − ${g(r.B)} − ${g(r.C)} = ${say(r.A)}%.`,
  ],

  refs: ['Linear systems: elimination or Cramer’s rule'],

  // Hand-solved: 0.45B + 0.95C = 45; 0.05B + 0.4C = 13; B = 5.65/0.1325 = 42.64, C = 27.17, A = 30.19.
  reference_instance: { vars: { p: 50, q: 40, P1: 50, P2: 13 }, answers: ['30.2'] },

  status: 'verified',
  bank_version: null,
};
