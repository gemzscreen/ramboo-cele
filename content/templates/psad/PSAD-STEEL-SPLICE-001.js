// PSAD-STEEL-SPLICE-001 — bolted flange splice of a beam: pull in the plate, shear in the bolts, tension on the net area.
// Situation. Original scenario and wording (ROADMAP §3).
import { flangeSplice } from '../../../js/models/flangeSplice.js';
import { figFlangeSplice } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-SPLICE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.bolted-connections',
  archetype: 'Bolted flange splice of a beam: pull in the plate, shear in the bolts, tension on the net area',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    M: { min: 80, max: 260, step: 10, unit: 'kN·m' },
    d: { min: 350, max: 600, step: 50, unit: 'mm' },
    n: { min: 6, max: 12, step: 2, unit: '' },
    D: { min: 20, max: 24, step: 4, unit: 'mm' },
    b: { min: 180, max: 260, step: 20, unit: 'mm' },
    t: { min: 12, max: 20, step: 2, unit: 'mm' },
    e: { min: 22, max: 27, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the hole is 2 or 3 mm wider than the bolt', test: (v) => v.e - v.D === (v.D === 20 ? 2 : 3) },
    { rule: 'the stresses are usual ones', test: (v) => { let r; try { r = flangeSplice(v); } catch { return false; } return r.v >= 60 && r.v <= 190 && r.s >= 70 && r.s <= 200; } },
  ],

  stem: 'A steel beam {d} mm deep is spliced at a section where the moment is {M} kN·m. One plate, {b} mm wide and {t} mm thick, is bolted to the outside of each flange. The two plates carry the whole moment. On each side of the joint a plate is held by {n} bolts of {D} mm diameter in two rows along the beam, in single shear. The holes are {e} mm wide; use this width as given. Take the depth of the beam as the lever arm.',

  figure: figFlangeSplice,
  model: flangeSplice,
  live: null,

  items: [
    {
      ask: 'Determine the force in each plate.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sharedByPlates', value: (v, r) => r.F / 2 },
        { name: 'usedHalfOfDepth', value: (v, r) => 2 * r.F },
        { name: 'addedPlates', value: (v, r) => (1000 * v.M) / (v.d + 2 * v.t) },
        { name: 'usedTwoThirdsOfDepth', value: (v, r) => 1.5 * r.F },
        { name: 'usedFourFifthsOfDepth', value: (v, r) => 1.25 * r.F },
        { name: 'subtractedPlates', value: (v, r) => (1000 * v.M) / (v.d - 2 * v.t) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
    {
      ask: 'Determine the average shear stress in the bolts.',
      pick: 'v', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedDoubleShear', value: (v, r) => r.v / 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.v / 4 },
        { name: 'usedThreadedArea', value: (v, r) => r.v / 0.75 },
        { name: 'usedOneRow', value: (v, r) => 2 * r.v },
        { name: 'usedHoleDiameter', value: (v, r) => (4000 * r.F) / (v.n * Math.PI * v.e * v.e) },
        { name: 'leftOutPi', value: (v, r) => (r.v * Math.PI) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.v) >= 0.05 * Math.abs(r.v),
    },
    {
      ask: 'Determine the tensile stress on the net area of the plate in tension.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedGrossArea', value: (v, r) => (1000 * r.F) / (v.b * v.t) },
        { name: 'subtractedOneHole', value: (v, r) => (1000 * r.F) / ((v.b - v.e) * v.t) },
        { name: 'subtractedAllHoles', value: (v, r) => (1000 * r.F) / (Math.max(20, v.b - (v.n / 2) * v.e) * v.t) },
        { name: 'usedBoltDiameter', value: (v, r) => (1000 * r.F) / ((v.b - 2 * v.D) * v.t) },
        { name: 'usedBothPlates', value: (v, r) => r.s / 2 },
        { name: 'usedAreaOfHoles', value: (v, r) => (1000 * r.F) / (2 * v.e * v.t) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.05 * Math.abs(r.s),
    },
  ],

  solution: (v, r) => [
    `The plates form a couple: F = ${v.M}(1000)/${v.d} = ${say(r.F)} kN.`,
    `One plate passes its force through ${v.n} bolts: ${g(r.F)}(1000)/[${v.n}(π/4)(${v.D})²] = ${say(r.v)} MPa.`,
    `Two holes lie in one cross section: (${v.b} − 2 × ${v.e})(${v.t}) = ${r.net} mm². The stress is ${g(r.F)}(1000)/${r.net} = ${say(r.s)} MPa.`,
  ],

  refs: ['Steel design: bolted splices of beams'],

  // Hand-solved: 180,000/450 = 400; 400,000/2513.3 = 159; 400,000/2496 = 160.
  reference_instance: { vars: { M: 180, d: 450, n: 8, D: 20, b: 200, t: 16, e: 22 }, answers: ['400', '159', '160'] },

  status: 'verified',
  bank_version: null,
};
