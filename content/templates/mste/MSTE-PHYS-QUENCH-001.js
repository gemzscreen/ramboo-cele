// MSTE-PHYS-QUENCH-001 — final temperature of steel quenched in water.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { quenchTemp } from '../../../js/models/quenchTemp.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const model = (v) => quenchTemp({ ...v, cs: 460, cw: 4186 });

export default {
  id: 'MSTE-PHYS-QUENCH-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Heat balance: final temperature of a hot steel piece dropped in water',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 8, max: 30, step: 2, unit: 'kg' },
    T1: { min: 250, max: 600, step: 50, unit: '°C' },
    M: { min: 40, max: 100, step: 10, unit: 'kg' },
    T2: { min: 20, max: 30, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'final temperature between 6 °C above the water and 80 °C', test: (v) => { const T = model(v).Tf; return T >= v.T2 + 6 && T <= 80; } },
  ],

  stem: 'A {m} kg steel test piece at {T1} °C is dropped into an insulated tank holding {M} kg of water at {T2} °C. The specific heat is 460 J/(kg·K) for the steel and '
    + '4186 J/(kg·K) for the water. No water boils away and the heat taken by the tank is negligible.',

  figure: null,
  model: model,
  live: null,

  items: [
    {
      ask: 'Determine the final common temperature.',
      pick: 'Tf', unit: '°C', sig: 3,
      distractors: [
        { name: 'ignoredTheSpecificHeats', value: (v) => (v.m * v.T1 + v.M * v.T2) / (v.m + v.M) },
        { name: 'gaveTheRiseOnly', value: (v, r) => r.Tf - v.T2 },
        { name: 'addedTheRiseTwice', value: (v, r) => 2 * r.Tf - v.T2 },
        { name: 'swappedTheSpecificHeats', value: (v) => (v.m * 4186 * v.T1 + v.M * 460 * v.T2) / (v.m * 4186 + v.M * 460) },
        { name: 'averagedTheTemperatures', value: (v) => (v.T1 + v.T2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    'Heat lost by the steel equals heat gained by the water: mc<sub>s</sub>(T₁ − T) = Mc<sub>w</sub>(T − T₂).',
    `Heat capacities: steel ${v.m}(460) = ${r.Cs} J/K; water ${v.M}(4186) = ${r.Cw} J/K.`,
    `${r.Cs}(${v.T1} − T) = ${r.Cw}(T − ${v.T2}), so T = [${r.Cs}(${v.T1}) + ${r.Cw}(${v.T2})]/(${r.Cs} + ${r.Cw}) = ${f(r.Tf)} °C.`,
    'The water warms only a little because its heat capacity is much larger than that of the steel.',
  ],

  refs: ['Physics: calorimetry, heat lost = heat gained, Q = mcΔT'],

  // Hand-solved: 9200(400) + 209300(25) = 3680000 + 5232500 = 8912500; / 218500 = 40.789.
  reference_instance: { vars: { m: 20, T1: 400, M: 50, T2: 25 }, answers: ['40.8'] },

  status: 'verified',
  bank_version: null,
};
