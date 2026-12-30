// MSTE-CM-TRUCKLIMITS-001 — trucks limited by space and by payload: number of trips for a basement.
// Single item. Original scenario and wording (ROADMAP §3).
import { truckLimits } from '../../../js/models/truckLimits.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-TRUCKLIMITS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Trucks limited by space and by payload: number of trips for a basement',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 2000, max: 9000, step: 100, unit: 'm³' },
    d: { min: 1.5, max: 2.3, step: 0.05, unit: 't/m³' },
    s: { min: 15, max: 45, step: 5, unit: '%' },
    B: { min: 8, max: 15, step: 0.5, unit: 'm³' },
    P: { min: 10, max: 20, step: 0.5, unit: 't' },
  },
  constraints: [
    { rule: 'one limit clearly governs', test: (v) => { let r; try { r = truckLimits(v); } catch { return false; } return Math.abs(r.v - r.w) >= 0.08 * r.N; } },
    { rule: 'the last load is clearly a part load or none', test: (v) => { let r; try { r = truckLimits(v); } catch { return false; } return Math.abs(r.N - Math.round(r.N)) >= 0.03 || Math.abs(r.N - Math.round(r.N)) < 1e-9; } },
  ],

  stem: 'The basement of a building needs {V:comma} m³ of excavation, measured in the ground. The soil has a density of {d} t/m³ there and swells by {s}% when it is dug. The body of a truck holds {B} m³ of loose soil when it is heaped, and the truck may carry no more than {P} t.',

  figure: null,
  model: truckLimits,
  live: null,

  items: [
    {
      ask: 'What is the least number of truckloads that takes all this soil away?',
      pick: 'n', unit: 'loads', sig: 3, decimals: 0,
      distractors: [
        { name: 'otherLimit', value: (v, r) => Math.ceil(Math.min(r.v, r.w)) },
        { name: 'noSwell', value: (v, r) => Math.ceil(v.V / v.B) },
        { name: 'swellOnMass', value: (v, r) => Math.ceil((v.V * v.d * (1 + v.s / 100)) / v.P) },
        { name: 'meanOfBoth', value: (v, r) => Math.ceil((r.v + r.w) / 2) },
        { name: 'bothSwelled', value: (v, r) => Math.ceil(r.N * (1 + v.s / 100)) },
        { name: 'swellDivided', value: (v, r) => Math.ceil(v.V / (1 + v.s / 100) / v.B) },
        { name: 'bothAdded', value: (v, r) => Math.ceil(r.v + r.w) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.n) >= 0.04 * r.n,
    },
  ],

  solution: (v, r) => [
    `By space: the loose soil fills ${v.V}(1 + ${v.s / 100}) = ${g(v.V * (1 + v.s / 100))} m³, which is ${g(r.v)} loads of ${v.B} m³.`,
    `By mass: the soil weighs ${v.V}(${v.d}) = ${g(v.V * v.d)} t, loose or not, which is ${g(r.w)} loads of ${v.P} t.`,
    `${r.w > r.v ? 'The payload' : 'The space'} runs out first, so ${r.n} loads are needed; a part load still needs a trip. The loose soil weighs ${g(r.loose)} t/m³. Compare it with the ratio of payload to body, ${g(v.P / v.B)} t/m³, to see at once which limit governs.`,
  ],

  refs: ['Construction equipment: hauling, swell, payload'],

  // Hand-solved: 5000 m3, 1.8 t/m3, 30%, 10 m3, 16 t: 650 and 562.5.
  reference_instance: { vars: { V: 5000, d: 1.8, s: 30, B: 10, P: 16 }, answers: ['650'] },

  status: 'verified',
  bank_version: null,
};
