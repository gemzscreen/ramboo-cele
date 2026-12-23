// HGE-CONSOL-PRELOAD-001 — extra fill to hurry the settlement of clay: settlement, consolidation needed, time.
// Situation. Original scenario and wording (ROADMAP §3).
import { surchargePreload } from '../../../js/models/surchargePreload.js';
import { figExtraFill } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-PRELOAD-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Extra fill to hurry the settlement of clay: settlement, consolidation needed, time',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 4, max: 9, step: 0.5, unit: 'm' },
    Cc: { min: 0.25, max: 0.55, step: 0.05, unit: '' },
    e0: { min: 0.9, max: 1.5, step: 0.1, unit: '' },
    s0: { min: 40, max: 100, step: 5, unit: 'kPa' },
    p: { min: 40, max: 90, step: 5, unit: 'kPa' },
    x: { min: 20, max: 70, step: 5, unit: 'kPa' },
    cv: { min: 1.5, max: 6, step: 0.5, unit: 'm²/yr' },
  },
  constraints: [
    { rule: 'the fills add at most 1.6 times the stress already there', test: (v) => v.p + v.x <= 1.6 * v.s0 },
    { rule: 'the clay must reach 62 to 85%', test: (v) => { let r; try { r = surchargePreload(v); } catch { return false; } return r.U >= 62 && r.U <= 85; } },
    { rule: 'the settlement is 150 to 700 mm', test: (v) => { let r; try { r = surchargePreload(v); } catch { return false; } return r.S >= 150 && r.S <= 700; } },
    { rule: 'the wait is 3 to 30 months', test: (v) => { let r; try { r = surchargePreload(v); } catch { return false; } return r.t >= 3 && r.t <= 30; } },
  ],

  stem: 'A road will cross a layer of normally consolidated clay {H} m thick that lies between two layers of sand. At the middle of the clay the effective stress is {s0} kPa. The clay has a compression index of {Cc}, an initial void ratio of {e0} and a coefficient of consolidation of {cv} m² a year. The permanent fill adds {p} kPa. To save time, an extra fill of {x} kPa is placed together with it. The extra fill is taken away once the clay has settled as much as the permanent fill alone would make it settle in the end. Both fills are placed at once over a wide area, and the clay is strong enough to carry them. Treat the clay as one layer. For consolidation above 60% use T<sub>v</sub> = 1.781 − 0.933 log(100 − U), with U in percent.',

  figure: figExtraFill,
  model: surchargePreload,
  live: null,

  items: [
    {
      ask: 'Determine the final primary settlement under the permanent fill alone.',
      pick: 'S', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedBothFills', value: (v, r) => (100 * r.S) / r.U },
        { name: 'leftOutVoidRatio', value: (v, r) => r.S * (1 + v.e0) },
        { name: 'usedNaturalLog', value: (v, r) => r.S * Math.LN10 },
        { name: 'leftOutOne', value: (v, r) => (r.S * (1 + v.e0)) / v.e0 },
        { name: 'usedExtraFill', value: (v, r) => (1000 * v.Cc * v.H * Math.log10(1 + v.x / v.s0)) / (1 + v.e0) },
        { name: 'usedHalfLayer', value: (v, r) => r.S / 2 },
      ],
    },
    {
      ask: 'What average consolidation under both fills gives that settlement?',
      pick: 'U', unit: '%', sig: 3,
      distractors: [
        { name: 'usedRatioOfLoads', value: (v, r) => (100 * v.p) / (v.p + v.x) },
        { name: 'usedRatioOfStresses', value: (v, r) => (100 * (v.s0 + v.p)) / (v.s0 + v.p + v.x) },
        { name: 'gaveRest', value: (v, r) => 100 - r.U },
        { name: 'usedExtraFill', value: (v, r) => (100 * Math.log10(1 + v.x / v.s0)) / Math.log10(1 + (v.p + v.x) / v.s0) },
        { name: 'usedNinety', value: (v, r) => 90 },
      ],
    },
    {
      ask: 'How long must the extra fill stay?',
      pick: 't', unit: 'months', sig: 3,
      distractors: [
        { name: 'usedWholeThickness', value: (v, r) => 4 * r.t },
        { name: 'usedEarlyRule', value: (v, r) => (12 * (Math.PI / 4) * (r.U / 100) ** 2 * (v.H / 2) ** 2) / v.cv },
        { name: 'usedQuarterThickness', value: (v, r) => r.t / 4 },
        { name: 'usedNinetyPercent', value: (v, r) => (12 * 0.848 * (v.H / 2) ** 2) / v.cv },
        { name: 'usedFiftyPercent', value: (v, r) => (12 * 0.197 * (v.H / 2) ** 2) / v.cv },
        { name: 'leftOutSquare', value: (v, r) => (12 * r.T * v.H) / 2 / v.cv },
      ],
    },
  ],

  solution: (v, r) => [
    `Permanent fill: S = ${v.Cc}(${1000 * v.H})/(1 + ${v.e0}) × log[(${v.s0} + ${v.p})/${v.s0}] = ${say(r.S)} mm.`,
    `Both fills together would settle the clay by ${g((100 * r.S) / r.U)} mm in the end.`,
    `Consolidation needed: ${g(r.S)}/${g((100 * r.S) / r.U)} = ${say(r.U)}%.`,
    `T<sub>v</sub> = 1.781 − 0.933 log(100 − ${g(r.U)}) = ${g(r.T)}. Water leaves at the top and the bottom, so the drainage path is ${v.H}/2 = ${g(v.H / 2)} m.`,
    `t = ${g(r.T)}(${g(v.H / 2)})²/${v.cv} = ${g(r.t / 12)} years, or ${say(r.t)} months. This rests on the average for the layer. The middle of the clay lags behind it, so in practice the fill stays longer.`,
  ],

  refs: ['Soil mechanics: preloading with a surcharge, one-dimensional consolidation'],

  // Hand-solved: 0.35(6000)/1.9 log 1.75 = 269; log 1.75/log 2.375 = 64.7%; T = 0.3369, t = 0.3369(9)/3 = 1.011 yr = 12.1.
  reference_instance: { vars: { H: 6, Cc: 0.35, e0: 0.9, s0: 80, p: 60, x: 50, cv: 3 }, answers: ['269', '64.7', '12.1'] },

  status: 'verified',
  bank_version: null,
};
