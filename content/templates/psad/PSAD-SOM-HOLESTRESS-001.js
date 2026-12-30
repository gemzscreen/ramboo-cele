// PSAD-SOM-HOLESTRESS-001 — flat bar with a hole in tension: largest stress beside the hole, load at first yielding, load at which the whole net section yields.
// Situation. Original scenario and wording (ROADMAP §3).
import { holeStress } from '../../../js/models/holeStress.js';
import { figHoleStress } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-HOLESTRESS-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Flat bar with a hole in tension: largest stress beside the hole, load at first yielding, load at which the whole net section yields',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 80, max: 200, step: 10, unit: 'mm' },
    d: { min: 16, max: 60, step: 2, unit: 'mm' },
    t: { min: 8, max: 20, step: 2, unit: 'mm' },
    K: { min: 2.15, max: 2.65, step: 0.05, unit: '' },
    P: { min: 30, max: 300, step: 2, unit: 'kN' },
  },
  constraints: [
    { rule: 'the factor fits the hole', test: (v) => Math.abs(v.K - (3 - 3.13 * (v.d / v.b) + 3.66 * (v.d / v.b) ** 2 - 1.53 * (v.d / v.b) ** 3)) <= 0.03 },
    { rule: 'the bar is still elastic', test: (v) => { let r; try { r = holeStress(v); } catch { return false; } return r.s >= 90 && r.s <= 235; } },
  ],

  stem: 'A flat steel bar {b} mm wide and {t} mm thick has a round hole of {d} mm on its center line. It carries a steady pull. The steel yields at 248 MPa. The stress is not even beside the hole. While the steel is elastic, its largest value is {K} times the mean stress on the net section.',

  figure: figHoleStress,
  model: holeStress,
  live: null,

  items: [
    {
      ask: 'What is the largest stress under a pull of {P} kN?',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'meanStress', value: (v, r) => r.m },
        { name: 'grossSection', value: (v, r) => (1000 * v.P * v.K) / (v.b * v.t) },
        { name: 'grossMean', value: (v, r) => (1000 * v.P) / (v.b * v.t) },
        { name: 'twiceTheHole', value: (v, r) => (1000 * v.P * v.K) / ((v.b - 2 * v.d) * v.t) },
        { name: 'factorPlusOne', value: (v, r) => r.m * (v.K + 1) },
        { name: 'factorThree', value: (v, r) => 3 * r.m },
        { name: 'factorLessOne', value: (v, r) => r.m * (v.K - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'At what pull does the steel start to yield?',
      pick: 'Y', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noFactor', value: (v, r) => r.U },
        { name: 'grossSection', value: (v, r) => (0.248 * v.b * v.t) / v.K },
        { name: 'twiceTheHole', value: (v, r) => (0.248 * (v.b - 2 * v.d) * v.t) / v.K },
        { name: 'factorThree', value: (v, r) => r.U / 3 },
        { name: 'factorLessOne', value: (v, r) => r.U / (v.K - 1) },
        { name: 'grossNoFactor', value: (v, r) => 0.248 * v.b * v.t },
        { name: 'halfOfNet', value: (v, r) => r.U / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
    {
      ask: 'At what pull does the whole net section yield? Neglect any gain of strength of the steel after yielding.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'grossSection', value: (v, r) => 0.248 * v.b * v.t },
        { name: 'firstYield', value: (v, r) => r.Y },
        { name: 'twiceTheHole', value: (v, r) => 0.248 * (v.b - 2 * v.d) * v.t },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.U },
        { name: 'roundHole', value: (v, r) => 0.248 * (v.b - (Math.PI * v.d) / 4) * v.t },
        { name: 'meanOfTwo', value: (v, r) => (r.U + r.Y) / 2 },
        { name: 'halfHole', value: (v, r) => 0.248 * (v.b - v.d / 2) * v.t },
        { name: 'withFactorTwice', value: (v, r) => (r.U * (v.K + 1)) / v.K },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
  ],

  solution: (v, r) => [
    `Net section: (${v.b} − ${v.d})(${v.t}) = ${g(r.a)} mm². Mean stress: ${1000 * v.P}/${g(r.a)} = ${g(r.m)} MPa. Largest stress, at the edge of the hole: ${v.K}(${g(r.m)}) = ${say(r.s)} MPa.`,
    `The edge of the hole yields first: ${v.K}P/${g(r.a)} = 248, so P = ${g(248 * r.a)}/${v.K} N = ${say(r.Y)} kN.`,
    `Steel that yields keeps its stress and lets the steel beside it take more. When all of the net section has 248 MPa, P = 248(${g(r.a)}) = ${say(r.U)} kN, ${v.K} times the load at first yielding. So the codes leave this factor out for ductile steel under steady loads. They check the gross section with F<sub>y</sub> and the net section with the tensile strength F<sub>u</sub>. Under loads that repeat many times the factor counts, because a crack can start at the hole.`,
  ],

  refs: ['Strength of materials: stress concentration'],

  // Hand-solved: 800 mm2; 80 MPa; 2.5(80) = 200; 248(800) = 198.4 kN; /2.5 = 79.36.
  reference_instance: { vars: { b: 100, d: 20, t: 10, K: 2.5, P: 64 }, answers: ['200', '79.4', '198'] },

  status: 'verified',
  bank_version: null,
};
