// PSAD-CMT-LOADRATE-001 — compression test of a concrete cylinder: rate of the load, time to the break, strongest concrete for the machine.
// Situation. Original scenario and wording (ROADMAP §3).
import { cylinderLoading } from '../../../js/models/cylinderLoading.js';
import { figCylinderLoading } from '../../../js/figures/hoistsAndTies.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-LOADRATE-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.concrete-testing',
  archetype: 'Compression test of a concrete cylinder: rate of the load, time to the break, strongest concrete for the machine',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    D: { min: 100, max: 150, step: 50, unit: 'mm' },
    s: { min: 0.2, max: 0.3, step: 0.01, unit: 'MPa/s' },
    f: { min: 21, max: 70, step: 1, unit: 'MPa' },
    C: { min: 1000, max: 3000, step: 250, unit: 'kN' },
  },
  constraints: [
    { rule: 'the machine is large enough', test: (v) => { let r; try { r = cylinderLoading(v); } catch { return false; } return v.f <= r.F; } },
    { rule: 'a result of common size', test: (v) => { let r; try { r = cylinderLoading(v); } catch { return false; } return r.F <= 170; } },
  ],

  stem: 'A concrete cylinder {D} mm in diameter and twice as high is pressed until it breaks. The standard asks that the stress grows at 0.25 ± 0.05 MPa each second. The operator sets the machine so that the stress grows at a steady {s} MPa each second from the start.',

  figure: figCylinderLoading,
  model: cylinderLoading,
  live: null,

  items: [
    {
      ask: 'How fast must the load grow?',
      pick: 'r', unit: 'kN/s', sig: 3,
      distractors: [
        { name: 'radiusAsDiameter', value: (v, r) => 4 * r.r },
        { name: 'squareSection', value: (v, r) => (v.s * v.D * v.D) / 1000 },
        { name: 'halfDiameter', value: (v, r) => r.r / 4 },
        { name: 'sideOfCylinder', value: (v, r) => (v.s * Math.PI * v.D * 2 * v.D) / 1000 },
        { name: 'otherCylinder', value: (v, r) => (r.r * (250 - v.D) ** 2) / v.D ** 2 },
        { name: 'half', value: (v, r) => r.r / 2 },
        { name: 'double', value: (v, r) => 2 * r.r },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.03 * r.r,
    },
    {
      ask: 'The concrete has a strength of {f} MPa. How long does the test take?',
      pick: 't', unit: 's', sig: 3,
      distractors: [
        { name: 'byForce', value: (v, r) => v.f / r.r },
        { name: 'product', value: (v, r) => v.f * v.s * 10 },
        { name: 'halfTheTime', value: (v, r) => r.t / 2 },
        { name: 'lowestRate', value: (v, r) => v.f / 0.2 },
        { name: 'highestRate', value: (v, r) => v.f / 0.3 },
        { name: 'twice', value: (v, r) => 2 * r.t },
        { name: 'threeQuarters', value: (v, r) => 0.75 * r.t },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.t },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
    {
      ask: 'The machine can press with {C} kN. The laboratory uses only 80% of this. What is the strongest concrete that it can test with such cylinders?',
      pick: 'F', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'wholeCapacity', value: (v, r) => 1.25 * r.F },
        { name: 'squareSection', value: (v, r) => (800 * v.C) / (v.D * v.D) },
        { name: 'radiusAsDiameter', value: (v, r) => r.F / 4 },
        { name: 'otherCylinder', value: (v, r) => (r.F * v.D ** 2) / (250 - v.D) ** 2 },
        { name: 'extraFifth', value: (v, r) => 0.8 * r.F },
        { name: 'half', value: (v, r) => r.F / 2 },
        { name: 'double', value: (v, r) => 2 * r.F },
        { name: 'addedFifth', value: (v, r) => 1.5 * r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `Section: π(${v.D})²/4 = ${g(r.A)} mm². Load rate: ${v.s}(${g(r.A)}) = ${g(1000 * r.r)} N/s = ${say(r.r)} kN/s.`,
    `The stress must reach ${v.f} MPa at ${v.s} MPa each second: ${v.f}/${v.s} = ${say(r.t)} s. The size of the cylinder does not matter for the time. A test that runs too fast gives a strength that is too high.`,
    `0.80(${v.C}) = ${g(0.8 * v.C)} kN. ${g(800 * v.C)}/${g(r.A)} = ${say(r.F)} MPa. A cylinder of 100 mm has only 44% of the section of one of 150 mm, so small cylinders are common for strong concrete.`,
  ],

  refs: ['ASTM C39, compressive strength of cylindrical concrete specimens'],

  // Hand-solved: 17 671.46 mm2; 4417.86 N/s; 112 s; 800 000/17 671.46 = 45.2707.
  reference_instance: { vars: { D: 150, s: 0.25, f: 28, C: 1000 }, answers: ['4.42', '112', '45.3'] },

  status: 'verified',
  bank_version: null,
};
