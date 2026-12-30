// PSAD-STEEL-WELDEDANGLE-001 — angle welded along one leg: its center, rupture strength with shear lag, least weld length.
// Situation. Original scenario and wording (ROADMAP §3).
import { weldedAngle } from '../../../js/models/weldedAngle.js';
import { figWeldedAngle } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-WELDEDANGLE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.tension-members',
  archetype: 'Angle welded along one leg: its center, rupture strength with shear lag, least weld length',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 75, max: 150, step: 25, unit: 'mm' },
    t: { min: 6, max: 14, step: 2, unit: 'mm' },
    L: { min: 90, max: 240, step: 10, unit: 'mm' },
    Pu: { min: 150, max: 650, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'a rolled angle', test: (v) => v.t >= 0.07 * v.b && v.t <= 0.14 * v.b },
    { rule: 'the weld is as long as the leg or longer', test: (v) => v.L >= v.b && v.L <= 2 * v.b },
    { rule: 'yielding does not govern the pull, and the weld may be shorter than it is', test: (v) => { let r; try { r = weldedAngle(v); } catch { return false; } return v.Pu <= 0.98 * r.Y && r.u >= 0.55 && r.Lm <= 0.92 * v.L && r.Lm >= 40; } },
  ],

  stem: 'An angle {b} × {b} × {t} mm is a tension member. Only one of its legs is welded to a gusset plate, along the two edges of the leg, over a length of {L} mm each. There is no weld across the end. Take the angle as two rectangles and neglect its fillets. F<sub>y</sub> = 248 MPa, F<sub>u</sub> = 400 MPa. The shear lag factor is U = 1 − x̄/ℓ, where x̄ is the distance from the face of the plate to the centroid of the angle’s section and ℓ is the length of the welds.',

  figure: figWeldedAngle,
  model: weldedAngle,
  live: null,

  items: [
    {
      ask: 'Determine x̄.',
      pick: 'x', unit: 'mm', sig: 3,
      distractors: [
        { name: 'halfLeg', value: (v, r) => v.b / 2 },
        { name: 'quarterLeg', value: (v, r) => v.b / 4 },
        { name: 'squareCorner', value: (v, r) => (v.b * v.b + v.t * v.t) / (4 * v.b) },
        { name: 'cornerTwice', value: (v, r) => (v.b * v.t * (v.t / 2) + v.b * v.t * (v.b / 2)) / r.A },
        { name: 'fromTheOutside', value: (v, r) => r.x + v.t },
        { name: 'thirdLeg', value: (v, r) => v.b / 3 },
        { name: 'fromInside', value: (v, r) => r.x - v.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'Determine the design tensile strength in rupture of the angle, φP<sub>n</sub> with φ = 0.75.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noLag', value: (v, r) => 0.3 * r.A },
        { name: 'noPhi', value: (v, r) => r.R / 0.75 },
        { name: 'yieldStress', value: (v, r) => (0.75 * 248 * r.A * r.U) / 1000 },
        { name: 'phiOfYielding', value: (v, r) => (r.R * 0.9) / 0.75 },
        { name: 'oneLeg', value: (v, r) => (0.3 * v.b * v.t) },
        { name: 'yielding', value: (v, r) => r.Y },
        { name: 'lagOfHalfLeg', value: (v, r) => 0.3 * r.A * (1 - v.b / 2 / v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.R) >= 0.03 * r.R,
    },
    {
      ask: 'The factored pull is only {Pu} kN. Look only at rupture of the angle, not at the strength of the welds. What is the least length of each weld that satisfies it?',
      pick: 'Lm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'shareOfLength', value: (v, r) => (v.L * v.Pu) / r.R },
        { name: 'ratioOnly', value: (v, r) => r.x / r.u },
        { name: 'noPhi', value: (v, r) => r.x / (1 - 0.75 * r.u) },
        { name: 'halfLeg', value: (v, r) => v.b / 2 / (1 - r.u) },
        { name: 'yieldStress', value: (v, r) => r.x / (1 - v.Pu / r.Y) },
        { name: 'sameLength', value: (v, r) => v.L },
        { name: 'leg', value: (v, r) => v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Lm) >= 0.03 * r.Lm,
    },
  ],

  solution: (v, r) => [
    `A = ${v.t}(2 × ${v.b} − ${v.t}) = ${r.A} mm². With the leg against the plate as one rectangle, ${v.b} × ${v.t}, and the rest as the other, ${v.b - v.t} × ${v.t}: x̄ = [${v.b * v.t}(${v.t / 2}) + ${(v.b - v.t) * v.t}(${(v.b + v.t) / 2})]/${r.A} = ${say(r.x)} mm.`,
    `U = 1 − ${g(r.x)}/${v.L} = ${g(r.U)}. φP<sub>n</sub> = 0.75(400)(${g(r.U)})(${r.A})/1000 = ${say(r.R)} kN. Yielding of the whole section would allow 0.9(248)(${r.A})/1000 = ${g(r.Y)} kN, so ${r.R < r.Y ? 'rupture' : 'yielding'} governs the angle.`,
    `Needed: U = ${v.Pu}/[0.75(400)(${r.A})/1000] = ${g(r.u)}. 1 − x̄/ℓ = ${g(r.u)} gives ℓ = ${g(r.x)}/(1 − ${g(r.u)}) = ${say(r.Lm)} mm. The welds themselves need a separate check, and in most cases they ask for more length than this.`,
  ],

  refs: ['NSCP 2015 Section 504: tension members, shear lag'],

  // Hand-solved: 100 x 10, 160 mm, 380 kN: 28.6842; U = 0.820724: 467.81; 0.666667: 86.0526.
  reference_instance: { vars: { b: 100, t: 10, L: 160, Pu: 380 }, answers: ['28.7', '468', '86.1'] },

  status: 'verified',
  bank_version: null,
};
