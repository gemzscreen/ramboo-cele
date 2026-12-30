// PSAD-STEEL-RUNWAY-001 — runway beam of a shop crane: largest moment and shear from two wheels, stress with the side force.
// Situation. Original scenario and wording (ROADMAP §3).
import { runwayBeam } from '../../../js/models/runwayBeam.js';
import { figRunwayBeam } from '../../../js/figures/gatesAndStairs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-RUNWAY-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Runway beam of a shop crane: largest moment and shear from two wheels, stress with the side force',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 6, max: 9, step: 0.5, unit: 'm' },
    s: { min: 2, max: 3, step: 0.1, unit: 'm' },
    P: { min: 40, max: 100, step: 5, unit: 'kN' },
    H: { min: 3, max: 9, step: 0.5, unit: 'kN' },
    Sx: { min: 1500, max: 3200, step: 100, unit: '×10³ mm³' },
    Sy: { min: 250, max: 550, step: 25, unit: '×10³ mm³' },
  },
  constraints: [
    { rule: 'the side force is 7 to 10% of the wheel load', test: (v) => v.H >= 0.07 * v.P && v.H <= 0.1 * v.P },
    { rule: 'the stress is 100 to 200 MPa', test: (v) => { let r; try { r = runwayBeam(v); } catch { return false; } return r.f >= 100 && r.f <= 200; } },
    { rule: 'a common shape', test: (v) => v.Sx >= 5 * v.Sy && v.Sx <= 7 * v.Sy },
  ],

  stem: 'A shop crane runs on steel beams with simple spans of {L} m. On one beam, its two wheels are {s} m apart. Each presses down with {P} kN, impact included, and pushes sideways on the top flange with {H} kN. The beam has S<sub>x</sub> = {Sx} × 10³ mm³ and S<sub>y</sub> = {Sy} × 10³ mm³. Neglect the weight of the beam and the rail.',

  figure: figRunwayBeam,
  model: runwayBeam,
  live: null,

  items: [
    {
      ask: 'Determine the largest vertical bending moment in the beam as the crane moves along it.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'wheelsEvenAboutMiddle', value: (v, r) => (v.P * (v.L - v.s)) / 2 },
        { name: 'oneWheel', value: (v, r) => (v.P * v.L) / 4 },
        { name: 'bothAtMiddle', value: (v, r) => (v.P * v.L) / 2 },
        { name: 'fullSpacing', value: (v, r) => (v.P * (v.L - v.s) ** 2) / (2 * v.L) },
        { name: 'quarterSpacing', value: (v, r) => (v.P * (v.L - v.s / 4) ** 2) / (2 * v.L) },
        { name: 'halfOnly', value: (v, r) => r.M / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'Determine the largest shear in the beam.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'bothWheels', value: (v, r) => 2 * v.P },
        { name: 'oneWheel', value: (v, r) => v.P },
        { name: 'atLargestMoment', value: (v, r) => (v.P * (v.L - v.s / 2)) / v.L },
        { name: 'halfSpacing', value: (v, r) => v.P * (2 - v.s / (2 * v.L)) },
        { name: 'evenLoad', value: (v, r) => v.P * (1 + v.s / v.L) },
        { name: 'doubleSpacing', value: (v, r) => 2 * v.P * (1 - v.s / v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
    {
      ask: 'Let the top flange alone resist the side forces, with half of S<sub>y</sub>. What is the largest compressive stress in it?',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'verticalOnly', value: (v, r) => r.fx },
        { name: 'wholeSy', value: (v, r) => r.fx + r.fy / 2 },
        { name: 'subtracted', value: (v, r) => Math.abs(r.fx - r.fy) },
        { name: 'sideOnly', value: (v, r) => r.fy },
        { name: 'rootOfSquares', value: (v, r) => Math.hypot(r.fx, r.fy) },
        { name: 'halfSx', value: (v, r) => 2 * r.fx + r.fy / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `The moment is largest under one wheel when the middle of the beam lies halfway between this wheel and the center of the two loads. The wheel is then ${g(v.L / 2 - v.s / 4)} m from the support. M = P(L − s/2)²/(2L) = ${v.P}(${v.L} − ${g(v.s / 2)})²/[2(${v.L})] = ${say(r.M)} kN·m. This is more than PL/4 = ${g((v.P * v.L) / 4)} kN·m for one wheel alone at midspan.`,
    `The shear is largest when one wheel stands right at the support: V = ${v.P} + ${v.P}(${v.L} − ${v.s})/${v.L} = ${say(r.V)} kN.`,
    `The side forces act at the same wheels, so their moment is in proportion: ${g(r.M)}(${v.H}/${v.P}) = ${g(r.Mh)} kN·m. f = ${g(r.M)} × 10⁶/(${v.Sx} × 10³) + ${g(r.Mh)} × 10⁶/(${g(v.Sy / 2)} × 10³) = ${g(r.fx)} + ${g(r.fy)} = ${say(r.f)} MPa. A small side force makes a large part of the stress, so many runway beams get a channel on the top flange.`,
  ],

  refs: ['Structural steel: crane runway beams, bending about both axes', 'Theory of structures: moving loads'],

  // Hand-solved: 256; 160; 230.
  reference_instance: { vars: { L: 8, s: 3, P: 60, H: 5, Sx: 2000, Sy: 400 }, answers: ['158', '97.5', '145'] },

  status: 'verified',
  bank_version: null,
};
