// HGE-FP-PIPETEST-001 — pressure test of a steel pipe: water squeezed in, growth of the pipe, pressure lost by a leak.
// Situation. Original scenario and wording (ROADMAP §3).
import { pipeTest } from '../../../js/models/pipeTest.js';
import { figPipeTest } from '../../../js/figures/quakesAndCreep.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-PIPETEST-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.compressibility',
  archetype: 'Pressure test of a steel pipe: water squeezed in, growth of the pipe, pressure lost by a leak',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 400, max: 2000, step: 100, unit: 'm' },
    D: { min: 300, max: 700, step: 50, unit: 'mm' },
    t: { min: 5, max: 10, step: 1, unit: 'mm' },
    p: { min: 1.5, max: 3, step: 0.1, unit: 'MPa' },
    q: { min: 5, max: 30, step: 1, unit: 'L' },
  },
  constraints: [
    { rule: 'the hoop stress is at most 125 MPa', test: (v) => (v.p * v.D) / (2 * v.t) <= 125 },
    { rule: 'the leak lowers the pressure by 4 to 30%', test: (v) => { let r; try { r = pipeTest(v); } catch { return false; } return r.dp >= 0.04 * v.p && r.dp <= 0.3 * v.p; } },
  ],

  stem: 'A new steel pipeline {L} m long has an inside diameter of {D} mm and a wall of {t} mm. For a test it is closed at both ends and filled with water, and all the air is let out. Then a pump presses in more water until the gauge has gone up from zero to {p} MPa. The pipe is held in the ground, so it does not get longer. Use K = 2200 MPa for water and E = 200 GPa for steel, and leave out the effect of Poisson’s ratio.',

  figure: figPipeTest,
  model: pipeTest,
  live: null,

  items: [
    {
      ask: 'How much more water goes in because the water itself is squeezed?',
      pick: 'a', unit: 'L', sig: 3,
      distractors: [
        { name: 'usedSteel', value: (v, r) => (1000 * r.V * v.p) / 200000 },
        { name: 'both', value: (v, r) => r.a + r.b },
        { name: 'usedRadius', value: (v, r) => r.a / 4 },
        { name: 'perThousandMeters', value: (v, r) => (1000 * r.a) / v.L },
        { name: 'halfOnly', value: (v, r) => r.a / 2 },
        { name: 'pipeGrowth', value: (v, r) => r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'How much more water goes in because the pipe grows wider?',
      pick: 'b', unit: 'L', sig: 3,
      distractors: [
        { name: 'strainOnce', value: (v, r) => r.b / 2 },
        { name: 'waterSqueezed', value: (v, r) => r.a },
        { name: 'usedFour', value: (v, r) => r.b / 4 },
        { name: 'doubled', value: (v, r) => 2 * r.b },
        { name: 'threeStrains', value: (v, r) => 1.5 * r.b },
        { name: 'both', value: (v, r) => r.a + r.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.03 * r.b,
    },
    {
      ask: 'Then the pump is closed off, and {q} L leaks out at a joint. By how much does the pressure fall?',
      pick: 'dp', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'waterOnly', value: (v, r) => (v.p * v.q) / r.a },
        { name: 'pipeOnly', value: (v, r) => (v.p * v.q) / r.b },
        { name: 'restOfPressure', value: (v, r) => v.p - r.dp },
        { name: 'halfOnly', value: (v, r) => r.dp / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.dp },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.dp) >= 0.03 * r.dp,
    },
  ],

  solution: (v, r) => [
    `The pipe holds π(${v.D / 1000})²(${v.L})/4 = ${g(r.V)} m³. The water shrinks by Vp/K = ${g(r.V)}(${v.p})/2200 = ${g(r.a / 1000)} m³ = ${say(r.a)} L.`,
    `Hoop stress: pD/(2t) = ${g((v.p * v.D) / (2 * v.t))} MPa. The diameter grows by the fraction ${g((v.p * v.D) / (2 * v.t))}/200 000, and the area by about twice this fraction: ${g(r.V)}(2)(${g((v.p * v.D) / (2 * v.t))})/200 000 = ${g(r.b / 1000)} m³ = ${say(r.b)} L.`,
    `It took ${g(r.a)} + ${g(r.b)} = ${g(r.a + r.b)} L to reach ${v.p} MPa. The loss of ${v.q} L takes back the same share of the pressure: ${v.p}(${v.q})/${g(r.a + r.b)} = ${say(r.dp)} MPa. This is how a small leak shows on the gauge.`,
  ],

  refs: ['Fluid properties: bulk modulus', 'Thin-walled pipes: hoop strain'],

  // Hand-solved: 114; 101; 40/214.8.
  reference_instance: { vars: { L: 1000, D: 400, t: 5, p: 2, q: 20 }, answers: ['114', '101', '0.186'] },

  status: 'verified',
  bank_version: null,
};
