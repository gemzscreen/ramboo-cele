// PSAD-SOM-BEAM-001 — bending stress, shear stress and deflection of a timber beam.
// Situation. Original scenario and wording (ROADMAP §3).
import { timberJoist } from '../../../js/models/timberJoist.js';
import { figTimberBeam } from '../../../js/figures/beamsSimple.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-SOM-BEAM-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Rectangular simple beam under uniform load: bending stress, horizontal shear stress, deflection',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 75, max: 200, step: 25, unit: 'mm' },
    h: { min: 200, max: 400, step: 25, unit: 'mm' },
    L: { min: 3, max: 6, step: 0.5, unit: 'm' },
    w: { min: 2, max: 12, step: 0.5, unit: 'kN/m' },
    E: { min: 8, max: 13, step: 1, unit: 'GPa' },
  },
  constraints: [
    { rule: 'depth 1.5 to 4 times the width', test: (v) => v.h >= 1.5 * v.b && v.h <= 4 * v.b },
    { rule: 'bending stress between 6 and 18 MPa', test: (v) => { const s = timberJoist(v).fb; return s >= 6 && s <= 18; } },
    { rule: 'deflection not over L/200', test: (v) => timberJoist(v).defl <= (v.L * 1000) / 200 },
  ],

  stem: 'A timber beam {b} mm wide and {h} mm deep is simply supported over a span of {L} m. It carries a uniform load of {w} kN/m, its own weight included. The modulus of elasticity of the wood is {E} GPa.',

  figure: figTimberBeam,
  model: timberJoist,
  live: null,

  items: [
    {
      ask: 'Determine the maximum bending stress.',
      pick: 'fb', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedFixedEndMoment', value: (v, r) => (r.fb * 8) / 12 },
        { name: 'swappedWidthAndDepth', value: (v, r) => (r.M * 1e6 * 6) / (v.h * v.b * v.b) },
        { name: 'usedFullDepthForC', value: (v, r) => 2 * r.fb },
        { name: 'usedCantileverMoment', value: (v, r) => 4 * r.fb },
        { name: 'usedMomentWithoutEighth', value: (v, r) => 0.5 * r.fb },
      ],
    },
    {
      ask: 'Determine the maximum horizontal shear stress.',
      pick: 'fv', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedAverageStress', value: (v, r) => r.fv / 1.5 },
        { name: 'usedFullLoadAsShear', value: (v, r) => 2 * r.fv },
        { name: 'usedCircularSectionFactor', value: (v, r) => (r.fv * 4) / 4.5 },
        { name: 'usedDoubleTheAverage', value: (v, r) => (r.fv * 2) / 1.5 },
        { name: 'halvedTheReaction', value: (v, r) => r.fv / 2 },
      ],
    },
    {
      ask: 'Determine the maximum deflection.',
      pick: 'defl', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedFixedEndCoefficient', value: (v, r) => r.defl / 5 },
        { name: 'usedTotalLoadAtMidspan', value: (v, r) => (r.defl * 8) / 5 },
        { name: 'usedProppedCoefficient', value: (v, r) => (r.defl * 384) / (5 * 185) },
        { name: 'halvedTheDeflection', value: (v, r) => r.defl / 2 },
        { name: 'swappedWidthAndDepth', value: (v, r) => r.defl * (v.h / v.b) ** 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Largest moment, at midspan: M = wL²/8 = ${v.w}(${v.L})²/8 = ${g(r.M)} kN·m. Largest shear, at the supports: V = wL/2 = ${g(r.V)} kN.`,
    `Section modulus: S = bh²/6 = ${v.b}(${v.h})²/6 = ${g(r.S / 1e6)} × 10⁶ mm³. Bending stress: M/S = ${f(r.fb)} MPa.`,
    `In a rectangle the largest shear stress is 1.5 times the average and acts at mid-depth: 1.5(${g(r.V)})(1000)/[${v.b}(${v.h})] = ${f(r.fv)} MPa.`,
    `Moment of inertia: I = bh³/12 = ${g(r.I / 1e6)} × 10⁶ mm⁴.`,
    `Deflection: 5wL⁴/(384EI) = 5(${v.w})(${v.L * 1000})⁴/[384(${v.E * 1000})(${g(r.I / 1e6)} × 10⁶)] = ${f(r.defl)} mm.`,
  ],

  refs: ['Flexure formula: f = M/S', 'Rectangular section: maximum shear stress = 1.5V/(bh)', 'Midspan deflection, uniform load: 5wL⁴/(384EI)'],

  // Hand-solved: M = 18.75, S = 1.5e6, fb = 12.5; V = 15, fv = 0.75; I = 2.25e8, defl = 30(6.25e14)/(384 x 1e4 x 2.25e8) = 21.70.
  reference_instance: { vars: { b: 100, h: 300, L: 5, w: 6, E: 10 }, answers: ['12.5', '0.750', '21.7'] },

  status: 'draft',
  bank_version: null,
};
