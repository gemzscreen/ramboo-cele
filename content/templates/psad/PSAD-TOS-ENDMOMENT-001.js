// PSAD-TOS-ENDMOMENT-001 — simple beam with a moment at one support: slope there, place and size of the largest deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { endMomentBeam } from '../../../js/models/endMomentBeam.js';
import { figEndMomentBeam } from '../../../js/figures/trussesAndTires.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-ENDMOMENT-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Simple beam with a moment at one support: slope there, place and size of the largest deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    M: { min: 30, max: 120, step: 5, unit: 'kN·m' },
    L: { min: 4, max: 9, step: 0.5, unit: 'm' },
    EI: { min: 10, max: 60, step: 2, unit: 'MN·m²' },
  },
  constraints: [
    { rule: 'the deflection is L/1500 to L/250', test: (v) => { let r; try { r = endMomentBeam(v); } catch { return false; } return r.y >= v.L / 1.5 && r.y <= v.L * 4; } },
  ],

  stem: 'A simply supported beam AB with a span of {L} m carries only a moment of {M} kN·m, applied at its support A. The stiffness EI is {EI} MN·m² on the whole length.',

  figure: figEndMomentBeam,
  model: endMomentBeam,
  live: null,

  items: [
    {
      ask: 'Determine the slope of the beam at A.',
      pick: 'qA', unit: '×10⁻³ rad', sig: 3,
      distractors: [
        { name: 'gaveOtherEnd', value: (v, r) => r.qB },
        { name: 'usedHalf', value: (v, r) => (v.M * v.L) / (2 * v.EI) },
        { name: 'usedCantilever', value: (v, r) => (v.M * v.L) / v.EI },
        { name: 'usedFixedFarEnd', value: (v, r) => (v.M * v.L) / (4 * v.EI) },
        { name: 'usedEighth', value: (v, r) => (v.M * v.L) / (8 * v.EI) },
        { name: 'usedTwentyFourth', value: (v, r) => (v.M * v.L) / (24 * v.EI) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qA) >= 0.05 * Math.abs(r.qA),
    },
    {
      ask: 'How far from A is the largest deflection?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'measuredFromB', value: (v, r) => v.L - r.x },
        { name: 'usedMiddle', value: (v, r) => v.L / 2 },
        { name: 'usedThird', value: (v, r) => v.L / 3 },
        { name: 'usedQuarter', value: (v, r) => v.L / 4 },
        { name: 'usedRootOfTwo', value: (v, r) => v.L * (1 - 1 / Math.SQRT2) },
        { name: 'usedTwoThirds', value: (v, r) => (2 * v.L) / 3 },
      ],
      valid: (x, v, r) => x > 0 && x < v.L && Math.abs(x - r.x) >= 0.05 * r.x,
    },
    {
      ask: 'Determine the largest deflection.',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedBothEnds', value: (v, r) => (v.M * v.L * v.L) / (8 * v.EI) },
        { name: 'usedCantilever', value: (v, r) => (v.M * v.L * v.L) / (2 * v.EI) },
        { name: 'usedPointLoadFormula', value: (v, r) => (v.M * v.L * v.L) / (48 * v.EI) },
        { name: 'usedFixedFarEnd', value: (v, r) => (v.M * v.L * v.L) / (27 * v.EI) },
        { name: 'usedNinth', value: (v, r) => (v.M * v.L * v.L) / (9 * v.EI) },
        { name: 'usedSlopeTimesPlace', value: (v, r) => r.qA * r.x },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * r.y,
    },
  ],

  solution: (v, r) => [
    `The moment falls evenly from ${v.M} kN·m at A to zero at B. Slope at A: ML/(3EI) = ${v.M}(${v.L})/(3 × ${v.EI}) = ${say(r.qA)} × 10⁻³ rad. At B it is half of this.`,
    `At a distance s from B, y = M s(L² − s²)/(6LEI). The slope is zero at s = L/√3 = ${g(v.L - r.x)} m, which is ${say(r.x)} m from A.`,
    `y = ML²/(9√3 EI) = ${v.M}(${v.L})²/(15.588 × ${v.EI}) = ${say(r.y)} mm.`,
  ],

  refs: ['Theory of structures: deflections of beams, conjugate beam'],

  // Hand-solved: 6; 2.54; 6.93.
  reference_instance: { vars: { M: 60, L: 6, EI: 20 }, answers: ['6.00', '2.54', '6.93'] },

  status: 'verified',
  bank_version: null,
};
