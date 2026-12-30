// PSAD-STEEL-RINGWELD-001 — pipe arm welded all around to a plate: force on the weld from bending and from shear, weld leg.
// Situation. Original scenario and wording (ROADMAP §3).
import { ringWeld } from '../../../js/models/ringWeld.js';
import { figRingWeld } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-RINGWELD-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Pipe arm welded all around to a plate: force on the weld from bending and from shear, weld leg',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 100, max: 220, step: 10, unit: 'mm' },
    P: { min: 5, max: 40, step: 1, unit: 'kN' },
    e: { min: 160, max: 900, step: 20, unit: 'mm' },
    q: { min: 100, max: 160, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a weld that one can make', test: (v) => { let r; try { r = ringWeld(v); } catch { return false; } return r.t >= 3 && r.t <= 10; } },
    { rule: 'an arm longer than the pipe is wide', test: (v) => v.e >= v.D },
  ],

  stem: 'A steel pipe {D} mm in outside diameter is welded all around to an upright plate. It stands out level from the plate and carries {P} kN at {e} mm from the plate. Treat the weld as a thin ring with the diameter of the pipe.',

  figure: figRingWeld,
  model: ringWeld,
  live: null,

  items: [
    {
      ask: 'What is the largest force on each millimeter of the weld from the bending moment?',
      pick: 'f', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'polarRing', value: (v, r) => r.f / 2 },
        { name: 'diameterForRadius', value: (v, r) => r.f / 4 },
        { name: 'squareRing', value: (v, r) => (3000 * v.P * v.e) / (4 * v.D * v.D) },
        { name: 'twoSides', value: (v, r) => (1000 * v.P * v.e) / (v.D * v.D) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.f },
        { name: 'piLeftOut', value: (v, r) => (4000 * v.P * v.e) / (v.D * v.D) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
    {
      ask: 'What is the force on each millimeter of the weld from the shear? Spread it evenly over the whole ring.',
      pick: 'g', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'diameterOnly', value: (v, r) => (1000 * v.P) / v.D },
        { name: 'halfRing', value: (v, r) => 2 * r.g },
        { name: 'twoRings', value: (v, r) => r.g / 2 },
        { name: 'twoDiameters', value: (v, r) => (1000 * v.P) / (2 * v.D) },
        { name: 'fourDiameters', value: (v, r) => (1000 * v.P) / (4 * v.D) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.g },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.g) >= 0.03 * r.g,
    },
    {
      ask: 'What leg does the fillet weld need, if its throat can safely take {q} MPa? The two forces act at a right angle to each other.',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'throatForLeg', value: (v, r) => Math.hypot(r.f, r.g) / v.q },
        { name: 'throatMultiplied', value: (v, r) => (0.707 * Math.hypot(r.f, r.g)) / v.q },
        { name: 'forcesAdded', value: (v, r) => (r.f + r.g) / (0.707 * v.q) },
        { name: 'shearOnly', value: (v, r) => r.g / (0.707 * v.q) },
        { name: 'double', value: (v, r) => 2 * r.t },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Treat the ring as a line. Its section modulus for each millimeter of weld width is πD²/4 = π(${v.D})²/4 = ${g((Math.PI * v.D * v.D) / 4)} mm². M = ${v.P}(${v.e}) = ${g(v.P * v.e)} kN·mm. At the top and the bottom of the ring, f = ${g(1000 * v.P * v.e)}/${g((Math.PI * v.D * v.D) / 4)} = ${say(r.f)} N/mm.`,
    `The ring is πD = ${g(Math.PI * v.D)} mm long: ${1000 * v.P}/${g(Math.PI * v.D)} = ${say(r.g)} N/mm.`,
    `Together: √(${g(r.f)}² + ${g(r.g)}²) = ${g(Math.hypot(r.f, r.g))} N/mm. The throat is 0.707 of the leg, so the leg must be ${g(Math.hypot(r.f, r.g))}/[0.707(${v.q})] = ${say(r.t)} mm. In practice the next larger common size is used, and the code gives a least size for the thickness of the parts. Bending decides here. A wider pipe helps with the square of its diameter.`,
  ],

  refs: ['Steel design: weld treated as a line'],

  // Hand-solved: 8.4e6/20 106.19 = 417.782; 14 000/502.655 = 27.8521; 418.709/102.515 = 4.08437.
  reference_instance: { vars: { D: 160, P: 14, e: 600, q: 145 }, answers: ['418', '27.9', '4.08'] },

  status: 'verified',
  bank_version: null,
};
