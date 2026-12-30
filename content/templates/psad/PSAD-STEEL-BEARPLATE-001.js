// PSAD-STEEL-BEARPLATE-001 — beam on a concrete wall: pressure under the bearing plate, bearing strength, thickness of the plate.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamBearing } from '../../../js/models/beamBearing.js';
import { figBeamBearing } from '../../../js/figures/weldsAndLadders.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-BEARPLATE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Beam on a concrete wall: pressure under the bearing plate, bearing strength, thickness of the plate',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 140, max: 420, step: 10, unit: 'kN' },
    B: { min: 180, max: 280, step: 10, unit: 'mm' },
    N: { min: 120, max: 200, step: 10, unit: 'mm' },
    k: { min: 24, max: 36, step: 2, unit: 'mm' },
    fc: { min: 21, max: 28, step: 3.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the concrete is strong enough and the plate is 12 to 32 mm thick', test: (v) => { let r; try { r = beamBearing(v); } catch { return false; } return r.C >= 1.05 * v.R && r.t >= 12 && r.t <= 32; } },
  ],

  stem: 'The end of a steel beam rests on a concrete wall through a steel plate that measures {B} mm across the beam and {N} mm along it. The factored reaction is {R} kN. The beam has k = {k} mm, measured from the outer face of the flange to the toe of the web fillet. The concrete has f′<sub>c</sub> = {fc} MPa, and nothing is added for the wall being wider than the plate. The plate has F<sub>y</sub> = 248 MPa.',

  figure: figBeamBearing,
  model: beamBearing,
  live: null,

  items: [
    {
      ask: 'Determine the factored pressure between the plate and the wall.',
      pick: 'p', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedSquareOfN', value: (v, r) => (1000 * v.R) / (v.N * v.N) },
        { name: 'usedSquareOfB', value: (v, r) => (1000 * v.R) / (v.B * v.B) },
        { name: 'usedOverhangs', value: (v, r) => (1000 * v.R) / (2 * r.n * v.N) },
        { name: 'gaveStrength', value: (v, r) => 0.5525 * v.fc },
        { name: 'halved', value: (v, r) => r.p / 2 },
        { name: 'usedPhi', value: (v, r) => r.p / 0.65 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.05 * Math.abs(r.p),
    },
    {
      ask: 'Determine the design bearing strength of the concrete, with φ = 0.65.',
      pick: 'C', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.C / 0.65 },
        { name: 'leftOutEightyFive', value: (v, r) => r.C / 0.85 },
        { name: 'usedPhiNine', value: (v, r) => (0.9 * r.C) / 0.65 },
        { name: 'usedPhiSeventyFive', value: (v, r) => (0.75 * r.C) / 0.65 },
        { name: 'gaveReaction', value: (v, r) => v.R },
        { name: 'doubledForWideWall', value: (v, r) => 2 * r.C },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.05 * Math.abs(r.C),
    },
    {
      ask: 'Determine the thickness that the plate needs. It bends as a cantilever beyond k from the center of the web, with φ = 0.90 and the plastic section modulus.',
      pick: 't', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedElasticModulus', value: (v, r) => r.t * Math.sqrt(1.5) },
        { name: 'usedHalfWidth', value: (v, r) => (r.t * v.B) / 2 / r.n },
        { name: 'leftOutPhi', value: (v, r) => r.t * Math.sqrt(0.9) },
        { name: 'leftOutTwo', value: (v, r) => r.t / Math.SQRT2 },
        { name: 'doubledIt', value: (v, r) => 2 * r.t },
        { name: 'usedStrengthPressure', value: (v, r) => r.n * Math.sqrt((1.105 * v.fc) / 223.2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.04 * r.t,
    },
  ],

  solution: (v, r) => [
    `Area of the plate: ${v.B}(${v.N}) = ${v.B * v.N} mm². Pressure: ${v.R * 1000}/${v.B * v.N} = ${say(r.p)} MPa.`,
    `φP<sub>p</sub> = 0.65(0.85)(${v.fc})(${v.B * v.N})/1000 = ${say(r.C)} kN, more than ${v.R} kN.`,
    `Overhang: n = ${v.B}/2 − ${v.k} = ${g(r.n)} mm. For 1 mm of width, 0.90(248)t²/4 = ${g(r.p)}(${g(r.n)})²/2, so t = ${say(r.t)} mm.`,
  ],

  refs: ['NSCP 2015 Section 422.8: bearing on concrete', 'Steel design: beam bearing plates'],

  // Hand-solved: 10.0; 348; 21.0.
  reference_instance: { vars: { R: 300, B: 200, N: 150, k: 30, fc: 21 }, answers: ['10.0', '348', '21.0'] },

  status: 'verified',
  bank_version: null,
};
