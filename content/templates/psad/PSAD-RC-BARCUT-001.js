// PSAD-RC-BARCUT-001 — simple beam in which some bottom bars stop early: factored moment, point where they are no longer needed, their length.
// Situation. Original scenario and wording (ROADMAP §3).
import { barCut } from '../../../js/models/barCut.js';
import { figBarCut } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-BARCUT-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.development-splices',
  archetype: 'Simple beam in which some bottom bars stop early: factored moment, point where they are no longer needed, their length',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 5, max: 9, step: 0.25, unit: 'm' },
    w: { min: 20, max: 60, step: 1, unit: 'kN/m' },
    R: { min: 80, max: 300, step: 5, unit: 'kN·m' },
    d: { min: 400, max: 650, step: 10, unit: 'mm' },
    q: { min: 20, max: 25, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'some of the bars go through', test: (v) => { let r; try { r = barCut(v); } catch { return false; } return v.R >= 0.4 * r.M && v.R <= 0.68 * r.M; } },
    { rule: 'bars that stop well before the supports', test: (v) => { let r; try { r = barCut(v); } catch { return false; } return r.l <= 0.9 * v.L; } },
    { rule: 'a common height', test: (v) => 1000 * v.L >= 9 * v.d && 1000 * v.L <= 16 * v.d },
  ],

  stem: 'A simple concrete beam has a span of {L} m and carries a factored load of {w} kN/m. Its effective depth is {d} mm. Some of the {q} mm bottom bars will stop before the supports. The bars that go through give a design strength φMₙ of {R} kN·m.',

  figure: figBarCut,
  model: barCut,
  live: null,

  items: [
    {
      ask: 'What is the factored moment at the middle of the span?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'fixedEnds', value: (v, r) => (v.w * v.L * v.L) / 12 },
        { name: 'continuous', value: (v, r) => (v.w * v.L * v.L) / 10 },
        { name: 'cantilever', value: (v, r) => (v.w * v.L * v.L) / 2 },
        { name: 'strengthSubtracted', value: (v, r) => r.M - v.R },
        { name: 'sixteenth', value: (v, r) => (v.w * v.L * v.L) / 16 },
        { name: 'quarter', value: (v, r) => (v.w * v.L * v.L) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'How far from a support are the bars that stop no longer needed for the moment?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'fromMiddle', value: (v, r) => r.z },
        { name: 'straightLine', value: (v, r) => (v.R * v.L) / (2 * r.M) },
        { name: 'shareOfHalf', value: (v, r) => (v.L * (r.M - v.R)) / (2 * r.M) },
        { name: 'depthTaken', value: (v, r) => r.x - v.d / 1000 },
        { name: 'depthAdded', value: (v, r) => r.x + v.d / 1000 },
        { name: 'double', value: (v, r) => 2 * r.x },
        { name: 'half', value: (v, r) => r.x / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x && x < v.L / 2,
    },
    {
      ask: 'The code asks for these bars to go past that point by the effective depth or 12 bar diameters, whichever is larger. How long must they be at least?',
      pick: 'l', unit: 'm', sig: 3,
      distractors: [
        { name: 'noExtension', value: (v, r) => 2 * r.z },
        { name: 'barDiameters', value: (v, r) => 2 * (r.z + (12 * v.q) / 1000) },
        { name: 'oneEndOnly', value: (v, r) => 2 * r.z + v.d / 1000 },
        { name: 'bothAdded', value: (v, r) => 2 * (r.z + (v.d + 12 * v.q) / 1000) },
        { name: 'fromSupport', value: (v, r) => 2 * (r.x + v.d / 1000) },
        { name: 'wholeSpan', value: (v, r) => v.L },
        { name: 'halfLength', value: (v, r) => r.l / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.03 * r.l,
    },
  ],

  solution: (v, r) => [
    `M<sub>u</sub> = wL²/8 = ${v.w}(${v.L})²/8 = ${say(r.M)} kN·m.`,
    `At a distance x from a support the moment is wx(L − x)/2. From the middle it falls by wz²/2, so ${v.R} = ${g(r.M)} − ${v.w}z²/2 and z = √[2(${g(r.M)} − ${v.R})/${v.w}] = ${g(r.z)} m. From the support: ${v.L / 2} − ${g(r.z)} = ${say(r.x)} m.`,
    `12 bar diameters are ${12 * v.q} mm, and the effective depth of ${v.d} mm is larger. Length: 2(${g(r.z)} + ${v.d / 1000}) = ${say(r.l)} m. A slanting crack moves the pull in the steel along the beam, and this is why the bars must go on. The development length and the shear at the end of the bars need checks of their own.`,
  ],

  refs: ['Reinforced concrete: cutoff of bars'],

  // Hand-solved: 245; root of 5.75 = 2.397916: 3.5 less this = 1.102084; 2(2.897916) = 5.79583.
  reference_instance: { vars: { L: 7, w: 40, R: 130, d: 500, q: 25 }, answers: ['245', '1.10', '5.80'] },

  status: 'verified',
  bank_version: null,
};
