// MSTE-MAT-HOTASPHALT-001 — hot asphalt in a tank truck: its mass from the volume and temperature.
// Single item. Original scenario and wording (ROADMAP §3).
import { hotAsphalt } from '../../../js/models/hotAsphalt.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-MAT-HOTASPHALT-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.bituminous',
  archetype: 'Hot asphalt in a tank truck: its mass from the volume and temperature',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 5000, max: 18000, step: 100, unit: 'L' },
    T: { min: 130, max: 175, step: 5, unit: '°C' },
    c: { min: 6, max: 6.4, step: 0.1, unit: '' },
    d: { min: 1.01, max: 1.04, step: 0.01, unit: 'kg/L' },
  },
  constraints: [
  ],

  stem: 'A tank truck delivers {V} L of asphalt, measured at {T}°C. Asphalt is paid by its mass. At 15°C its density is {d} kg/L. To get the volume at 15°C, take off {c} parts in 10 000 of the hot volume for each degree above 15°C.',

  figure: null,
  model: hotAsphalt,
  live: null,

  items: [
    {
      ask: 'What is the mass of the asphalt?',
      pick: 'm', unit: 't', sig: 3,
      distractors: [
        { name: 'leftOutHeat', value: (v, r) => (v.V * v.d) / 1000 },
        { name: 'expandedInstead', value: (v, r) => (v.V * (2 - r.f) * v.d) / 1000 },
        { name: 'fromZero', value: (v, r) => (v.V * (1 - (v.c * v.T) / 1e4) * v.d) / 1000 },
        { name: 'correctedTwice', value: (v, r) => (r.V15 * r.f * v.d) / 1000 },
        { name: 'halfHeat', value: (v, r) => (v.V * (1 + r.f) * v.d) / 2000 },
        { name: 'volumeOnly', value: (v, r) => r.V15 / 1000 },
        { name: 'dividedByDensity', value: (v, r) => r.V15 / v.d / 1000 },
        { name: 'likeWater', value: (v, r) => v.V / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.m) >= 0.008 * r.m,
    },
  ],

  solution: (v, r) => [
    `Factor: 1 − ${v.c}(${v.T} − 15)/10 000 = ${g(r.f)}.`,
    `Volume at 15°C: ${v.V}(${g(r.f)}) = ${g(r.V15)} L.`,
    `Mass: ${g(r.V15)}(${v.d})/1000 = ${say(r.m)} t. Without the correction the buyer would pay ${Number((100 / r.f - 100).toPrecision(3))}% too much.`,
  ],

  refs: ['Materials: asphalt, temperature and volume'],

  // Hand-solved: 12000(0.9055)(1.02).
  reference_instance: { vars: { V: 12000, T: 165, c: 6.3, d: 1.02 }, answers: ['11.1'] },

  status: 'verified',
  bank_version: null,
};
