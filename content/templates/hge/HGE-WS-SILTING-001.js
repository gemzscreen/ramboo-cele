// HGE-WS-SILTING-001 — reservoir that fills with sediment: deposit a year, life of the dead storage, storage lost.
// Situation. Original scenario and wording (ROADMAP §3).
import { reservoirSilt } from '../../../js/models/reservoirSilt.js';
import { figSilting } from '../../../js/figures/surgeAndSlurry.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-WS-SILTING-001',
  subject: 'HGE',
  topic: 'Water Supply',
  topic_id: 'hge.water-supply',
  subtopic_id: 'hge.water-supply.sources-yield',
  archetype: 'Reservoir that fills with sediment: deposit a year, life of the dead storage, storage lost',
  format: 'situation',
  board_frequency: '0/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 40, max: 400, step: 10, unit: 'km²' },
    s: { min: 400, max: 1800, step: 50, unit: 't/km²' },
    e: { min: 75, max: 95, step: 1, unit: '%' },
    d: { min: 900, max: 1300, step: 50, unit: 'kg/m³' },
    Vd: { min: 2, max: 12, step: 0.5, unit: '× 10⁶ m³' },
    Vt: { min: 15, max: 90, step: 1, unit: '× 10⁶ m³' },
    n: { min: 15, max: 50, step: 5, unit: 'years' },
  },
  constraints: [
    { rule: 'the dead storage is 10 to 25 percent', test: (v) => v.Vd >= 0.1 * v.Vt && v.Vd <= 0.25 * v.Vt },
    { rule: 'it lasts 20 to 90 years', test: (v) => { let r; try { r = reservoirSilt(v); } catch { return false; } return r.Y >= 20 && r.Y <= 90 && Math.abs(r.Y - v.n) >= 0.08 * v.n; } },
    { rule: 'the density is not that of water', test: (v) => v.d !== 1000 },
  ],

  stem: 'A reservoir for a town stores {Vt} million m³ when it is new. The lowest {Vd} million m³ are dead storage, kept free for sediment. Its catchment of {A} km² loses {s} tonnes of soil per km² each year, and all of this reaches the reservoir. The reservoir traps {e}% of it. The deposit has a dry density of {d} kg/m³. Assume that these values stay the same every year and that the sediment settles in the dead storage first.',

  figure: figSilting,
  model: reservoirSilt,
  live: null,

  items: [
    {
      ask: 'What volume does the deposit take up each year?',
      pick: 'V', unit: '× 10³ m³', sig: 3,
      distractors: [
        { name: 'allTrapped', value: (v, r) => (v.A * v.s) / v.d },
        { name: 'asWater', value: (v, r) => (v.A * v.s * v.e) / 1e5 },
        { name: 'solidGrains', value: (v, r) => (v.A * v.s * v.e) / (100 * 2650) },
        { name: 'notTrapped', value: (v, r) => (v.A * v.s * (100 - v.e)) / (100 * v.d) },
        { name: 'multiplied', value: (v, r) => (v.A * v.s * v.e * v.d) / 1e8 },
        { name: 'allAsWater', value: (v, r) => (v.A * v.s) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'After how many years is the dead storage used up?',
      pick: 'Y', unit: 'years', sig: 3,
      distractors: [
        { name: 'wholeStorage', value: (v, r) => (1000 * v.Vt) / r.V },
        { name: 'usableStorage', value: (v, r) => (1000 * (v.Vt - v.Vd)) / r.V },
        { name: 'allTrapped', value: (v, r) => (1000 * v.Vd * v.d) / (v.A * v.s) },
        { name: 'asWater', value: (v, r) => (1e8 * v.Vd) / (v.A * v.s * v.e) },
        { name: 'solidGrains', value: (v, r) => (1000 * v.Vd * 265000) / (v.A * v.s * v.e) },
        { name: 'halfOfIt', value: (v, r) => r.Y / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
    {
      ask: 'What percentage of the whole storage is lost after {n} years?',
      pick: 'p', unit: '%', sig: 3,
      distractors: [
        { name: 'ofUsable', value: (v, r) => (r.V * v.n) / (10 * (v.Vt - v.Vd)) },
        { name: 'ofDead', value: (v, r) => Math.min(100, (r.V * v.n) / (10 * v.Vd)) },
        { name: 'deadShare', value: (v, r) => (100 * v.Vd) / v.Vt },
        { name: 'allTrapped', value: (v, r) => (100 * r.p) / v.e },
        { name: 'asWater', value: (v, r) => (r.p * v.d) / 1000 },
        { name: 'solidGrains', value: (v, r) => (r.p * v.d) / 2650 },
        { name: 'left', value: (v, r) => 100 - r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
  ],

  solution: (v, r) => [
    `The catchment sends ${v.A}(${v.s}) = ${g(v.A * v.s)} t a year, and ${v.e}% stays: ${g((v.A * v.s * v.e) / 100)} t. The volume is ${g((v.A * v.s * v.e) / 100)}(1000)/${v.d} = ${g(1000 * r.V)} m³ = ${say(r.V)} × 10³ m³. The pores of the deposit take up storage too, so its dry density counts and not that of the grains.`,
    `${v.Vd} × 10⁶/${g(1000 * r.V)} = ${say(r.Y)} years.`,
    `In ${v.n} years ${g((r.V * v.n) / 1000)} million m³ settle: ${g((r.V * v.n) / 1000)}/${v.Vt} = ${say(r.p)}%. Trees on the slopes of the catchment reduce erosion, so the reservoir lasts longer.`,
  ],

  refs: ['Water resources: reservoir sedimentation'],

  // Hand-solved: 200(800)(0.90) = 144 000 t at 1.1: 130 909 m^3; 5 million: 38.194 years; 30 years: 3.92727 of 40: 9.8182.
  reference_instance: { vars: { A: 200, s: 800, e: 90, d: 1100, Vd: 5, Vt: 40, n: 30 }, answers: ['131', '38.2', '9.82'] },

  status: 'verified',
  bank_version: null,
};
