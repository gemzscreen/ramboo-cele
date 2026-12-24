// HGE-CONS-PRELOAD-001 — clay with a temporary extra fill: final settlement, degree of consolidation needed, months to wait.
// Situation. Original scenario and wording (ROADMAP §3).
import { preloadFill } from '../../../js/models/preloadFill.js';
import { figPreloadFill } from '../../../js/figures/sealsAndCanals.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONS-PRELOAD-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Clay with a temporary extra fill: final settlement, degree of consolidation needed, months to wait',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 4, max: 9, step: 0.5, unit: 'm' },
    Cc: { min: 0.2, max: 0.45, step: 0.01, unit: '' },
    e0: { min: 0.8, max: 1.4, step: 0.05, unit: '' },
    p0: { min: 50, max: 110, step: 5, unit: 'kPa' },
    pf: { min: 40, max: 90, step: 5, unit: 'kPa' },
    ps: { min: 20, max: 60, step: 5, unit: 'kPa' },
    cv: { min: 1.5, max: 5, step: 0.5, unit: 'm²/yr' },
  },
  constraints: [
    { rule: 'the degree of consolidation needed is 64 to 86%', test: (v) => { let r; try { r = preloadFill(v); } catch { return false; } return r.U >= 64 && r.U <= 86 && r.t >= 4 && r.t <= 40; } },
  ],

  stem: 'A layer of normally consolidated clay {H} m thick lies between two layers of sand. At its middle the effective stress is {p0} kPa now, the compression index is {Cc} and the void ratio is {e0}. A warehouse will add {pf} kPa over a wide area. To save time, a fill that presses with {pf} + {ps} kPa is placed first, and it is replaced by the warehouse once the clay has settled as much as the warehouse alone would make it settle. The coefficient of consolidation is {cv} m²/year. Use the mean degree of consolidation, with T<sub>v</sub> = (π/4)U² up to 60% and T<sub>v</sub> = 1.781 − 0.933 log(100 − U%) above it.',

  figure: figPreloadFill,
  model: preloadFill,
  live: null,

  items: [
    {
      ask: 'Determine the final settlement that the warehouse alone would cause.',
      pick: 'S1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveWithExtraFill', value: (v, r) => r.S2 },
        { name: 'usedNaturalLog', value: (v, r) => 2.302585 * r.S1 },
        { name: 'leftOutVoidRatio', value: (v, r) => r.S1 * (1 + v.e0) },
        { name: 'usedLoadRatio', value: (v, r) => ((1000 * v.Cc * v.H) / (1 + v.e0)) * Math.abs(Math.log10(v.pf / v.p0)) },
        { name: 'usedVoidRatioOnly', value: (v, r) => (r.S1 * (1 + v.e0)) / v.e0 },
        { name: 'usedExtraFillOnly', value: (v, r) => ((1000 * v.Cc * v.H) / (1 + v.e0)) * Math.log10((v.p0 + v.ps) / v.p0) },
        { name: 'usedHalfThickness', value: (v, r) => r.S1 / 2 },
      ],
      valid: (x, v, r) => x > 10 && Math.abs(x - r.S1) >= 0.05 * r.S1,
    },
    {
      ask: 'What degree of consolidation must the clay reach under the whole fill before it may be replaced by the warehouse?',
      pick: 'U', unit: '%', sig: 3,
      distractors: [
        { name: 'usedLoads', value: (v, r) => (100 * v.pf) / (v.pf + v.ps) },
        { name: 'gaveRest', value: (v, r) => 100 - r.U },
        { name: 'usedStresses', value: (v, r) => (100 * (v.p0 + v.pf)) / (v.p0 + v.pf + v.ps) },
        { name: 'squaredIt', value: (v, r) => (r.U * r.U) / 100 },
        { name: 'usedNinety', value: (v, r) => 90 },
        { name: 'usedFifty', value: (v, r) => 50 },
      ],
      valid: (x, v, r) => x > 5 && x < 100 && Math.abs(x - r.U) >= 0.04 * r.U,
    },
    {
      ask: 'How many months does this take?',
      pick: 't', unit: 'months', sig: 3,
      distractors: [
        { name: 'usedOneWayDrainage', value: (v, r) => 4 * r.t },
        { name: 'usedParabola', value: (v, r) => (12 * (Math.PI / 4) * (r.U / 100) ** 2 * (v.H / 2) ** 2) / v.cv },
        { name: 'usedNinetyPercent', value: (v, r) => (12 * 0.848 * (v.H / 2) ** 2) / v.cv },
        { name: 'leftOutSquare', value: (v, r) => (12 * r.Tv * v.H) / 2 / v.cv },
        { name: 'usedDegreeAsFactor', value: (v, r) => (12 * (r.U / 100) * (v.H / 2) ** 2) / v.cv },
        { name: 'usedFiftyPercent', value: (v, r) => (12 * 0.197 * (v.H / 2) ** 2) / v.cv },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.05 * r.t,
    },
  ],

  solution: (v, r) => [
    `S = C<sub>c</sub>H log[(p<sub>0</sub> + Δp)/p<sub>0</sub>]/(1 + e<sub>0</sub>) = ${v.Cc}(${v.H * 1000})log(${v.p0 + v.pf}/${v.p0})/${g(1 + v.e0)} = ${say(r.S1)} mm.`,
    `Under the whole fill, the clay would settle ${v.Cc}(${v.H * 1000})log(${v.p0 + v.pf + v.ps}/${v.p0})/${g(1 + v.e0)} = ${g(r.S2)} mm. It must reach ${g(r.S1)}/${g(r.S2)} = ${g(r.U)}% of that.`,
    `T<sub>v</sub> = 1.781 − 0.933 log(100 − ${g(r.U)}) = ${g(r.Tv)}. The clay drains both ways, so the path is ${v.H / 2} m: t = ${g(r.Tv)}(${v.H / 2})²/${v.cv} = ${g(r.t / 12)} years = ${say(r.t)} months.`,
  ],

  refs: ['Soil mechanics: primary consolidation, preloading'],

  // Hand-solved: 900 log 1.75 = 218.7; 69.0; 21.0.
  reference_instance: { vars: { H: 6, Cc: 0.3, e0: 1, p0: 80, pf: 60, ps: 40, cv: 2 }, answers: ['219', '69.0', '21.0'] },

  status: 'verified',
  bank_version: null,
};
