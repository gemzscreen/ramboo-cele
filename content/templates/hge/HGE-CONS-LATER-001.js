// HGE-CONS-LATER-001 — secondary compression: void ratio after primary, later settlement, total.
// Situation. Original scenario and wording (ROADMAP §3).
import { lateSettlement } from '../../../js/models/lateSettlement.js';
import { figLateSettlement } from '../../../js/figures/chasesAndClay.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONS-LATER-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.immediate-secondary',
  archetype: 'Secondary compression: void ratio after primary, later settlement, total',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 3, max: 8, step: 0.5, unit: 'm' },
    e: { min: 0.9, max: 1.8, step: 0.05, unit: '' },
    S: { min: 120, max: 450, step: 10, unit: 'mm' },
    C: { min: 0.01, max: 0.035, step: 0.005, unit: '' },
    t: { min: 1.5, max: 4, step: 0.5, unit: 'years' },
    T: { min: 15, max: 50, step: 5, unit: 'years' },
  },
  constraints: [
    { rule: 'the primary settlement is 3 to 9% of the layer', test: (v) => v.S >= 30 * v.H && v.S <= 90 * v.H },
  ],

  stem: 'A layer of normally consolidated clay is {H} m thick and has a void ratio of {e}. A wide fill is placed on it. Primary consolidation ends after {t} years with a settlement of {S} mm. The secondary compression index C<sub>α</sub>, the change of void ratio for each tenfold increase of time, is {C}.',

  figure: figLateSettlement,
  model: lateSettlement,
  live: null,

  items: [
    {
      ask: 'Determine the void ratio at the end of primary consolidation.',
      pick: 'ep', unit: '', sig: 3,
      distractors: [
        { name: 'gaveChange', value: (v, r) => v.e - r.ep },
        { name: 'addedChange', value: (v, r) => 2 * v.e - r.ep },
        { name: 'leftOutSolidsHeight', value: (v, r) => v.e - v.S / (1000 * v.H) },
        { name: 'usedOnlyVoids', value: (v, r) => v.e * (1 - v.S / (1000 * v.H)) },
        { name: 'keptVoidRatio', value: (v, r) => v.e },
        { name: 'doubledChange', value: (v, r) => 2 * r.ep - v.e },
      ],
    },
    {
      ask: 'Using the thickness and the void ratio at the end of primary consolidation, how much more does the clay settle from then until {T} years after the fill is placed?',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutVoidRatio', value: (v, r) => 1000 * v.C * r.Hp * Math.log10(v.T / v.t) },
        { name: 'usedNaturalLogarithm', value: (v, r) => r.s * Math.LN10 },
        { name: 'usedOnlyLaterTime', value: (v, r) => r.ten * Math.log10(v.T) },
        { name: 'usedDifferenceOfTimes', value: (v, r) => (r.ten * (v.T - v.t)) / 10 },
        { name: 'gaveOneTenfold', value: (v, r) => r.ten },
        { name: 'tookHalf', value: (v, r) => r.s / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s) && Math.abs(x - (r.s * v.H) / r.Hp) >= 0.05 * r.s, // also clear of the answer with the original thickness
    },
    {
      ask: 'Determine the total settlement of the clay {T} years after the fill is placed.',
      pick: 'all', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutSecondary', value: (v, r) => v.S },
        { name: 'gaveSecondaryOnly', value: (v, r) => r.s },
        { name: 'usedOneTenfold', value: (v, r) => v.S + r.ten },
        { name: 'usedNaturalLogarithm', value: (v, r) => v.S + r.s * Math.LN10 },
        { name: 'leftOutVoidRatio', value: (v, r) => v.S + 1000 * v.C * r.Hp * Math.log10(v.T / v.t) },
        { name: 'doubledSecondary', value: (v, r) => v.S + 2 * r.s },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.all) >= 0.05 * Math.abs(r.all),
    },
  ],

  solution: (v, r) => [
    `The solids do not change: Δe = ${v.S}(1 + ${v.e})/${1000 * v.H} = ${g(v.e - r.ep)}, so the void ratio is ${v.e} − ${g(v.e - r.ep)} = ${say(r.ep)}, and the layer is ${g(r.Hp)} m thick.`,
    `Secondary settlement: C<sub>α</sub>H<sub>p</sub>/(1 + e<sub>p</sub>) log(t/t<sub>p</sub>) = ${v.C}(${g(1000 * r.Hp)})/${g(1 + r.ep)} × log(${v.T}/${v.t}) = ${say(r.s)} mm.`,
    `Total: ${v.S} + ${g(r.s)} = ${say(r.all)} mm. Each tenfold increase of time adds ${g(r.ten)} mm, however long one waits.`,
  ],

  refs: ['Soil mechanics: secondary compression'],

  // Hand-solved: 1 − 200(2)/4000 = 0.900; 0.02(3800)/1.9 = 40; log 10 = 1; 240.
  reference_instance: { vars: { H: 4, e: 1, S: 200, C: 0.02, t: 2, T: 20 }, answers: ['0.900', '40.0', '240'] },

  status: 'verified',
  bank_version: null,
};
