// PSAD-RC-CONCRETEHANGER-001 — concrete hanger in pure tension: pull at the first crack, steel stress just after it, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { concreteHanger } from '../../../js/models/concreteHanger.js';
import { figConcreteHanger } from '../../../js/figures/kTrussAndTie.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-CONCRETEHANGER-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.serviceability',
  archetype: 'Concrete hanger in pure tension: pull at the first crack, steel stress just after it, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 200, max: 400, step: 25, unit: 'mm' },
    N: { min: 4, max: 12, step: 4, unit: '' },
    d: { min: 16, max: 28, step: 1, unit: 'mm' },
    t: { min: 1.6, max: 2.4, step: 0.1, unit: 'MPa' },
    y: { min: 275, max: 415, step: 140, unit: 'MPa' },
    m: { min: 7, max: 9, step: 0.5, unit: '' },
  },
  constraints: [
    { rule: 'usual share of steel', test: (v) => { let r; try { r = concreteHanger(v); } catch { return false; } return r.A >= 0.012 * v.a * v.a && r.A <= 0.045 * v.a * v.a; } },
    { rule: 'the steel does not yield at the first crack', test: (v) => { let r; try { r = concreteHanger(v); } catch { return false; } return r.f <= 0.7 * v.y; } },
    { rule: 'the hanger is stronger than its first crack', test: (v) => { let r; try { r = concreteHanger(v); } catch { return false; } return r.P >= 1.2 * r.C; } },
    { rule: 'bar sizes on the market', test: (v) => [16, 20, 25, 28].includes(v.d) },
    { rule: 'bars that fit', test: (v) => v.N <= 8 || v.a >= 300 },
  ],

  stem: 'A floor hangs from a square concrete member of {a} mm × {a} mm in pure tension. It has {N} deformed bars of {d} mm along its length, with F<sub>y</sub> = {y} MPa. The concrete cracks at a tensile stress of {t} MPa. The ratio of the moduli of elasticity of steel and concrete is {m}. Neglect shrinkage.',

  figure: figConcreteHanger,
  model: concreteHanger,
  live: null,

  items: [
    {
      ask: 'At what pull does the first crack open?',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'concreteOnly', value: (v, r) => (v.t * v.a * v.a) / 1000 },
        { name: 'steelNotDeducted', value: (v, r) => (v.t * (v.a * v.a + v.m * r.A)) / 1000 },
        { name: 'netConcrete', value: (v, r) => (v.t * (v.a * v.a - r.A)) / 1000 },
        { name: 'steelOnly', value: (v, r) => (v.t * v.m * r.A) / 1000 },
        { name: 'twiceSteel', value: (v, r) => (v.t * (v.a * v.a + 2 * v.m * r.A)) / 1000 },
        { name: 'steelMinus', value: (v, r) => (v.t * (v.a * v.a - (v.m - 1) * r.A)) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.012 * r.C,
    },
    {
      ask: 'What is the stress in the bars at the crack just after it opens, under the same pull?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'justBefore', value: (v, r) => r.s },
        { name: 'concreteShareOnly', value: (v, r) => (v.t * v.a * v.a) / r.A - r.s },
        { name: 'added', value: (v, r) => r.f - r.s },
        { name: 'sumOfBoth', value: (v, r) => r.f + r.s },
        { name: 'yield', value: (v, r) => v.y },
        { name: 'allowable', value: (v, r) => 0.6 * v.y },
        { name: 'half', value: (v, r) => r.f / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'Determine the design tensile strength of the member by NSCP 2015.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.P / 0.9 },
        { name: 'columnPhi', value: (v, r) => (0.65 * v.y * r.A) / 1000 },
        { name: 'concreteAdded', value: (v, r) => r.P + (0.9 * v.t * (v.a * v.a - r.A)) / 1000 },
        { name: 'firstCrack', value: (v, r) => r.C },
        { name: 'tiedFactor', value: (v, r) => 0.8 * r.P },
        { name: 'shearPhi', value: (v, r) => (0.75 * v.y * r.A) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `A<sub>s</sub> = ${v.N}(π/4)(${v.d})² = ${g(r.A)} mm². Until the crack the steel and the concrete stretch alike, so the steel counts ${v.m} times. Transformed area: ${v.a}² + (${v.m} − 1)(${g(r.A)}) = ${g(v.a * v.a + (v.m - 1) * r.A)} mm². Pull: ${v.t}(${g(v.a * v.a + (v.m - 1) * r.A)})/1000 = ${say(r.C)} kN.`,
    `At the crack the bars carry everything: ${g(1000 * r.C)}/${g(r.A)} = ${say(r.f)} MPa. Just before, the stress was only ${v.m}(${v.t}) = ${g(r.s)} MPa. With too little steel the bars would yield at once, and the crack would open wide without warning.`,
    `The concrete gives no strength in tension: φP<sub>n</sub> = 0.90(${v.y})(${g(r.A)})/1000 = ${say(r.P)} kN.`,
  ],

  refs: ['NSCP 2015 Section 422.4.3: axial tension; transformed section'],

  // Hand-solved: 300 mm, 8 bars of 20, 2 MPa, 415 MPa, 8: 215.19; 85.62; 938.7.
  reference_instance: { vars: { a: 300, N: 8, d: 20, t: 2, y: 415, m: 8 }, answers: ['215', '85.6', '939'] },

  status: 'verified',
  bank_version: null,
};
