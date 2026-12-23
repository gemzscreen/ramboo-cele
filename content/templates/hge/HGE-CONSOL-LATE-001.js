// HGE-CONSOL-LATE-001 — footing on clay: immediate settlement, secondary settlement, total.
// Situation. Original scenario and wording (ROADMAP §3).
import { claySettlement } from '../../../js/models/claySettlement.js';
import { figClaySettlement } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-LATE-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Footing on clay: immediate settlement, secondary settlement, total',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 80, max: 200, step: 10, unit: 'kPa' },
    B: { min: 1.5, max: 3, step: 0.25, unit: 'm' },
    E: { min: 5, max: 20, step: 1, unit: 'MPa' },
    H: { min: 3, max: 8, step: 0.5, unit: 'm' },
    ep: { min: 0.6, max: 1.1, step: 0.05, unit: '' },
    Ca: { min: 0.01, max: 0.03, step: 0.002, unit: '' },
    t1: { min: 2, max: 4, step: 1, unit: 'years' },
    t2: { min: 15, max: 40, step: 5, unit: 'years' },
    Sp: { min: 40, max: 120, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'immediate settlement from 8 to 60 mm', test: (v) => { const x = claySettlement(v).Si; return x >= 8 && x <= 60; } },
    { rule: 'secondary settlement from 15 to 90 mm', test: (v) => { const x = claySettlement(v).Ss; return x >= 15 && x <= 90; } },
  ],

  stem: 'A rigid square footing {B} m wide puts a net pressure of {q} kPa on a layer of saturated clay {H} m thick. The undrained modulus of the clay is {E} MPa. For the immediate settlement use S = qB(1 − μ²)I/E, with a Poisson’s ratio of 0.5 and an influence factor of 0.82. Primary consolidation alone, not counting the immediate settlement, amounts to {Sp} mm. It ends {t1} years after loading, when the void ratio is {ep}. The secondary compression index C<sub>α</sub>, the change of void ratio in one log cycle of time, is {Ca}. The settlement is wanted {t2} years after loading.',

  figure: figClaySettlement,
  model: claySettlement,
  live: null,

  items: [
    {
      ask: 'Determine the immediate settlement.',
      pick: 'Si', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPoisson', value: (v, r) => r.Si / 0.75 },
        { name: 'leftOutInfluenceFactor', value: (v, r) => r.Si / 0.82 },
        { name: 'usedOnePlusPoissonSquared', value: (v, r) => (r.Si / 0.75) * 1.25 },
        { name: 'usedOneMinusPoisson', value: (v, r) => (r.Si / 0.75) * 0.5 },
        { name: 'usedHalfWidth', value: (v, r) => r.Si / 2 },
      ],
    },
    {
      ask: 'Determine the secondary settlement up to the time wanted.',
      pick: 'Ss', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutVoidRatio', value: (v, r) => r.Ss * (1 + v.ep) },
        { name: 'usedNaturalLog', value: (v, r) => r.Ss * Math.LN10 },
        { name: 'dividedByVoidRatio', value: (v, r) => (r.Ss * (1 + v.ep)) / v.ep },
        { name: 'usedHalfThickness', value: (v, r) => r.Ss / 2 },
        { name: 'usedTimeDifference', value: (v, r) => (r.Ss * Math.log10(v.t2 - v.t1)) / Math.log10(v.t2 / v.t1) },
      ],
    },
    {
      ask: 'Determine the total settlement at the time wanted.',
      pick: 'total', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutImmediate', value: (v, r) => v.Sp + r.Ss },
        { name: 'leftOutSecondary', value: (v, r) => r.Si + v.Sp },
        { name: 'leftOutPrimary', value: (v, r) => r.Si + r.Ss },
        { name: 'countedSecondaryTwice', value: (v, r) => r.total + r.Ss },
      ],
    },
  ],

  solution: (v, r) => [
    `Immediate settlement: ${v.q}(${v.B})(1 − 0.5²)(0.82)/${v.E} = ${say(r.Si)} mm, with E in MPa and q in kPa giving mm.`,
    `Secondary settlement: S<sub>s</sub> = C<sub>α</sub>H log(t₂/t₁)/(1 + e) = ${v.Ca}(${1000 * v.H})log(${v.t2}/${v.t1})/(1 + ${v.ep}) = ${say(r.Ss)} mm.`,
    `Total: ${g(r.Si)} + ${v.Sp} + ${g(r.Ss)} = ${say(r.total)} mm.`,
  ],

  refs: ['Elastic settlement of a footing: S = qB(1 − μ²)I/E', 'Secondary compression: S = CαH log(t₂/t₁)/(1 + e)'],

  // Hand-solved: 120(2)(0.75)(0.82)/10 = 14.76; 0.018(5000)(1)/1.8 = 50; 14.76 + 60 + 50 = 124.8.
  reference_instance: { vars: { q: 120, B: 2, E: 10, H: 5, ep: 0.8, Ca: 0.018, t1: 2, t2: 20, Sp: 60 }, answers: ['14.8', '50.0', '125'] },

  status: 'verified',
  bank_version: null,
};
