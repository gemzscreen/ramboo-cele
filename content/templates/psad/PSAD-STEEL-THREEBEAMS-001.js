// PSAD-STEEL-THREEBEAMS-001 — column with beams on three sides: moment, interaction ratio, ratio with one beam empty.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeBeams } from '../../../js/models/threeBeams.js';
import { figThreeBeams } from '../../../js/figures/bracesAndSpans.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-THREEBEAMS-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Column with beams on three sides: moment, interaction ratio, ratio with one beam empty',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    R1: { min: 300, max: 650, step: 10, unit: 'kN' },
    R2: { min: 100, max: 450, step: 10, unit: 'kN' },
    R3: { min: 60, max: 180, step: 10, unit: 'kN' },
    e1: { min: 200, max: 280, step: 10, unit: 'mm' },
    e2: { min: 70, max: 110, step: 10, unit: 'mm' },
    N: { min: 1500, max: 3000, step: 50, unit: 'kN' },
    X: { min: 200, max: 450, step: 10, unit: 'kN·m' },
    Y: { min: 80, max: 220, step: 10, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'the two flange beams differ', test: (v) => v.R1 - v.R2 >= 80 && v.R2 >= 0.3 * v.R1 },
    { rule: 'a usual column', test: (v) => v.Y >= 0.35 * v.X && v.Y <= 0.55 * v.X },
    { rule: 'the first equation holds in both cases, and the column is not hopeless', test: (v) => { let r; try { r = threeBeams(v); } catch { return false; } return r.q >= 0.24 && r.q2 >= 0.22 && r.I2 <= 1.15 && r.I >= 0.4 && Math.abs(r.I2 - r.I) >= 0.04; } },
  ],

  stem: 'Three beams end at the top of a steel column of one story. Beams 1 and 2 sit on opposite flanges. Their factored reactions are {R1} kN and {R2} kN, and each acts {e1} mm from the center of the column. Beam 3 is connected to one side of the web. Its factored reaction is {R3} kN, {e2} mm from the center. The design strengths of the column are φP<sub>n</sub> = {N} kN, φM<sub>nx</sub> = {X} kN·m and φM<sub>ny</sub> = {Y} kN·m. The moments need no magnification. For P<sub>u</sub>/φP<sub>n</sub> ≥ 0.2, use P<sub>u</sub>/φP<sub>n</sub> + (8/9)(M<sub>ux</sub>/φM<sub>nx</sub> + M<sub>uy</sub>/φM<sub>ny</sub>) ≤ 1.0.',

  figure: figThreeBeams,
  model: threeBeams,
  live: null,

  items: [
    {
      ask: 'Determine the factored moment about the strong axis at the top of the column, M<sub>ux</sub>.',
      pick: 'Mx', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'added', value: (v, r) => ((v.R1 + v.R2) * v.e1) / 1000 },
        { name: 'beam1Only', value: (v, r) => r.Mx2 },
        { name: 'otherDistance', value: (v, r) => ((v.R1 - v.R2) * v.e2) / 1000 },
        { name: 'withBeam3', value: (v, r) => ((v.R1 - v.R2 + v.R3) * v.e1) / 1000 },
        { name: 'mean', value: (v, r) => r.Mx / 2 },
        { name: 'beam2Only', value: (v, r) => (v.R2 * v.e1) / 1000 },
        { name: 'weakAxisIn', value: (v, r) => r.Mx + r.My },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mx) >= 0.03 * r.Mx,
    },
    {
      ask: 'Determine the left side of the interaction equation with all three beams loaded.',
      pick: 'I', unit: '', sig: 3,
      distractors: [
        { name: 'noEightNinths', value: (v, r) => r.q + r.Mx / v.X + r.My / v.Y },
        { name: 'halfAxial', value: (v, r) => r.q / 2 + r.Mx / v.X + r.My / v.Y },
        { name: 'strongOnly', value: (v, r) => r.q + ((8 / 9) * r.Mx) / v.X },
        { name: 'axialOnly', value: (v, r) => r.q },
        { name: 'axesSwapped', value: (v, r) => r.q + (8 / 9) * (r.Mx / v.Y + r.My / v.X) },
        { name: 'allFactored', value: (v, r) => (8 / 9) * (r.q + r.Mx / v.X + r.My / v.Y) },
        { name: 'beamsAdded', value: (v, r) => r.q + (8 / 9) * (((v.R1 + v.R2) * v.e1) / 1000 / v.X + r.My / v.Y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.025 * r.I,
    },
    {
      ask: 'What does it become when beam 2 carries nothing?',
      pick: 'I2', unit: '', sig: 3,
      distractors: [
        { name: 'sameLoad', value: (v, r) => r.q + (8 / 9) * (r.Mx2 / v.X + r.My / v.Y) },
        { name: 'sameMoment', value: (v, r) => r.q2 + (8 / 9) * (r.Mx / v.X + r.My / v.Y) },
        { name: 'noEightNinths', value: (v, r) => r.q2 + r.Mx2 / v.X + r.My / v.Y },
        { name: 'halfAxial', value: (v, r) => r.q2 / 2 + r.Mx2 / v.X + r.My / v.Y },
        { name: 'unchanged', value: (v, r) => r.I },
        { name: 'strongOnly', value: (v, r) => r.q2 + ((8 / 9) * r.Mx2) / v.X },
        { name: 'allFactored', value: (v, r) => (8 / 9) * (r.q2 + r.Mx2 / v.X + r.My / v.Y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I2) >= 0.025 * r.I2,
    },
  ],

  solution: (v, r) => [
    `Beams 1 and 2 bend the column in opposite directions: M<sub>ux</sub> = (${v.R1} − ${v.R2})(${v.e1}/1000) = ${say(r.Mx)} kN·m.`,
    `P<sub>u</sub> = ${v.R1} + ${v.R2} + ${v.R3} = ${r.P} kN and M<sub>uy</sub> = ${v.R3}(${v.e2}/1000) = ${g(r.My)} kN·m. P<sub>u</sub>/φP<sub>n</sub> = ${g(r.q)}, more than 0.2. ${g(r.q)} + (8/9)(${g(r.Mx)}/${v.X} + ${g(r.My)}/${v.Y}) = ${say(r.I)}.`,
    `Without beam 2: P<sub>u</sub> = ${v.R1 + v.R3} kN, a ratio of ${g(r.q2)}, and M<sub>ux</sub> = ${v.R1}(${v.e1}/1000) = ${g(r.Mx2)} kN·m. ${g(r.q2)} + (8/9)(${g(r.Mx2)}/${v.X} + ${g(r.My)}/${v.Y}) = ${say(r.I2)}.`,
    `Here less load makes the column ${r.I2 > r.I ? 'worse off' : 'better off'}${r.I2 > 1 ? ', and it is no longer safe' : ''}. Taking one beam away raises the moment but lowers the axial load, so both cases must be checked. In a real design the dead load of beam 2 always stays.`,
  ],

  refs: ['NSCP 2015 Section 508: combined axial force and flexure'],

  // Hand-solved: 500, 300, 100 kN, 220 and 90 mm, 2000 kN, 250 and 100: 44; 0.45 + (8/9)(0.176 + 0.09) = 0.686444; 0.3 + (8/9)(0.44 + 0.09) = 0.771111.
  reference_instance: { vars: { R1: 500, R2: 300, R3: 100, e1: 220, e2: 90, N: 2000, X: 250, Y: 100 }, answers: ['44.0', '0.686', '0.771'] },

  status: 'verified',
  bank_version: null,
};
