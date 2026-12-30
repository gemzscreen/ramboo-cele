// PSAD-SOM-LEAFSPRING-001 — leaf spring: bending stress, deflection, curve of the leaves before loading.
// Situation. Original scenario and wording (ROADMAP §3).
import { leafSpring } from '../../../js/models/leafSpring.js';
import { figLeafSpring } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-LEAFSPRING-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Leaf spring: bending stress, deflection, curve of the leaves before loading',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 800, max: 1400, step: 50, unit: 'mm' },
    b: { min: 50, max: 100, step: 5, unit: 'mm' },
    t: { min: 6, max: 14, step: 1, unit: 'mm' },
    n: { min: 5, max: 12, step: 1, unit: '' },
    P: { min: 4, max: 30, step: 0.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the stress suits spring steel', test: (v) => { let r; try { r = leafSpring(v); } catch { return false; } return r.s >= 250 && r.s <= 550; } },
    { rule: 'the spring bends clearly', test: (v) => { let r; try { r = leafSpring(v); } catch { return false; } return r.y >= 0.02 * v.L && r.y <= 0.09 * v.L; } },
    { rule: 'the leaves have a common shape', test: (v) => v.b >= 6 * v.t && v.b <= 10 * v.t },
  ],

  stem: 'The spring of a truck is made of {n} steel leaves, one on top of the other. Each leaf is {b} mm wide and {t} mm thick. The longest leaf spans {L} mm between its two ends, and the shorter ones under it make the spring a beam of nearly uniform strength. The leaves slide on each other without friction, so each one bends about its own axis. The axle presses with {P} kN at the middle. E = 200 GPa.',

  figure: figLeafSpring,
  model: leafSpring,
  live: null,

  items: [
    {
      ask: 'Determine the bending stress in the leaves.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'solidBlock', value: (v, r) => r.s / v.n },
        { name: 'halfReaction', value: (v, r) => r.s / 2 },
        { name: 'plastic', value: (v, r) => (2 * r.s) / 3 },
        { name: 'oneLeafMore', value: (v, r) => (r.s * v.n) / (v.n - 1) },
        { name: 'twoLeavesMore', value: (v, r) => (r.s * v.n) / (v.n + 2) },
        { name: 'fullLoadHalfSpan', value: (v, r) => 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.03 * r.s,
    },
    {
      ask: 'Determine the deflection at the middle. The load changes the curvature by the same amount along the whole spring.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'prismatic', value: (v, r) => (2 * r.y) / 3 },
        { name: 'halfSpan', value: (v, r) => r.y / 4 },
        { name: 'solidBlock', value: (v, r) => r.y / (v.n * v.n) },
        { name: 'cantilever', value: (v, r) => 2 * r.y },
        { name: 'uniformLoad', value: (v, r) => (5 * r.y) / 6 },
        { name: 'twoLeavesLess', value: (v, r) => (r.y * v.n) / (v.n - 2) },
        { name: 'oneLeafMore', value: (v, r) => (r.y * v.n) / (v.n - 1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'The leaves are curved before loading, so that the spring is straight under this load. To which radius must they be curved?',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'wholeThickness', value: (v, r) => 2 * r.R },
        { name: 'spanHalf', value: (v, r) => r.R / 2 },
        { name: 'fromPrismatic', value: (v, r) => 1.5 * r.R },
        { name: 'oneLeafLess', value: (v, r) => (r.R * (v.n - 1)) / v.n },
        { name: 'uniformLoad', value: (v, r) => 1.2 * r.R },
        { name: 'elasticLimit', value: (v, r) => (v.L * v.L) / (8 * r.y * 1000) * (2 / 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
  ],

  solution: (v, r) => [
    `The moment at the middle is PL/4 = ${v.P}(${v.L})/4 = ${g(r.M)} kN·mm. Each leaf takes an equal part of it, and the section modulus is nbt²/6 = ${v.n}(${v.b})(${v.t})²/6 = ${g(r.S)} mm³. σ = ${g(1000 * r.M)}/${g(r.S)} = ${say(r.s)} MPa.`,
    `In a beam of uniform strength M/(EI) is constant, so the spring bends to an arc and y = ML²/(8EI), with I = nbt³/12 = ${g(r.I)} mm⁴. y = ${g(1000 * r.M)}(${v.L})²/[8(200 000)(${g(r.I)})] = ${say(r.y)} mm. A beam with the same section everywhere would deflect only two thirds of this.`,
    `The load changes the curvature by M/(EI) = 2σ/(Et). The leaves need the same curvature in the other direction: R = Et/(2σ) = 200 000(${v.t})/[2(${g(r.s)})] = ${g(1000 * r.R)} mm = ${say(r.R)} m.`,
  ],

  refs: ['Strength of materials: beams of uniform strength'],

  // Hand-solved: 1200 mm, 80 by 10, 7 leaves, 14 kN: 4 200 000/9333.33 = 450; 4.2e6(1.44e6)/(1.6e6 x 46 666.67) = 81.0; 2 000 000/900 = 2222.2.
  reference_instance: { vars: { L: 1200, b: 80, t: 10, n: 7, P: 14 }, answers: ['450', '81.0', '2.22'] },

  status: 'verified',
  bank_version: null,
};
