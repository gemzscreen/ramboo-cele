// PSAD-STEEL-SHEARTAB-001 — plate that holds a beam by its web: strength of the bolts, yielding of the plate, rupture through the holes.
// Situation. Original scenario and wording (ROADMAP §3).
import { shearTab } from '../../../js/models/shearTab.js';
import { figShearTab } from '../../../js/figures/liftsAndTabs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-SHEARTAB-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Plate that holds a beam by its web: strength of the bolts, yielding of the plate, rupture through the holes',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 3, max: 7, step: 1, unit: '' },
    d: { min: 16, max: 20, step: 4, unit: 'mm' },
    t: { min: 8, max: 12, step: 1, unit: 'mm' },
  },
  constraints: [
  ],

  stem: 'A plate that is welded to a column holds the web of a floor beam with {N} bolts of {d} mm in one vertical row. The bolts are 75 mm apart, and the first and the last are 40 mm from the ends of the plate. The plate is {t} mm thick. Bolts: F<sub>nv</sub> = 372 MPa, one shear plane, φ = 0.75. Plate: F<sub>y</sub> = 248 MPa, F<sub>u</sub> = 400 MPa. For the net area take holes 4 mm larger than the bolts. Neglect the eccentricity of the load.',

  figure: figShearTab,
  model: shearTab,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength of the bolts.',
      pick: 'B', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => r.B / 0.75 },
        { name: 'twoPlanes', value: (v, r) => 2 * r.B },
        { name: 'oneBoltLess', value: (v, r) => (r.B * (v.N - 1)) / v.N },
        { name: 'holeDiameter', value: (v, r) => (r.B * (v.d + 4) ** 2) / v.d ** 2 },
        { name: 'phiNine', value: (v, r) => (r.B * 0.9) / 0.75 },
        { name: 'shearFactor', value: (v, r) => 0.6 * r.B },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'Determine the design strength of the plate in shear yielding (φ = 1.00).',
      pick: 'Y', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noSixTenths', value: (v, r) => r.Y / 0.6 },
        { name: 'phiNine', value: (v, r) => 0.9 * r.Y },
        { name: 'netArea', value: (v, r) => (0.6 * 248 * (r.h - v.N * (v.d + 4)) * v.t) / 1000 },
        { name: 'spacingsOnly', value: (v, r) => (0.6 * 248 * 75 * (v.N - 1) * v.t) / 1000 },
        { name: 'ultimate', value: (v, r) => (0.6 * 400 * r.h * v.t) / 1000 },
        { name: 'allSpaces', value: (v, r) => (0.6 * 248 * 75 * (v.N + 1) * v.t) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Y) >= 0.03 * r.Y,
    },
    {
      ask: 'Determine the design strength of the plate in shear rupture (φ = 0.75).',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'grossArea', value: (v, r) => (0.45 * 400 * r.h * v.t) / 1000 },
        { name: 'noPhi', value: (v, r) => r.U / 0.75 },
        { name: 'noSixTenths', value: (v, r) => r.U / 0.6 },
        { name: 'boltDiameter', value: (v, r) => (0.45 * 400 * (r.h - v.N * v.d) * v.t) / 1000 },
        { name: 'yieldStress', value: (v, r) => (r.U * 248) / 400 },
        { name: 'oneHole', value: (v, r) => (0.45 * 400 * (r.h - (v.d + 4)) * v.t) / 1000 },
        { name: 'oneHoleLess', value: (v, r) => (0.45 * 400 * (r.h - (v.N - 1) * (v.d + 4)) * v.t) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
  ],

  solution: (v, r) => [
    `One bolt has π(${v.d})²/4 = ${g((Math.PI * v.d ** 2) / 4)} mm². φR<sub>n</sub> = 0.75(372)(${g((Math.PI * v.d ** 2) / 4)})(${v.N})/1000 = ${say(r.B)} kN.`,
    `The plate is ${v.N - 1}(75) + 2(40) = ${r.h} mm high. Yielding: 1.00(0.60)(248)(${r.h})(${v.t})/1000 = ${say(r.Y)} kN.`,
    `Net height: ${r.h} − ${v.N}(${v.d + 4}) = ${r.h - v.N * (v.d + 4)} mm. Rupture: 0.75(0.60)(400)(${r.h - v.N * (v.d + 4)})(${v.t})/1000 = ${say(r.U)} kN. The least of the three is ${g(r.G)} kN, for ${r.G === r.B ? 'the bolts' : r.G === r.Y ? 'yielding of the plate' : 'rupture of the plate'}. Bearing at the holes, block shear and the weld must still be checked.`,
  ],

  refs: ['NSCP 2015 Section 510.3: bolts in shear; Section 510.4: strength of connecting elements in shear'],

  // Hand-solved: 4 bolts of 20, 10 mm: 350.60; 453.84; 376.2.
  reference_instance: { vars: { N: 4, d: 20, t: 10 }, answers: ['351', '454', '376'] },

  status: 'verified',
  bank_version: null,
};
