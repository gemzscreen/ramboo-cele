// PSAD-STEEL-BOLT-001 — strength of a bolted tension plate, LRFD.
// Situation. Original scenario and wording (ROADMAP §3).
import { boltedLap } from '../../../js/models/boltedLap.js';
import { figBoltedPlate } from '../../../js/figures/details.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const model = (v) => boltedLap({ ...v, Fy: 248, Fu: 400, Fnv: 372 });

export default {
  id: 'PSAD-STEEL-BOLT-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Bolted lap connection: bolt shear, bearing with tear-out, block shear (LRFD)',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    db: { min: 16, max: 20, step: 4, unit: 'mm' },
    t: { min: 8, max: 14, step: 2, unit: 'mm' },
    s: { min: 55, max: 80, step: 5, unit: 'mm' },
    Le: { min: 30, max: 50, step: 5, unit: 'mm' },
    gage: { min: 60, max: 120, step: 10, unit: 'mm' },
    edge: { min: 40, max: 80, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the block between the bolt lines is weaker by at least 3% than the blocks that reach the plate edges', test: (v) => { const r = model(v); return r.block <= 0.97 * r.blockOther; } },
    { rule: 'end distance at least 1.75 bolt diameters', test: (v) => v.Le >= 1.75 * v.db },
    { rule: 'shear rupture and shear yielding differ by at least 3% in block shear', test: (v) => { const r = model(v); return Math.abs(r.rupture / r.yielding - 1) >= 0.03; } },
  ],

  stem: 'A steel tension plate {t} mm thick is lapped onto a thicker gusset plate with four {db} mm bolts in single shear, set in two lines along the load with two bolts in each line. The bolts are {s} mm apart along the load, the end distance is {Le} mm, the two lines are {gage} mm apart, and each line is {edge} mm from the nearer side of the plate. '
    + 'The plate has F<sub>y</sub> = 248 MPa and F<sub>u</sub> = 400 MPa, and the nominal shear stress of the bolts is 372 MPa. Holes are 2 mm larger than the bolts, and 2 mm more is deducted when net areas are computed. Use LRFD with φ = 0.75, treat deformation at the bolt holes under service load as a design consideration, and take U<sub>bs</sub> = 1.0.',

  figure: figBoltedPlate,
  model,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength of the bolt group.',
      pick: 'shear', unit: 'kN', sig: 3,
      distractors: [
        { name: 'forgotPhi', value: (v, r) => r.shear / 0.75 },
        { name: 'assumedDoubleShear', value: (v, r) => 2 * r.shear },
        { name: 'countedOneLineOnly', value: (v, r) => r.shear / 2 },
        { name: 'usedHoleDiameter', value: (v, r) => (r.shear * r.hole ** 2) / v.db ** 2 },
        { name: 'usedPlateStrength', value: (v, r) => (r.shear * 0.6 * 400) / 372 },
      ],
    },
    {
      ask: 'Determine the design strength of the plate in bearing at the bolt holes, with tear-out considered.',
      pick: 'bearing', unit: 'kN', sig: 3,
      distractors: [
        { name: 'ignoredTearOut', value: (v, r) => 0.75 * 4 * r.cap },
        { name: 'forgotPhi', value: (v, r) => r.bearing / 0.75 },
        { name: 'usedEndBoltsForAll', value: (v, r) => 0.75 * 4 * r.rEnd },
        { name: 'measuredToHoleCentres', value: (v, r) => 1.5 * (Math.min(0.48 * v.Le * v.t, r.cap) + Math.min(0.48 * v.s * v.t, r.cap)) },
        { name: 'usedYieldStrength', value: (v, r) => (r.bearing * 248) / 400 },
        { name: 'countedOneLineOnly', value: (v, r) => r.bearing / 2 },
        { name: 'ignoredHoleDeformation', value: (v, r) => 1.25 * r.bearing },
      ],
    },
    {
      ask: 'Determine the design block shear strength of the plate.',
      pick: 'block', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookTheLargerShearTerm', value: (v, r) => 0.75 * (Math.max(r.rupture, r.yielding) + r.tension) },
        { name: 'forgotPhi', value: (v, r) => r.block / 0.75 },
        { name: 'usedOneShearPlane', value: (v, r) => 0.75 * (Math.min(r.rupture, r.yielding) / 2 + r.tension) },
        { name: 'forgotHolesInTension', value: (v, r) => 0.75 * (Math.min(r.rupture, r.yielding) + 0.4 * v.gage * v.t) },
        { name: 'shearPlanesOnly', value: (v, r) => 0.75 * Math.min(r.rupture, r.yielding) },
      ],
    },
  ],

  solution: (v, r) => [
    `Bolt shear: A<sub>b</sub> = π(${v.db})²/4 = ${g(r.Ab)} mm². φR<sub>n</sub> = 0.75(372)(${g(r.Ab)})(4)/1000 = ${f(r.shear)} kN.`,
    `Bearing, per bolt: R<sub>n</sub> = 1.2l<sub>c</sub>tF<sub>u</sub>, but not more than 2.4dtF<sub>u</sub> = 2.4(${v.db})(${v.t})(400)/1000 = ${g(r.cap)} kN. Clear distances: end bolts ${v.Le} − ${r.hole}/2 = ${g(r.lcEnd)} mm, inner bolts ${v.s} − ${r.hole} = ${g(r.lcIn)} mm.`,
    `End bolts ${g(r.rEnd)} kN each, inner bolts ${g(r.rIn)} kN each: φR<sub>n</sub> = 0.75[2(${g(r.rEnd)}) + 2(${g(r.rIn)})] = ${f(r.bearing)} kN.`,
    `Block shear areas: A<sub>gv</sub> = 2(${v.Le} + ${v.s})(${v.t}) = ${g(r.Agv)} mm²; A<sub>nv</sub> = 2[${v.Le + v.s} − 1.5(${r.net})](${v.t}) = ${g(r.Anv)} mm²; A<sub>nt</sub> = (${v.gage} − ${r.net})(${v.t}) = ${g(r.Ant)} mm².`,
    `Shear part: 0.6F<sub>u</sub>A<sub>nv</sub> = ${g(r.rupture)} kN and 0.6F<sub>y</sub>A<sub>gv</sub> = ${g(r.yielding)} kN; the smaller controls. Tension part: F<sub>u</sub>A<sub>nt</sub> = ${g(r.tension)} kN.`,
    `φR<sub>n</sub> = 0.75(${g(Math.min(r.rupture, r.yielding))} + ${g(r.tension)}) = ${f(r.block)} kN.`,
    `Other blocks: tearing out the two strips outside the bolt lines needs ${f(r.outer)} kN, and an L-shaped block that reaches one side of the plate needs ${f(r.corner)} kN. Both are stronger, so the block between the bolt lines governs.`,
  ],

  refs: ['NSCP 2015 Section 510.3: bolts, shear and bearing strength', 'NSCP 2015 Section 510.4.3: block shear strength'],

  // Hand-solved: Ab = 314.159, shear 0.75(372)(314.159)(4) = 350.6 kN; bearing: ends 1.2(29)(10)(400) = 139.2, inner 1.2(38)(10)(400) = 182.4, 0.75(643.2) = 482.4;
  // block: 0.6(400)(1280) = 307.2, 0.6(248)(2000) = 297.6, 400(560) = 224; 0.75(521.6) = 391.2;
  // outer strips, edge 60: 400(960) = 384, 0.75(297.6 + 384) = 511.2; L shape: 0.75(148.8 + 416) = 423.6. Both larger.
  reference_instance: { vars: { db: 20, t: 10, s: 60, Le: 40, gage: 80, edge: 60 }, answers: ['351', '482', '391'] },

  status: 'verified',
  bank_version: null,
};
