// HGE-STRESS-CRANEPAD-001 — crane foot on a mat and gravel over clay: pressure under the mat, on the clay, gravel needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { cranePad } from '../../../js/models/cranePad.js';
import { figCranePad } from '../../../js/figures/bucketsAndRafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-CRANEPAD-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Crane foot on a mat and gravel over clay: pressure under the mat, on the clay, gravel needed',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 150, max: 700, step: 10, unit: 'kN' },
    a: { min: 1.2, max: 2.4, step: 0.1, unit: 'm' },
    t: { min: 0.3, max: 1, step: 0.05, unit: 'm' },
    q: { min: 40, max: 120, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the clay gets too much at first', test: (v) => { let r; try { r = cranePad(v); } catch { return false; } return r.c >= 1.12 * v.q && r.c <= 3 * v.q; } },
    { rule: 'gravel that can be placed', test: (v) => { let r; try { r = cranePad(v); } catch { return false; } return r.x <= 1.8 && r.x >= 1.15 * v.t; } },
  ],

  stem: 'The foot of a crane presses with {P} kN on the middle of a stiff square mat of {a} m by {a} m. The mat lies on a layer of gravel {t} m thick, and clay is below. Let the load spread in the gravel by the 2:1 method, 1 horizontal to 2 vertical on each side. Neglect the weight of the mat and of the gravel.',

  figure: figCranePad,
  model: cranePad,
  live: null,

  items: [
    {
      ask: 'What is the pressure under the mat?',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'perimeter', value: (v, r) => v.P / (4 * v.a) },
        { name: 'roundMat', value: (v, r) => (4 * v.P) / (Math.PI * v.a * v.a) },
        { name: 'onTheClay', value: (v, r) => r.c },
        { name: 'half', value: (v, r) => r.p / 2 },
        { name: 'sideNotSquared', value: (v, r) => v.P / v.a },
        { name: 'spreadBothSides', value: (v, r) => v.P / (v.a + 2 * v.t) ** 2 },
        { name: 'double', value: (v, r) => 2 * r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'What pressure does the crane add on top of the clay?',
      pick: 'c', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noSpread', value: (v, r) => r.p },
        { name: 'spreadTwice', value: (v, r) => v.P / (v.a + 2 * v.t) ** 2 },
        { name: 'halfSpread', value: (v, r) => v.P / (v.a + v.t / 2) ** 2 },
        { name: 'oneDirection', value: (v, r) => v.P / (v.a * (v.a + v.t)) },
        { name: 'depthSquared', value: (v, r) => v.P / (v.a * v.a + v.t * v.t) },
        { name: 'half', value: (v, r) => r.c / 2 },
        { name: 'bothTwice', value: (v, r) => v.P / (v.a + 4 * v.t) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.03 * r.c,
    },
    {
      ask: 'The clay can safely take {q} kPa from the crane. How thick must the gravel be?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'spreadTwice', value: (v, r) => r.x / 2 },
        { name: 'halfSpread', value: (v, r) => 2 * r.x },
        { name: 'sideOfSquare', value: (v, r) => Math.sqrt(v.P / v.q) },
        { name: 'inProportion', value: (v, r) => (v.t * r.c) / v.q },
        { name: 'moreGravel', value: (v, r) => r.x - v.t },
        { name: 'depthSquared', value: (v, r) => Math.sqrt(v.P / v.q - v.a * v.a) },
        { name: 'oneDirection', value: (v, r) => v.P / (v.q * v.a) - v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `p = ${v.P}/${v.a}² = ${say(r.p)} kPa.`,
    `At the depth z, the load has spread z/2 on each side, so the side of the square is ${v.a} + ${v.t} = ${g(v.a + v.t)} m. Pressure on the clay: ${v.P}/${g(v.a + v.t)}² = ${say(r.c)} kPa.`,
    `The square on the clay must have a side of √(${v.P}/${v.q}) = ${g(r.x + v.a)} m. Gravel: ${g(r.x + v.a)} − ${v.a} = ${say(r.x)} m. A larger mat also lowers this pressure. A crane can tip when one foot sinks, so check this before a lift on weak ground.`,
  ],

  refs: ['Soil mechanics: stress increase by the 2:1 method'],

  // Hand-solved: 400/2.56 = 156.25; 400/4 = 100; root of 6.25 = 2.5 less 1.6.
  reference_instance: { vars: { P: 400, a: 1.6, t: 0.4, q: 64 }, answers: ['156', '100', '0.900'] },

  status: 'verified',
  bank_version: null,
};
