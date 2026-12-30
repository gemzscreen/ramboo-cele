// PSAD-CODE-NOTCH-001 — notched timber joist: safe reaction, safe uniform load, deepest notch.
// Situation. Original scenario and wording (ROADMAP §3).
import { notchedJoist } from '../../../js/models/notchedJoist.js';
import { figNotchedJoist } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-NOTCH-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.masonry-timber-provisions',
  archetype: 'Notched timber joist: safe reaction, safe uniform load, deepest notch',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 50, max: 150, step: 25, unit: 'mm' },
    d: { min: 200, max: 400, step: 25, unit: 'mm' },
    n: { min: 25, max: 100, step: 5, unit: 'mm' },
    Fv: { min: 0.8, max: 1.6, step: 0.1, unit: 'MPa' },
    L: { min: 3, max: 6, step: 0.5, unit: 'm' },
    w: { min: 2, max: 14, step: 0.5, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the notch is 10 to 25% of the depth', test: (v) => v.n >= 0.1 * v.d && v.n <= 0.25 * v.d },
    { rule: 'the second notch is 4 to 25% of the depth and differs from the first', test: (v) => (() => { try { const r = notchedJoist(v); return r.deep >= 0.04 * v.d && r.deep <= 0.25 * v.d && Math.abs(r.deep - v.n) >= 0.15 * v.n; } catch { return false; } })() },
    { rule: 'bending stays within 10 times the shear stress', test: (v) => (0.75e6 * v.w * v.L ** 2) / (v.b * v.d ** 2) <= 10 * v.Fv },
    { rule: 'the depth is at least twice the width', test: (v) => v.d >= 2 * v.b },
  ],

  stem: 'Floor joists of sawn timber are {b} mm wide and {d} mm deep, on a simple span of {L} m. The allowable shear stress along the grain is {Fv} MPa. To rest on a ledger, the first joist has a square-cornered notch {n} mm deep in its bottom face at each support. With d′ as the depth left above the notch, the safe reaction is (2/3)F<sub>v</sub>bd′(d′/d)². The joists carry uniform loads, and shear is checked with the full reaction. A second joist of the same size and timber must carry {w} kN/m, and its notches are not cut yet. Bending is adequate.',

  figure: figNotchedJoist,
  model: notchedJoist,
  live: null,

  items: [
    {
      ask: 'Determine the safe reaction of the first joist.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutNotchFactor', value: (v, r) => (r.R * v.d ** 2) / r.d1 ** 2 },
        { name: 'leftOutNotch', value: (v, r) => (2 * v.Fv * v.b * v.d) / 3000 },
        { name: 'usedMeanStress', value: (v, r) => 1.5 * r.R },
        { name: 'usedCubeOfFactor', value: (v, r) => (r.R * r.d1) / v.d },
        { name: 'usedNotchDepth', value: (v, r) => (2 * v.Fv * v.b * v.n) / 3000 },
        { name: 'leftOutSquare', value: (v, r) => (r.R * v.d) / r.d1 },
      ],
    },
    {
      ask: 'Determine the uniform load that the first joist can carry in shear.',
      pick: 'wn', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'usedOneSupport', value: (v, r) => r.R / v.L },
        { name: 'leftOutNotch', value: (v, r) => (4 * v.Fv * v.b * v.d) / (3000 * v.L) },
        { name: 'leftOutNotchFactor', value: (v, r) => (r.wn * v.d ** 2) / r.d1 ** 2 },
        { name: 'leftOutSquare', value: (v, r) => (r.wn * v.d) / r.d1 },
        { name: 'usedMeanStress', value: (v, r) => 1.5 * r.wn },
        { name: 'doubledLoad', value: (v, r) => 2 * r.wn },
      ],
    },
    {
      ask: 'How deep may the notches of the second joist be, as limited by shear?',
      pick: 'deep', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveDepthLeft', value: (v, r) => r.dn },
        { name: 'leftOutNotchFactor', value: (v, r) => v.d - r.dn ** 3 / v.d ** 2 },
        { name: 'leftOutSquare', value: (v, r) => v.d - Math.sqrt(r.dn ** 3 / v.d) },
        { name: 'usedQuarterOfDepth', value: (v, r) => v.d / 4 },
        { name: 'usedTenthOfDepth', value: (v, r) => v.d / 10 },
        { name: 'usedMeanStress', value: (v, r) => v.d - r.dn * Math.cbrt(2 / 3) },
        { name: 'halvedIt', value: (v, r) => r.deep / 2 },
        { name: 'gaveFirstNotch', value: (v, r) => v.n },
      ],
      valid: (x, v) => x > 0 && x < v.d / 2,
    },
  ],

  solution: (v, r) => [
    `Depth left: ${v.d} − ${v.n} = ${r.d1} mm. Safe reaction: (2/3)(${v.Fv})(${v.b})(${r.d1})(${r.d1}/${v.d})²/1000 = ${say(r.R)} kN.`,
    `Uniform load: w = 2R/L = 2(${g(r.R)})/${v.L} = ${say(r.wn)} kN/m.`,
    `Second joist: the reaction is ${v.w}(${v.L})/2 = ${g((v.w * v.L) / 2)} kN. Then d′ = ∛[1.5(${g(500 * v.w * v.L)})(${v.d})²/(${v.Fv} × ${v.b})] = ${g(r.dn)} mm.`,
    `Deepest notch: ${v.d} − ${g(r.dn)} = ${say(r.deep)} mm.`,
  ],

  refs: ['NDS 2015, Section 3.4.3.2(a): shear in a bending member notched on its tension face (the American standard behind the wood chapter of the NSCP)'],

  // Hand-solved: 0.6667(1.2)(100)(240)(0.64) = 12.288; 2(12.288)/3 = 8.192; d′ = ∛20250000 = 272.57, 27.4.
  reference_instance: { vars: { b: 100, d: 300, n: 60, Fv: 1.2, L: 3, w: 12 }, answers: ['12.3', '8.19', '27.4'] },

  status: 'verified',
  bank_version: null,
};
