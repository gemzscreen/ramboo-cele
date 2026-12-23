// HGE-CONSOL-RATE-001 — laboratory time to 50% consolidation carried to the field: cv, time for 50% and for 90%.
// Situation. Original scenario and wording (ROADMAP §3).
import { consolidationRate } from '../../../js/models/consolidationRate.js';
import { figConsolidationRate } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-CONSOL-RATE-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Laboratory time to 50% consolidation carried to the field: cv, time for 50% and for 90%',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    hs: { min: 18, max: 30, step: 1, unit: 'mm' },
    t50: { min: 2, max: 15, step: 0.5, unit: 'min' },
    H: { min: 2, max: 6, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'coefficient of consolidation between 0.8 and 10 m² per year', test: (v) => { const { cv } = consolidationRate(v); return cv >= 0.8 && cv <= 10; } },
  ],

  stem: 'A clay sample {hs} mm thick, draining at its top and bottom, reaches 50% consolidation in {t50} minutes under a load step. The same clay forms a layer {H} m thick at the site of a warehouse, and will get the same increase in stress. The time factor is 0.197 at 50% and 0.848 at 90% average consolidation. Use 365 days in a year.',

  figure: figConsolidationRate,
  model: consolidationRate,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of consolidation of the clay.',
      pick: 'cv', unit: 'm²/year', sig: 3,
      distractors: [
        { name: 'usedFullSampleThickness', value: (v, r) => 4 * r.cv },
        { name: 'usedTimeFactorForNinety', value: (v, r) => (r.cv * 0.848) / 0.197 },
        { name: 'leftOutTimeFactor', value: (v, r) => r.cv / 0.197 },
        { name: 'usedQuarterThickness', value: (v, r) => r.cv / 4 },
        { name: 'usedHalfTime', value: (v, r) => 2 * r.cv },
      ],
    },
    {
      ask: 'How long will the layer take to reach 50% consolidation if it drains at the top and the bottom?',
      pick: 'field50', unit: 'years', sig: 3,
      distractors: [
        { name: 'usedFullThickness', value: (v, r) => 4 * r.field50 },
        { name: 'usedTimeFactorForNinety', value: (v, r) => (r.field50 * 0.848) / 0.197 },
        { name: 'usedQuarterThickness', value: (v, r) => r.field50 / 4 },
        { name: 'usedDegreeAsTimeFactor', value: (v, r) => (r.field50 * 0.5) / 0.197 },
      ],
    },
    {
      ask: 'How long will the layer take to reach 90% consolidation if it rests on watertight rock, so that it drains at the top only?',
      pick: 'field90', unit: 'years', sig: 3,
      distractors: [
        { name: 'usedHalfThickness', value: (v, r) => r.field90 / 4 },
        { name: 'usedTimeFactorForFifty', value: (v, r) => (r.field90 * 0.197) / 0.848 },
        { name: 'scaledTimeWithDegree', value: (v, r) => 7.2 * r.field50 },
        { name: 'doubledForOneFace', value: (v, r) => r.field90 / 2 },
        { name: 'doubledThickness', value: (v, r) => 4 * r.field90 },
      ],
    },
  ],

  solution: (v, r) => [
    `The sample drains at both faces, so its drainage path is half its thickness: ${g(v.hs / 2)} mm = ${g(v.hs / 2000)} m.`,
    `c<sub>v</sub> = T<sub>v</sub>d²/t = 0.197(${g(v.hs / 2000)})²/${v.t50} = ${g((r.cv / 525600) * 1e6)}×10⁻⁶ m²/min. Times 525 600 min per year: ${f(r.cv)} m²/year.`,
    `Field, both faces: d = ${g(v.H / 2)} m, so t = 0.197(${g(v.H / 2)})²/${g(r.cv)} = ${f(r.field50)} years.`,
    `Field, top only: d = ${v.H} m, so t = 0.848(${v.H})²/${g(r.cv)} = ${f(r.field90)} years. One closed face makes any given degree take four times as long.`,
  ],

  refs: ['Terzaghi one-dimensional consolidation: Tv = cv·t/d², with d the longest drainage path', 'ASTM D2435 (one-dimensional consolidation, incremental loading)'],

  // Hand-solved: cv = 0.197(0.01)²/5 × 525600 = 2.071; t50 = 0.197(1.5)²/2.0709 = 0.21404; t90 = 0.848(3)²/2.0709 = 3.6854.
  reference_instance: { vars: { hs: 20, t50: 5, H: 3 }, answers: ['2.07', '0.214', '3.69'] },

  status: 'verified',
  bank_version: null,
};
