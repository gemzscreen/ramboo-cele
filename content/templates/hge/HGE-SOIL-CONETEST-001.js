// HGE-SOIL-CONETEST-001 — liquid limit by the falling cone: liquid limit from two trials, plasticity index, liquidity index.
// Situation. Original scenario and wording (ROADMAP §3).
import { coneTest } from '../../../js/models/coneTest.js';
import { figConeTest } from '../../../js/figures/spheresAndHoops.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-CONETEST-001',
  subject: 'HGE',
  topic: 'Soil Properties',
  topic_id: 'hge.soil-properties',
  subtopic_id: 'hge.soil-properties.index-properties',
  archetype: 'Liquid limit by the falling cone: liquid limit from two trials, plasticity index, liquidity index',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 14, max: 18.5, step: 0.1, unit: 'mm' },
    w: { min: 32, max: 60, step: 0.2, unit: '%' },
    q: { min: 21.5, max: 26, step: 0.1, unit: 'mm' },
    z: { min: 36, max: 72, step: 0.2, unit: '%' },
    P: { min: 16, max: 32, step: 1, unit: '%' },
    c: { min: 22, max: 55, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'a line of a usual slope', test: (v) => (v.z - v.w) / (v.q - v.p) >= 0.6 && (v.z - v.w) / (v.q - v.p) <= 1.6 },
    { rule: 'a clay of usual plasticity', test: (v) => { let r; try { r = coneTest(v); } catch { return false; } return r.I >= 14 && r.I <= 36; } },
    { rule: 'firm to soft in the ground', test: (v) => { let r; try { r = coneTest(v); } catch { return false; } return r.j >= 0.2 && r.j <= 0.85; } },
  ],

  stem: 'The liquid limit of a clay is found with a falling cone. It is the water content at which the cone sinks 20 mm. In one trial the cone sinks {p} mm at a water content of {w}%, in another {q} mm at {z}%. Take a straight line between the two trials. The plastic limit is {P}%, and the water content of the clay in the ground is {c}%.',

  figure: figConeTest,
  model: coneTest,
  live: null,

  items: [
    {
      ask: 'Determine the liquid limit.',
      pick: 'L', unit: '%', sig: 3,
      distractors: [
        { name: 'mean', value: (v, r) => (v.w + v.z) / 2 },
        { name: 'fromWrongEnd', value: (v, r) => v.z - r.g * (20 - v.p) },
        { name: 'firstTrial', value: (v, r) => v.w },
        { name: 'secondTrial', value: (v, r) => v.z },
        { name: 'proportion', value: (v, r) => (v.w * 20) / v.p },
        { name: 'proportionDown', value: (v, r) => (v.z * 20) / v.q },
        { name: 'atTwentyFive', value: (v, r) => v.w + r.g * (25 - v.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.012 * r.L,
    },
    {
      ask: 'Determine the plasticity index.',
      pick: 'I', unit: '%', sig: 3,
      distractors: [
        { name: 'firstTrial', value: (v, r) => v.w - v.P },
        { name: 'secondTrial', value: (v, r) => v.z - v.P },
        { name: 'ground', value: (v, r) => Math.abs(v.c - v.P) },
        { name: 'toGround', value: (v, r) => Math.abs(r.L - v.c) },
        { name: 'sum', value: (v, r) => r.L + v.P },
        { name: 'mean', value: (v, r) => (r.L + v.P) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.03 * r.I,
    },
    {
      ask: 'Determine the liquidity index of the clay in the ground.',
      pick: 'j', unit: '', sig: 3,
      distractors: [
        { name: 'consistency', value: (v, r) => 1 - r.j },
        { name: 'ofLimit', value: (v, r) => v.c / r.L },
        { name: 'turned', value: (v, r) => 1 / r.j },
        { name: 'ofPlastic', value: (v, r) => (v.c - v.P) / v.P },
        { name: 'noPlastic', value: (v, r) => v.c / r.I },
        { name: 'ofLiquid', value: (v, r) => (v.c - v.P) / r.L },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.j) >= 0.03 * r.j,
    },
  ],

  solution: (v, r) => [
    `Slope of the line: (${v.z} − ${v.w})/(${v.q} − ${v.p}) = ${g(r.g)}% for each mm. LL = ${v.w} + ${g(r.g)}(20 − ${v.p}) = ${say(r.L)}%.`,
    `PI = ${g(r.L)} − ${v.P} = ${say(r.I)}%.`,
    `LI = (${v.c} − ${v.P})/${g(r.I)} = ${say(r.j)}. At 0 the clay is at its plastic limit, at 1 at its liquid limit. The cone gives results that depend less on the person who does the test than the cup does.`,
  ],

  refs: ['Soil properties: fall cone test, plasticity and liquidity index'],

  // Hand-solved: 15 mm at 40%, 25 mm at 50%, 24%, 36%: 45; 21; 0.5714.
  reference_instance: { vars: { p: 15, w: 40, q: 25, z: 50, P: 24, c: 36 }, answers: ['45.0', '21.0', '0.571'] },

  status: 'verified',
  bank_version: null,
};
