// PSAD-FTG-SIGN-001 — footing of a road sign in the wind: safety against overturning, eccentricity, largest pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { signFooting } from '../../../js/models/signFooting.js';
import { figSignFooting } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-SIGN-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.eccentric-loading',
  archetype: 'Footing of a road sign in the wind: safety against overturning, eccentricity, largest pressure',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 80, max: 260, step: 10, unit: 'kN' },
    H: { min: 6, max: 24, step: 1, unit: 'kN' },
    z: { min: 4, max: 7, step: 0.5, unit: 'm' },
    B: { min: 1.8, max: 3.2, step: 0.2, unit: 'm' },
    L: { min: 1.4, max: 2.4, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the footing lifts on one side but is safe', test: (v) => { let r; try { r = signFooting(v); } catch { return false; } return r.F >= 1.5 && r.F <= 2.7 && r.q <= 250; } },
  ],

  stem: 'A road sign stands on a footing that measures {B} m along the direction of the wind and {L} m across it. The sign, its post, the footing and the soil on it weigh {W} kN together, and this weight acts at the middle of the footing. The wind pushes the sign with {H} kN, at {z} m above the bottom of the footing. The soil cannot pull on the footing. Neglect the soil at its sides.',

  figure: figSignFooting,
  model: signFooting,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against overturning.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'usedWholeWidth', value: (v, r) => 2 * r.F },
        { name: 'usedOtherSide', value: (v, r) => (v.W * v.L) / (2 * r.M) },
        { name: 'usedThird', value: (v, r) => (2 * r.F) / 3 },
        { name: 'inverted', value: (v, r) => 1 / r.F },
        { name: 'usedForces', value: (v, r) => v.W / v.H / v.z },
        { name: 'subtractedOne', value: (v, r) => r.F - 1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
    {
      ask: 'Determine the eccentricity of the resultant at the bottom of the footing.',
      pick: 'e', unit: 'm', sig: 3,
      distractors: [
        { name: 'measuredFromEdge', value: (v, r) => v.B / 2 - r.e },
        { name: 'gaveKern', value: (v, r) => v.B / 6 },
        { name: 'usedHalfMoment', value: (v, r) => r.e / 2 },
        { name: 'usedOneThirdHeight', value: (v, r) => (2 * r.e) / 3 },
        { name: 'gaveContact', value: (v, r) => r.c },
        { name: 'doubledIt', value: (v, r) => 2 * r.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.05 * Math.abs(r.e),
    },
    {
      ask: 'Determine the largest pressure on the soil.',
      pick: 'q', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedFullContact', value: (v, r) => (v.W / (v.B * v.L)) * (1 + (6 * r.e) / v.B) },
        { name: 'gaveMean', value: (v, r) => v.W / (v.B * v.L) },
        { name: 'meanOverContact', value: (v, r) => v.W / (r.c * v.L) },
        { name: 'usedReducedWidth', value: (v, r) => v.W / ((v.B - 2 * r.e) * v.L) },
        { name: 'twiceTheMean', value: (v, r) => (2 * v.W) / (v.B * v.L) },
        { name: 'usedContactOfE', value: (v, r) => (2 * v.W) / (3 * r.e * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `Overturning moment: ${v.H}(${v.z}) = ${g(r.M)} kN·m. The weight holds with ${v.W}(${v.B}/2) = ${g((v.W * v.B) / 2)} kN·m. Factor: ${g((v.W * v.B) / 2)}/${g(r.M)} = ${say(r.F)}.`,
    `e = ${g(r.M)}/${v.W} = ${say(r.e)} m, more than one sixth of the length along the wind, ${v.B}/6 = ${g(v.B / 6)} m, so one side of the footing lifts.`,
    `The pressure is a triangle whose center lies under the resultant, ${v.B}/2 − ${g(r.e)} = ${g(v.B / 2 - r.e)} m from the edge. Its length is 3(${g(v.B / 2 - r.e)}) = ${g(r.c)} m. ½q(${g(r.c)})(${v.L}) = ${v.W}, so q = ${say(r.q)} kPa.`,
  ],

  refs: ['Foundation design: footings with large eccentricity'],

  // Hand-solved: 2.00; 0.500; 107.
  reference_instance: { vars: { W: 120, H: 10, z: 6, B: 2, L: 1.5 }, answers: ['2.00', '0.500', '107'] },

  status: 'verified',
  bank_version: null,
};
