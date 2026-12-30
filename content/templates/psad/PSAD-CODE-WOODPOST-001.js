// PSAD-CODE-WOODPOST-001 — timber post: buckling stress, allowable stress with the column factor, safe load.
// Situation. Original scenario and wording (ROADMAP §3).
import { woodColumn } from '../../../js/models/woodColumn.js';
import { figWoodPost } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-WOODPOST-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.masonry-timber-provisions',
  archetype: 'Timber post: buckling stress, allowable stress with the column factor, safe load',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 100, max: 200, step: 25, unit: 'mm' },
    d: { min: 150, max: 300, step: 25, unit: 'mm' },
    L: { min: 2.4, max: 4.5, step: 0.1, unit: 'm' },
    E: { min: 7, max: 13, step: 0.5, unit: 'GPa' },
    Fc: { min: 5, max: 11, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the larger side is larger', test: (v) => v.d >= v.b + 25 && v.d <= 2 * v.b },
    { rule: 'the slenderness is 14 to 32', test: (v) => { let r; try { r = woodColumn(v); } catch { return false; } return r.s >= 14 && r.s <= 32; } },
    { rule: 'buckling lowers the stress', test: (v) => { let r; try { r = woodColumn(v); } catch { return false; } return r.Cp >= 0.35 && r.Cp <= 0.85; } },
  ],

  stem: 'A solid timber post {b} mm by {d} mm is {L} m high. Its ends are held against moving sideways but are free to turn, so take the effective length as the full height in both directions. The allowable stress in compression along the grain, before any reduction for buckling, is F<sub>c</sub>* = {Fc} MPa, and the modulus of elasticity is {E} GPa. Use F<sub>cE</sub> = 0.30E/(L<sub>e</sub>/d)² with the smaller side for d, and C<sub>P</sub> = (1 + z)/1.6 − √{[(1 + z)/1.6]² − z/0.8}, with z = F<sub>cE</sub>/F<sub>c</sub>*.',

  figure: figWoodPost,
  model: woodColumn,
  live: null,

  items: [
    {
      ask: 'Determine the buckling stress F<sub>cE</sub> that rules.',
      pick: 'Fe', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedLargerSide', value: (v, r) => (r.Fe * v.d ** 2) / v.b ** 2 },
        { name: 'usedEulerWithRadius', value: (v, r) => (Math.PI ** 2 / 12 / 0.3) * r.Fe },
        { name: 'usedMeanSide', value: (v, r) => (r.Fe * ((v.b + v.d) / 2) ** 2) / v.b ** 2 },
        { name: 'leftOutFactor', value: (v, r) => r.Fe / 0.3 },
        { name: 'usedHalfFactor', value: (v, r) => r.Fe / 2 },
        { name: 'usedBothSides', value: (v, r) => (r.Fe * v.d) / v.b },
      ],
    },
    {
      ask: 'Determine the allowable compressive stress of the post.',
      pick: 'F', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutBuckling', value: (v, r) => v.Fc },
        { name: 'usedBucklingStress', value: (v, r) => r.Fe },
        { name: 'usedPlusRoot', value: (v, r) => v.Fc * (2 * ((1 + r.Fe / v.Fc) / 1.6) - r.Cp) },
        { name: 'leftOutRoot', value: (v, r) => (v.Fc * (1 + r.Fe / v.Fc)) / 1.6 },
        { name: 'tookSmallerOverTwo', value: (v, r) => Math.min(v.Fc, r.Fe) / 2 },
        { name: 'multipliedByRatio', value: (v, r) => r.Cp * r.Fe },
        { name: 'usedProductOverSum', value: (v, r) => (v.Fc * r.Fe) / (v.Fc + r.Fe) },
        { name: 'usedFactorTwice', value: (v, r) => r.Cp ** 2 * v.Fc },
        { name: 'tookEightTenths', value: (v, r) => 0.8 * Math.min(v.Fc, r.Fe) },
      ],
      valid: (x, v) => x < v.Fc,
    },
    {
      ask: 'Determine the safe axial load on the post.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutBuckling', value: (v, r) => (v.Fc * v.b * v.d) / 1000 },
        { name: 'usedBucklingStress', value: (v, r) => (r.Fe * v.b * v.d) / 1000 },
        { name: 'usedSquareOfSmallerSide', value: (v, r) => (r.F * v.b * v.b) / 1000 },
        { name: 'usedFactorTwice', value: (v, r) => r.P * r.Cp },
        { name: 'usedSquareOfLargerSide', value: (v, r) => (r.F * v.d * v.d) / 1000 },
        { name: 'tookHalf', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v) => x <= (v.Fc * v.b * v.d) / 1000,
    },
  ],

  solution: (v, r) => [
    `Slenderness on the smaller side: ${g(1000 * v.L)}/${v.b} = ${g(r.s)}.`,
    `F<sub>cE</sub> = 0.30(${g(1000 * v.E)})/(${g(r.s)})² = ${say(r.Fe)} MPa.`,
    `z = ${g(r.Fe)}/${v.Fc} = ${g(r.Fe / v.Fc)}, so (1 + z)/1.6 = ${g((1 + r.Fe / v.Fc) / 1.6)} and C<sub>P</sub> = ${g(r.Cp)}.`,
    `Allowable stress: ${g(r.Cp)}(${v.Fc}) = ${say(r.F)} MPa. It is below both limits, as it must be.`,
    `Safe load: ${g(r.F)}(${v.b})(${v.d})/1000 = ${say(r.P)} kN.`,
  ],

  refs: ['NSCP 2015 Chapter 6: wood, column stability factor'],

  // Hand-solved: L/d = 20, 3000/400 = 7.50; z = 1: 1.25 − √0.3125 = 0.69098, 5.18; 5.1824(30) = 155.
  reference_instance: { vars: { b: 150, d: 200, L: 3, E: 10, Fc: 7.5 }, answers: ['7.50', '5.18', '155'] },

  status: 'verified',
  bank_version: null,
};
