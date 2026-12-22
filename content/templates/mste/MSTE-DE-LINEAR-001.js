// MSTE-DE-LINEAR-001 — salt building up in a tank fed with brine.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { saltFill } from '../../../js/models/saltFill.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-DE-LINEAR-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'First-order linear equation: salt building up in a tank fed with brine',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 400, max: 1200, step: 100, unit: 'L' },
    r: { min: 8, max: 24, step: 2, unit: 'L/min' },
    c: { min: 20, max: 80, step: 5, unit: 'g/L' },
    t: { min: 20, max: 60, step: 5, unit: 'min' },
  },
  constraints: [
    { rule: '0.5 to 1.6 tank volumes pass through', test: (v) => { const x = saltFill(v).x; return x >= 0.5 && x <= 1.6; } },
  ],

  stem: 'A {V} L tank in a materials laboratory is full of fresh water. Brine with {c} g of salt per litre is run in at {r} L/min, and the well-stirred mixture is drawn off at the same rate for {t} minutes.',

  figure: null,
  model: saltFill,
  live: null,

  items: [
    {
      ask: 'Determine the mass of salt in the tank at the end of that time.',
      pick: 'S', unit: 'kg', sig: 3,
      distractors: [
        { name: 'ignoredTheOutflow', value: (v, r) => r.fed },
        { name: 'gaveFinalLimit', value: (v, r) => r.full },
        { name: 'gaveTheDecayPart', value: (v, r) => r.full - r.S },
        { name: 'mixedAllThenDrewOff', value: (v, r) => (r.full * r.x) / (1 + r.x) },
      ],
    },
  ],

  solution: (v, r) => [
    `Rate in: ${v.r}(${v.c}) = ${v.r * v.c} g/min. Rate out: ${v.r}(S/${v.V}). So dS/dt + (${v.r}/${v.V})S = ${v.r * v.c}.`,
    `The equation is linear, with S(0) = 0. Its solution is S = ${v.V}(${v.c})[1 − e<sup>−${v.r}t/${v.V}</sup>] grams.`,
    `At t = ${v.t} min: S = ${g(r.full)}(1 − e<sup>−${g(r.x)}</sup>) = ${f(r.S)} kg.`,
    `If the flow never stopped, the tank would approach ${g(r.full)} kg.`,
  ],

  refs: ['Differential equations: linear first-order equation, y′ + Py = Q'],

  // Hand-solved: x = 12(40)/600 = 0.8; 600(50)/1000 = 30; 30(1 - 0.449329) = 16.520.
  reference_instance: { vars: { V: 600, r: 12, c: 50, t: 40 }, answers: ['16.5'] },

  status: 'verified',
  bank_version: null,
};
