// MSTE-PHYS-TRANSFORMER-001 — transformer of a building site: current on the high-voltage side.
// Single item. Original scenario and wording (ROADMAP §3).
import { siteTransformer } from '../../../js/models/siteTransformer.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-TRANSFORMER-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Transformer of a building site: current on the high-voltage side',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 15, max: 60, step: 5, unit: 'kW' },
    c: { min: 0.75, max: 0.9, step: 0.05, unit: '' },
    V1: { min: 2400, max: 7600, step: 5200, unit: 'V' },
    V2: { min: 230, max: 230, step: 1, unit: 'V' },
    n: { min: 94, max: 98, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A single-phase transformer steps {V1} V down to {V2} V for a building site. The tools on the site use {P} kW at a power factor of {c}. The efficiency of the transformer is {n}%. Take the same power factor on both sides.',

  figure: null,
  model: siteTransformer,
  live: null,

  items: [
    {
      ask: 'What current flows on the high-voltage side?',
      pick: 'I1', unit: 'A', sig: 3,
      distractors: [
        { name: 'leftOutFactor', value: (v, r) => r.I1 * v.c },
        { name: 'timesEfficiency', value: (v, r) => (r.I1 * v.n * v.n) / 10000 },
        { name: 'factorTwice', value: (v, r) => r.I1 / v.c },
        { name: 'leftOutBoth', value: (v, r) => (1000 * v.P) / v.V1 },
        { name: 'threePhase', value: (v, r) => r.I1 / Math.sqrt(3) },
        { name: 'doubled', value: (v, r) => 2 * r.I1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I1) >= 0.03 * r.I1,
    },
  ],

  solution: (v, r) => [
    `Power taken in: ${v.P}/${v.n / 100} = ${g((100 * v.P) / v.n)} kW.`,
    `P = VI cos φ, so I = ${g((1e5 * v.P) / v.n)}/[${v.V1}(${v.c})] = ${say(r.I1)} A.`,
    `On the low side the current is ${g(r.I2)} A. The high voltage keeps the current small, and with it the loss in the long line.`,
  ],

  refs: ['Physics: transformers, power factor'],

  // Hand-solved: 31 250/(2400 x 0.8) = 16.28 A.
  reference_instance: { vars: { P: 30, c: 0.8, V1: 2400, V2: 230, n: 96 }, answers: ['16.3'] },

  status: 'verified',
  bank_version: null,
};
