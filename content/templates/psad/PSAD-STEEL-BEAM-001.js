// PSAD-STEEL-BEAM-001 — laterally braced steel beam, flexure and deflection.
// Situation. Original scenario and wording (ROADMAP §3).
import { bracedSteelBeam } from '../../../js/models/bracedSteelBeam.js';
import { figSteelBeam } from '../../../js/figures/beamsSimple.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => bracedSteelBeam({ ...v, Fy: 248 });

export default {
  id: 'PSAD-STEEL-BEAM-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Compact, laterally braced steel beam: design moment, factored uniform load, live-load deflection',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 6, max: 10, step: 0.5, unit: 'm' },
    Z: { min: 1000, max: 2500, step: 100, unit: '10³ mm³' },
    Ix: { min: 180, max: 600, step: 20, unit: '10⁶ mm⁴' },
    wL: { min: 10, max: 25, step: 1, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'section properties fit a W shape 350 to 520 mm deep', test: (v) => { const d = (2.26 * v.Ix * 1000) / v.Z; return d >= 350 && d <= 520; } },
    { rule: 'live-load deflection between 5 mm and L/300', test: (v) => { const y = model(v).defl; return y >= 5 && y <= (v.L * 1000) / 300; } },
    { rule: 'the factored live load takes no more than 60% of the strength, leaving room for the dead load', test: (v) => 1.6 * v.wL <= 0.6 * model(v).wu },
  ],

  stem: 'A simply supported steel floor beam spans {L} m. It is a compact W section with a plastic section modulus Z<sub>x</sub> of {Z} × 10³ mm³ and a moment of inertia I<sub>x</sub> of {Ix} × 10⁶ mm⁴, in steel with F<sub>y</sub> = 248 MPa and E = 200 000 MPa. '
    + 'The floor slab braces the compression flange along the whole length. The service live load is {wL} kN/m. Use LRFD with φ = 0.90 for bending strength; shear does not govern.',

  figure: figSteelBeam,
  model,
  live: null,

  items: [
    {
      ask: 'Determine the design moment strength of the beam.',
      pick: 'phiMn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'forgotPhi', value: (v, r) => r.Mp },
        { name: 'usedAllowableStress', value: (v, r) => 0.6 * r.Mp },
        { name: 'usedElasticModulus', value: (v, r) => r.phiMn / 1.13 },
        { name: 'usedRupturePhi', value: (v, r) => 0.75 * r.Mp },
      ],
    },
    {
      ask: 'What total factored uniform load, own weight included, can the beam carry in bending?',
      pick: 'wu', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'forgotPhi', value: (v, r) => r.wu / 0.9 },
        { name: 'usedFixedEndMoment', value: (v, r) => (12 * r.phiMn) / v.L ** 2 },
        { name: 'usedPointLoadMoment', value: (v, r) => (4 * r.phiMn) / v.L ** 2 },
        { name: 'dividedByLiveLoadFactor', value: (v, r) => r.wu / 1.6 },
        { name: 'usedCantileverMoment', value: (v, r) => (2 * r.phiMn) / v.L ** 2 },
      ],
    },
    {
      ask: 'Determine the midspan deflection caused by the service live load.',
      pick: 'defl', unit: 'mm', sig: 3,
      distractors: [
        { name: 'factoredTheLiveLoad', value: (v, r) => 1.6 * r.defl },
        { name: 'usedFixedEndCoefficient', value: (v, r) => r.defl / 5 },
        { name: 'usedPointLoadAtMidspan', value: (v, r) => (r.defl * 8) / 5 },
        { name: 'usedDeflectionLimit', value: (v) => (v.L * 1000) / 360 },
        { name: 'halvedTheDeflection', value: (v, r) => r.defl / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    'The section is compact and the flange is braced all along, so neither local nor lateral-torsional buckling can occur and the full plastic moment is reached.',
    `M<sub>p</sub> = F<sub>y</sub>Z<sub>x</sub> = 248(${v.Z} × 10³)/10⁶ = ${g(r.Mp)} kN·m. φM<sub>n</sub> = 0.90(${g(r.Mp)}) = ${f(r.phiMn)} kN·m.`,
    `For a uniform load M<sub>u</sub> = w<sub>u</sub>L²/8, so w<sub>u</sub> = 8(${g(r.phiMn)})/${v.L}² = ${f(r.wu)} kN/m.`,
    `Deflection is checked with service loads: Δ = 5wL⁴/(384EI) = 5(${v.wL})(${v.L * 1000})⁴/[384(200 000)(${v.Ix} × 10⁶)] = ${f(r.defl)} mm.`,
    `For comparison, L/360 = ${f((v.L * 1000) / 360)} mm.`,
  ],

  refs: ['NSCP 2015 Section 506.2: compact I-shaped members bent about the major axis, yielding', 'Midspan deflection, uniform load: Δ = 5wL⁴/(384EI)'],

  // Hand-solved: Mp = 248(1.6) = 396.8, x 0.9 = 357.12; wu = 8(357.12)/64 = 44.64; defl = 75(4.096e15)/(384 x 2e5 x 3.2e8) = 12.5.
  reference_instance: { vars: { L: 8, Z: 1600, Ix: 320, wL: 15 }, answers: ['357', '44.6', '12.5'] },

  status: 'verified',
  bank_version: null,
};
