// MSTE-PHYS-HEATFLOW-001 — heat flow through a wall of two layers.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { wallHeatFlow } from '../../../js/models/wallHeatFlow.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const p = (x) => String(Number(x.toFixed(6)));

export default {
  id: 'MSTE-PHYS-HEATFLOW-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Heat flow through a wall of two layers',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    t1: { min: 100, max: 200, step: 50, unit: 'mm' },
    k1: { min: 0.6, max: 1.4, step: 0.1, unit: 'W/m·K' },
    t2: { min: 10, max: 50, step: 5, unit: 'mm' },
    k2: { min: 0.03, max: 0.05, step: 0.005, unit: 'W/m·K' },
    A: { min: 8, max: 24, step: 1, unit: 'm²' },
    dT: { min: 6, max: 20, step: 1, unit: '°C' },
  },
  constraints: [
  ],

  stem: 'An outside wall with an area of {A} m² has {t1} mm of masonry, with a thermal conductivity of {k1} W/m·K, and {t2} mm of foam, with a conductivity of {k2} W/m·K. The outer surface of the wall is {dT} °C warmer than the inner surface. The heat flow is steady.',

  figure: null,
  model: wallHeatFlow,
  live: null,

  items: [
    {
      ask: 'Determine the rate of heat flow through the wall.',
      pick: 'Q', unit: 'W', sig: 3,
      distractors: [
        { name: 'leftOutFoam', value: (v, r) => (v.A * v.dT) / r.R1 },
        { name: 'leftOutMasonry', value: (v, r) => (v.A * v.dT) / r.R2 },
        { name: 'addedTheFlows', value: (v, r) => (v.A * v.dT) / r.R1 + (v.A * v.dT) / r.R2 },
        { name: 'leftOutArea', value: (v, r) => v.dT / (r.R1 + r.R2) },
        { name: 'averagedConductivities', value: (v, r) => (500 * v.A * v.dT * (v.k1 + v.k2)) / (v.t1 + v.t2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Thermal resistance of each layer, thickness over conductivity: masonry ${p(v.t1 / 1000)}/${v.k1} = ${g(r.R1)} and foam ${p(v.t2 / 1000)}/${p(v.k2)} = ${g(r.R2)} m²·K/W.`,
    `The same heat passes through both layers, so the resistances add: ${g(r.R1 + r.R2)} m²·K/W.`,
    `Q = AΔT/R = ${v.A}(${v.dT})/${g(r.R1 + r.R2)} = ${say(r.Q)} W.`,
  ],

  refs: ['Steady conduction through layers in series'],

  // Hand-solved: 0.125 + 1.25 = 1.375; 12(15)/1.375 = 130.9.
  reference_instance: { vars: { t1: 100, k1: 0.8, t2: 50, k2: 0.04, A: 12, dT: 15 }, answers: ['131'] },

  status: 'verified',
  bank_version: null,
};
