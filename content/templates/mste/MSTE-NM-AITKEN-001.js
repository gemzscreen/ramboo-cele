// MSTE-NM-AITKEN-001 — repeated calculation that settles slowly: better value from three results by Aitken’s method.
// Single item. Original scenario and wording (ROADMAP §3).
import { aitkenValue } from '../../../js/models/aitkenValue.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-NM-AITKEN-001',
  subject: 'MSTE',
  topic: 'Numerical Methods',
  topic_id: 'mste.numerical-methods',
  subtopic_id: 'mste.numerical-methods.root-finding',
  archetype: 'Repeated calculation that settles slowly: better value from three results by Aitken’s method',
  format: 'single',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    x: { min: 1, max: 2.5, step: 0.01, unit: 'm' },
    p: { min: 100, max: 400, step: 10, unit: 'mm' },
    q: { min: 30, max: 300, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'steps that become smaller', test: (v) => v.q >= 0.3 * v.p && v.q <= 0.75 * v.p },
  ],

  stem: 'The depth of water behind a gate is found by repeated calculation. The first result is {x} m. The second result is {p} mm larger than the first, and the third is {q} mm larger than the second.',

  figure: null,
  model: aitkenValue,
  live: null,

  items: [
    {
      ask: 'What better value of the depth does Aitken’s method give?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'thirdResult', value: (v, r) => v.x + (v.p + v.q) / 1000 },
        { name: 'oneMoreStep', value: (v, r) => v.x + (v.p + v.q + (v.q * v.q) / v.p) / 1000 },
        { name: 'addedToThird', value: (v, r) => r.y + (v.p + v.q) / 1000 },
        { name: 'fromFirstOnly', value: (v, r) => v.x + (v.q * v.q) / (v.p - v.q) / 1000 },
        { name: 'sameStepAgain', value: (v, r) => v.x + (v.p + 2 * v.q) / 1000 },
        { name: 'meanOfThree', value: (v, r) => v.x + (2 * v.p + v.q) / 3000 },
        { name: 'addedToSecond', value: (v, r) => r.y + v.p / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
  ],

  solution: (v, r) => [
    `The steps are ${v.p} mm and ${v.q} mm. Each step is about ${v.q}/${v.p} = ${g(v.q / v.p)} of the one before, and Aitken’s method takes this ratio for all later steps.`,
    `All steps together: ${v.p}/(1 − ${g(v.q / v.p)}) = ${g((v.p * v.p) / (v.p - v.q))} mm.`,
    `Depth: ${v.x} + ${g((v.p * v.p) / (v.p - v.q) / 1000)} = ${say(r.y)} m. The usual formula, x<sub>1</sub> − (Δx<sub>1</sub>)²/(Δx<sub>2</sub> − Δx<sub>1</sub>), is the same. The third result alone is still ${g((v.q * v.q) / (v.p - v.q))} mm lower.`,
  ],

  refs: ['Numerical methods: Aitken’s delta-squared method'],

  // Hand-solved: 1.2 + 0.09/0.12 = 1.95.
  reference_instance: { vars: { x: 1.2, p: 300, q: 180 }, answers: ['1.95'] },

  status: 'verified',
  bank_version: null,
};
