// HGE-STRESS-HEAVE-001 — cut in clay over sand with artesian water: effective stress, factor of safety against heave, deepest cut.
// Situation. Original scenario and wording (ROADMAP §3).
import { artesianCut } from '../../../js/models/artesianCut.js';
import { figArtesianCut } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-STRESS-HEAVE-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.geostatic-stress',
  archetype: 'Cut in clay over sand with artesian water: effective stress, factor of safety against heave, deepest cut',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 6, max: 12, step: 0.5, unit: 'm' },
    gsat: { min: 17.5, max: 20.5, step: 0.5, unit: 'kN/m³' },
    hw: { min: 4, max: 10, step: 0.5, unit: 'm' },
    D: { min: 1.5, max: 5, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'factor of safety of the planned cut between 1.1 and 2.2', test: (v) => { if (9.81 * v.hw >= v.gsat * v.H || v.D >= v.H) return false; const { FS } = artesianCut(v); return FS >= 1.1 && FS <= 2.2; } },
    { rule: 'water rises to 50% to 95% of the clay thickness', test: (v) => v.hw / v.H >= 0.5 && v.hw / v.H <= 0.95 },
  ],

  stem: 'A saturated clay layer {H} m thick has its top at the ground surface and a unit weight of {gsat} kN/m³. It lies on sand that holds water under pressure: in a pipe driven to the top of the sand, the water rises {hw} m above the top of the sand. A wide open cut {D} m deep is planned in the clay and will be kept dry. Neglect the shear strength of the clay along the sides, and use γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figArtesianCut,
  model: artesianCut,
  live: null,

  items: [
    {
      ask: 'Determine the effective vertical stress at the top of the sand before the cut is made.',
      pick: 'effective', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gaveTotalStress', value: (v, r) => r.total },
        { name: 'gaveWaterPressure', value: (v, r) => r.u },
        { name: 'usedBuoyantUnitWeight', value: (v, r) => (v.gsat - 9.81) * v.H },
        { name: 'addedWaterPressure', value: (v, r) => r.total + r.u },
        { name: 'usedStressAfterTheCut', value: (v, r) => Math.abs(v.gsat * (v.H - v.D) - r.u) },
      ],
    },
    {
      ask: 'Determine the factor of safety against heave of the bottom of the planned cut.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'usedFullClayThickness', value: (v, r) => r.total / r.u },
        { name: 'usedCutDepth', value: (v, r) => (v.gsat * v.D) / r.u },
        { name: 'usedBuoyantUnitWeight', value: (v, r) => ((v.gsat - 9.81) * (v.H - v.D)) / r.u },
        { name: 'usedDepthRatio', value: (v, r) => r.Dmax / v.D },
        { name: 'usedRemainingOverRise', value: (v, r) => (v.H - v.D) / v.hw },
      ],
    },
    {
      ask: 'How deep can the cut go before its bottom is about to heave?',
      pick: 'Dmax', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveClayThatMustStay', value: (v, r) => v.H - r.Dmax },
        { name: 'subtractedWaterRise', value: (v, r) => v.H - v.hw },
        { name: 'usedBuoyantUnitWeight', value: (v, r) => Math.abs(v.H - r.u / (v.gsat - 9.81)) },
        { name: 'scaledByFactorOfSafety', value: (v, r) => v.H / r.FS },
        { name: 'halvedTheUplift', value: (v, r) => v.H - r.u / v.gsat / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Before the cut, the total stress at the top of the sand is ${v.gsat}(${v.H}) = ${g(r.total)} kPa and the water pressure is 9.81(${v.hw}) = ${g(r.u)} kPa. Effective stress: ${g(r.total)} − ${g(r.u)} = ${f(r.effective)} kPa.`,
    `After the cut, ${g(v.H - v.D)} m of clay is left to hold down the water: FS = ${v.gsat}(${g(v.H - v.D)})/${g(r.u)} = ${f(r.FS)}.`,
    `The bottom is about to heave when the weight of the clay left equals the uplift: ${v.gsat}(${v.H} − D) = ${g(r.u)}, so D = ${v.H} − ${g(r.u / v.gsat)} = ${f(r.Dmax)} m.`,
  ],

  refs: ['Effective stress: σ′ = σ − u; heave of an excavation when the total stress left equals the uplift pressure'],

  // Hand-solved: 152 - 58.86 = 93.14; FS = 19(5)/58.86 = 1.614; D = 8 - 58.86/19 = 4.902.
  reference_instance: { vars: { H: 8, gsat: 19, hw: 6, D: 3 }, answers: ['93.1', '1.61', '4.90'] },

  status: 'verified',
  bank_version: null,
};
