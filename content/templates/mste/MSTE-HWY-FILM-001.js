// MSTE-HWY-FILM-001 — asphalt mix: mean thickness of the film around the stones.
// Single item. Original scenario and wording (ROADMAP §3).
import { asphaltFilm } from '../../../js/models/asphaltFilm.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-FILM-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.pavement-materials',
  archetype: 'Asphalt mix: mean thickness of the film around the stones',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 4.4, max: 6.6, step: 0.1, unit: '%' },
    a: { min: 0.4, max: 1.4, step: 0.1, unit: '%' },
    G: { min: 1.01, max: 1.04, step: 0.01, unit: '' },
    F: { min: 4.5, max: 8, step: 0.1, unit: 'm²/kg' },
  },
  constraints: [
    { rule: 'a film of common thickness', test: (v) => { let r; try { r = asphaltFilm(v); } catch { return false; } return r.t >= 5 && r.t <= 11; } },
  ],

  stem: 'An asphalt mix has {b}% asphalt by mass of the whole mix. The aggregate takes up asphalt into its pores, equal to {a}% of the mass of the aggregate. The rest coats the stones. The asphalt has a specific gravity of {G}, and the aggregate has a surface of {F} m² for each kilogram.',

  figure: null,
  model: asphaltFilm,
  live: null,

  items: [
    {
      ask: 'Determine the mean thickness of the asphalt film, in micrometers (µm).',
      pick: 't', unit: 'µm', sig: 3,
      distractors: [
        { name: 'poresLeftOut', value: (v, r) => (1000 * r.w) / (v.G * v.F) },
        { name: 'poresAdded', value: (v, r) => (1000 * (r.w + v.a / 100)) / (v.G * v.F) },
        { name: 'contentOfAggregate', value: (v, r) => (10 * v.b) / (v.G * v.F) },
        { name: 'bothPercentsOfMix', value: (v, r) => (10 * (v.b - v.a) * (1 - v.b / 100)) / (v.G * v.F) },
        { name: 'poresTwice', value: (v, r) => (1000 * (r.w - v.a / 50)) / (v.G * v.F) },
        { name: 'absorbedOnly', value: (v, r) => (10 * v.a) / (v.G * v.F) },
        { name: 'twoSides', value: (v, r) => r.t / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `For 1 kg of aggregate the mix holds ${v.b}/(100 − ${v.b}) = ${g(r.w)} kg of asphalt. The pores take ${g(v.a / 100)} kg, so ${g(r.e)} kg stays outside. Its volume is ${g(r.e)}/(${g(1000 * v.G)}) = ${g(r.e / (1000 * v.G) * 1e6)} × 10<sup>−6</sup> m³. Spread over ${v.F} m², this is a film of ${say(r.t)} µm. A thin film lets air and water make the asphalt brittle. A very thick one makes the road soft in hot weather.`,
  ],

  refs: ['Asphalt mix design: film thickness'],

  // Hand-solved: 5.4%, 0.8%, 1.02, 6: 0.0570825 - 0.008 = 0.0490825: 49.0825/6.12 = 8.0200.
  reference_instance: { vars: { b: 5.4, a: 0.8, G: 1.02, F: 6 }, answers: ['8.02'] },

  status: 'verified',
  bank_version: null,
};
