// PSAD-SOM-NAIL-001 — nailed timber box beam: moment of inertia, shear flow, nail spacing.
// Situation. Original scenario and wording (ROADMAP §3).
import { nailedBox } from '../../../js/models/nailedBox.js';
import { figNailedBox } from '../../../js/figures/framesAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-NAIL-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Nailed timber box beam: moment of inertia, shear flow, nail spacing',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 180, max: 300, step: 10, unit: 'mm' },
    h: { min: 260, max: 450, step: 10, unit: 'mm' },
    t: { min: 38, max: 50, step: 6, unit: 'mm' },
    V: { min: 4, max: 14, step: 0.5, unit: 'kN' },
    F: { min: 500, max: 1200, step: 50, unit: 'N' },
  },
  constraints: [
    { rule: 'nail spacing from 40 to 180 mm', test: (v) => { let r; try { r = nailedBox(v); } catch { return false; } return r.s >= 40 && r.s <= 180; } },
    { rule: 'deeper than wide', test: (v) => v.h >= v.b + 40 },
  ],

  stem: 'A box beam is built from four planks, all {t} mm thick. The top and bottom planks are {b} mm wide and lie over the full thickness of the two vertical webs, so the beam is {b} mm wide and {h} mm deep overall. The outer faces of the webs are flush with the edges of the top and bottom planks. Two rows of nails, one into each web, fasten each of the top and bottom planks. The vertical shear is {V} kN, and each nail can safely carry {F} N in shear.',

  figure: figNailedBox,
  model: nailedBox,
  live: null,

  items: [
    {
      ask: 'Determine the moment of inertia of the section about its horizontal centroidal axis.',
      pick: 'I', unit: '×10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'leftOutHollow', value: (v, r) => (v.b * v.h ** 3) / 12e6 },
        { name: 'subtractedOneWebOnly', value: (v, r) => (v.b * v.h ** 3 - (v.b - v.t) * (v.h - 2 * v.t) ** 3) / 12e6 },
        { name: 'subtractedOnePlankOnly', value: (v, r) => (v.b * v.h ** 3 - (v.b - 2 * v.t) * (v.h - v.t) ** 3) / 12e6 },
        { name: 'gaveWebsOnly', value: (v, r) => (2 * v.t * (v.h - 2 * v.t) ** 3) / 12e6 },
        { name: 'usedFullDepthWebs', value: (v, r) => (2 * v.t * v.h ** 3) / 12e6 },
      ],
    },
    {
      ask: 'Determine the total shear flow between the top plank and the two webs together.',
      pick: 'q', unit: 'N/mm', sig: 3,
      distractors: [
        { name: 'usedHalfDepthAsArm', value: (v, r) => (v.V * v.b * v.t * v.h) / 2000 / r.I },
        { name: 'dividedBetweenWebs', value: (v, r) => r.q / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.q },
        { name: 'usedFullHalfSection', value: (v, r) => (v.V * (r.Q + (v.t * (v.h / 2 - v.t) ** 2) / 1000)) / r.I },
      ],
    },
    {
      ask: 'Determine the largest spacing of the nails in each row.',
      pick: 's', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOneRow', value: (v, r) => r.s / 2 },
        { name: 'usedFourRows', value: (v, r) => 2 * r.s },
        { name: 'usedHalfDepthAsArm', value: (v, r) => (r.s * (v.h - v.t)) / v.h },
        { name: 'usedThreeRows', value: (v, r) => 1.5 * r.s },
      ],
    },
  ],

  solution: (v, r) => [
    `Solid rectangle less the hollow: I = [${v.b}(${v.h})³ − ${v.b - 2 * v.t}(${v.h - 2 * v.t})³]/12 = ${say(r.I)} × 10⁶ mm⁴.`,
    `First moment of the top plank: Q = ${v.b}(${v.t})(${v.h} − ${v.t})/2 = ${g(r.Q)} × 10³ mm³.`,
    `Shear flow: q = VQ/I = ${g(1000 * v.V)}(${g(r.Q)} × 10³)/(${g(r.I)} × 10⁶) = ${say(r.q)} N/mm.`,
    `Two nails, one in each row, carry the flow over one spacing: s = 2(${v.F})/${g(r.q)} = ${say(r.s)} mm.`,
  ],

  refs: ['Shear flow in built-up beams: q = VQ/I'],

  // Hand-solved: (250 × 350³ − 150 × 250³)/12 = 697.92e6; 7000(1.875e6)/697.92e6 = 18.806; 1800/18.806 = 95.71.
  reference_instance: { vars: { b: 250, h: 350, t: 50, V: 7, F: 900 }, answers: ['698', '18.8', '95.7'] },

  status: 'verified',
  bank_version: null,
};
