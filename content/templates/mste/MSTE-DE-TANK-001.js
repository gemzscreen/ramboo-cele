// MSTE-DE-TANK-001 — salt left in a tank flushed with fresh water.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { tankFlush } from '../../../js/models/tankFlush.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-DE-TANK-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.de-applications',
  archetype: 'First-order mixing problem: salt left in a tank flushed with fresh water',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 400, max: 1000, step: 100, unit: 'L' },
    r: { min: 10, max: 25, step: 5, unit: 'L/min' },
    S0: { min: 20, max: 60, step: 5, unit: 'kg' },
    t: { min: 20, max: 60, step: 5, unit: 'min' },
  },
  constraints: [
    { rule: 'between 0.4 and 1.5 tank volumes pass through', test: (v) => { const x = (v.r * v.t) / v.V; return x >= 0.4 && x <= 1.5; } },
  ],

  stem: 'A {V} L curing tank is full of brine holding {S0} kg of dissolved salt. To flush it, fresh water is run in at {r} L/min while the well-stirred mixture drains '
    + 'at the same rate. The tank is checked after {t} minutes.',

  figure: null,
  model: tankFlush,
  live: null,

  items: [
    {
      ask: 'Determine the mass of salt left in the tank at that time.',
      pick: 'S', unit: 'kg', sig: 3,
      distractors: [
        { name: 'assumedConstantRateOfLoss', value: (v, r) => v.S0 * (1 - r.x) },
        { name: 'gaveSaltRemoved', value: (v, r) => v.S0 - r.S },
        { name: 'usedBaseTenInsteadOfE', value: (v, r) => v.S0 * 10 ** -r.x },
        { name: 'dilutedAllAtOnce', value: (v, r) => v.S0 / (1 + r.x) },
        { name: 'doubledTheFlowRate', value: (v, r) => v.S0 * Math.exp(-2 * r.x) },
      ],
    },
  ],

  solution: (v, r) => [
    `Let S be the salt in the tank in kg. None comes in; it leaves at the concentration S/${v.V} times ${v.r} L/min: dS/dt = −(${v.r}/${v.V})S.`,
    `Separate and integrate: ln S = −(${v.r}/${v.V})t + C. At t = 0, S = ${v.S0}, so S = ${v.S0}e<sup>−${v.r}t/${v.V}</sup>.`,
    `At t = ${v.t} min: S = ${v.S0}e<sup>−${g(r.x)}</sup> = ${f(r.S)} kg.`,
  ],

  refs: ['Differential equations: mixing at constant volume, dS/dt = (rate in) − (rate out)'],

  // Hand-solved: rt/V = 10(30)/500 = 0.6; 40 e^-0.6 = 40(0.548812) = 21.952.
  reference_instance: { vars: { V: 500, r: 10, S0: 40, t: 30 }, answers: ['22.0'] },

  status: 'verified',
  bank_version: null,
};
