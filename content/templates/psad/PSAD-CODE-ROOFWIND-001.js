// PSAD-CODE-ROOFWIND-001 — roof beam with roof live load and wind: governing factored load, moment, net uplift.
// Situation. Original scenario and wording (ROADMAP §3).
import { roofBeamLoads } from '../../../js/models/roofBeamLoads.js';
import { figRoofBeam } from '../../../js/figures/blowsAndWind.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-ROOFWIND-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.load-combinations',
  archetype: 'Roof beam with roof live load and wind: governing factored load, moment, net uplift',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    L: { min: 5, max: 10, step: 0.5, unit: 'm' },
    D: { min: 0.6, max: 1.4, step: 0.1, unit: 'kPa' },
    Lr: { min: 0.6, max: 1, step: 0.05, unit: 'kPa' },
    W: { min: 0.3, max: 2.4, step: 0.1, unit: 'kPa' },
    U: { min: 1.4, max: 3, step: 0.1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the wind lifts the roof', test: (v) => { let r; try { r = roofBeamLoads(v); } catch { return false; } return r.up / v.s >= 0.4; } },
    { rule: 'one combination governs clearly', test: (v) => { let r; try { r = roofBeamLoads(v); } catch { return false; } return Math.abs(r.c2 - r.c3) >= 0.1; } },
  ],

  stem: 'Beams of a light steel roof are simply supported on spans of {L} m and stand {s} m apart. The dead load of the roof, with the beams, is {D} kPa, and the roof live load is {Lr} kPa. Wind from one direction presses the roof down with {W} kPa, and wind from another direction lifts it with {U} kPa. Both wind pressures are at strength level, as in NSCP 2015. Consider these combinations: 1.4D; 1.2D + 1.6L<sub>r</sub> + 0.5W; 1.2D + 1.0W + 0.5L<sub>r</sub>; 0.9D + 1.0W.',

  figure: figRoofBeam,
  model: roofBeamLoads,
  live: null,

  items: [
    {
      ask: 'Determine the largest factored load that presses down on an interior beam.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'tookOtherCombination', value: (v, r) => v.s * Math.min(r.c2, r.c3) },
        { name: 'usedDeadLoadOnly', value: (v, r) => v.s * r.c1 },
        { name: 'leftOutWind', value: (v, r) => v.s * (1.2 * v.D + 1.6 * v.Lr) },
        { name: 'leftOutFactors', value: (v, r) => v.s * (v.D + v.Lr + v.W) },
        { name: 'tookFullWindAndLive', value: (v, r) => v.s * (1.2 * v.D + 1.6 * v.Lr + v.W) },
        { name: 'leftOutSpacing', value: (v, r) => r.w / v.s },
        { name: 'tookHalfOfSpacing', value: (v, r) => r.w / 2 },
      ],
    },
    {
      ask: 'Determine the largest factored moment in the beam from this load.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedFixedEnds', value: (v, r) => (r.w * v.L * v.L) / 12 },
        { name: 'usedCantilever', value: (v, r) => (r.w * v.L * v.L) / 2 },
        { name: 'tookOtherCombination', value: (v, r) => (v.s * Math.min(r.c2, r.c3) * v.L * v.L) / 8 },
        { name: 'usedTenth', value: (v, r) => (r.w * v.L * v.L) / 10 },
        { name: 'gaveMomentOfUplift', value: (v, r) => (r.up * v.L * v.L) / 8 },
        { name: 'leftOutFactors', value: (v, r) => (v.s * (v.D + v.Lr + v.W) * v.L * v.L) / 8 },
        { name: 'usedPointLoad', value: (v, r) => (r.w * v.L * v.L) / 4 },
      ],
    },
    {
      ask: 'Determine the largest net factored uplift on the beam.',
      pick: 'up', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutDeadLoad', value: (v, r) => v.s * v.U },
        { name: 'usedWholeDeadLoad', value: (v, r) => v.s * (v.U - v.D) },
        { name: 'increasedDeadLoad', value: (v, r) => v.s * (v.U - 1.2 * v.D) },
        { name: 'leftOutSpacing', value: (v, r) => r.up / v.s },
        { name: 'usedHalfOfWind', value: (v, r) => v.s * Math.abs(0.5 * v.U - 0.9 * v.D) },
        { name: 'usedOldWindFactor', value: (v, r) => v.s * (1.6 * v.U - 0.9 * v.D) },
        { name: 'subtractedLiveLoad', value: (v, r) => v.s * Math.abs(v.U - 0.9 * v.D - 0.5 * v.Lr) },
      ],
      valid: (x) => x > 0.05,
    },
  ],

  solution: (v, r) => [
    `1.4D = ${g(r.c1)} kPa. 1.2D + 1.6L<sub>r</sub> + 0.5W = ${g(1.2 * v.D)} + ${g(1.6 * v.Lr)} + ${g(0.5 * v.W)} = ${g(r.c2)} kPa. 1.2D + 1.0W + 0.5L<sub>r</sub> = ${g(1.2 * v.D)} + ${g(v.W)} + ${g(0.5 * v.Lr)} = ${g(r.c3)} kPa.`,
    `The largest governs: ${g(Math.max(r.c1, r.c2, r.c3))}(${v.s}) = ${say(r.w)} kN/m.`,
    `M = wL²/8 = ${g(r.w)}(${v.L})²/8 = ${say(r.M)} kN·m.`,
    `Uplift: the dead load helps, so it is taken at 0.9. Net: [${v.U} − 0.9(${v.D})](${v.s}) = ${say(r.up)} kN/m upward. The bottom flange is then in compression, and the connections must hold the beam down.`,
  ],

  refs: ['NSCP 2015 Section 203: strength combinations with roof live load and wind'],

  // Hand-solved: 1.2 + 1.28 + 0.3 = 2.78 kPa; 2.78(2) = 5.56; 5.56(64)/8 = 44.5; (1.9 − 0.9)(2) = 2.00.
  reference_instance: { vars: { s: 2, L: 8, D: 1, Lr: 0.8, W: 0.6, U: 1.9 }, answers: ['5.56', '44.5', '2.00'] },

  status: 'verified',
  bank_version: null,
};
