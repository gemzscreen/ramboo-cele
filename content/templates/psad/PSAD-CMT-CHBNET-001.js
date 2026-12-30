// PSAD-CMT-CHBNET-001 — hollow block weighed in water: absorption, net area, strength on the net area.
// Situation. Original scenario and wording (ROADMAP §3).
import { blockByWeighing } from '../../../js/models/blockByWeighing.js';
import { figBlockWeighing } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-CHBNET-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.masonry-testing',
  archetype: 'Hollow block weighed in water: absorption, net area, strength on the net area',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Wd: { min: 10, max: 13, step: 0.1, unit: 'kg' },
    Ws: { min: 10.6, max: 14.2, step: 0.1, unit: 'kg' },
    Wi: { min: 5, max: 7.5, step: 0.1, unit: 'kg' },
    P: { min: 80, max: 220, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the dry density is 1900 to 2200 kg/m³', test: (v) => { let r; try { r = blockByWeighing(v); } catch { return false; } return r.rho >= 1900 && r.rho <= 2200; } },
    { rule: 'the absorption is 80 to 200 kg/m³', test: (v) => { let r; try { r = blockByWeighing(v); } catch { return false; } return r.ab >= 80 && r.ab <= 200; } },
    { rule: 'the net area is 50 to 65% of the gross area', test: (v) => { let r; try { r = blockByWeighing(v); } catch { return false; } return r.part >= 50 && r.part <= 65; } },
    { rule: 'the strength is 3 to 8 MPa on the net area', test: (v) => { let r; try { r = blockByWeighing(v); } catch { return false; } return r.sn >= 3 && r.sn <= 8; } },
  ],

  stem: 'A hollow concrete block for walls that carry no load is 390 mm long, 140 mm wide and 190 mm high. After a day in water it has a mass of {Ws} kg with its surface wiped, and a scale reads {Wi} kg when it hangs in water. Dried in an oven, it has a mass of {Wd} kg. A second block from the same lot, with the same net area, breaks at a load of {P} kN, applied parallel to the cells. Water has a density of 1000 kg/m³.',

  figure: figBlockWeighing,
  model: blockByWeighing,
  live: null,

  items: [
    {
      ask: 'Determine the absorption of the block, as a mass of water per cubic meter of concrete.',
      pick: 'ab', unit: 'kg/m³', sig: 3,
      distractors: [
        { name: 'usedGrossVolume', value: (v, r) => (1000 * (v.Ws - v.Wd)) / 10.374 },
        { name: 'usedDryLessHung', value: (v, r) => (1000 * (v.Ws - v.Wd)) / (v.Wd - v.Wi) },
        { name: 'usedDryMass', value: (v, r) => (1000 * (v.Ws - v.Wd)) / v.Wd },
        { name: 'usedHungMass', value: (v, r) => (1000 * (v.Ws - v.Wd)) / v.Wi },
        { name: 'usedSoakedMass', value: (v, r) => (1000 * (v.Ws - v.Wd)) / v.Ws },
      ],
    },
    {
      ask: 'Determine the average net area of the block.',
      pick: 'An', unit: '×10³ mm²', sig: 3,
      distractors: [
        { name: 'gaveGross', value: (v, r) => 54.6 },
        { name: 'usedDryLessHung', value: (v, r) => (1000 * (v.Wd - v.Wi)) / 190 },
        { name: 'usedHungMass', value: (v, r) => (1000 * v.Wi) / 190 },
        { name: 'gaveCells', value: (v, r) => 54.6 - r.An },
        { name: 'usedWidthForHeight', value: (v, r) => (1000 * r.Vn) / 140 },
      ],
    },
    {
      ask: 'Determine the compressive strength of the second block on its net area.',
      pick: 'sn', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedGrossArea', value: (v, r) => r.sg },
        { name: 'usedAreaOfCells', value: (v, r) => v.P / (54.6 - r.An) },
        { name: 'usedDryLessHung', value: (v, r) => (190 * v.P) / (1000 * (v.Wd - v.Wi)) },
        { name: 'usedFaceOfBlock', value: (v, r) => v.P / 74.1 },
        { name: 'multipliedByShare', value: (v, r) => (r.sg * r.part) / 100 },
        { name: 'usedHungMass', value: (v, r) => (190 * v.P) / (1000 * v.Wi) },
      ],
    },
  ],

  solution: (v, r) => [
    `The soaked block pushes aside its own net volume of water: (${v.Ws} − ${v.Wi})/1000 = ${g(r.Vn / 1000)} m³.`,
    `Absorption: (${v.Ws} − ${v.Wd})/${g(r.Vn / 1000)} = ${say(r.ab)} kg/m³.`,
    `Average net area: ${g(r.Vn)} × 10⁶ mm³/190 mm = ${say(r.An)} × 10³ mm². The gross area is 390(140) = 54.6 × 10³ mm², so the block is ${g(r.part)}% solid.`,
    `Strength on the net area: ${v.P}(1000)/(${g(r.An)} × 10³) = ${say(r.sn)} MPa.`,
  ],

  refs: ['Testing of concrete masonry units: absorption and net area by weighing in water (ASTM C140)'],

  // Hand-solved: 0.9/0.0057 = 158; 5.7 × 10⁶/190 = 30.0; 150/30 = 5.00.
  reference_instance: { vars: { Wd: 12, Ws: 12.9, Wi: 7.2, P: 150 }, answers: ['158', '30.0', '5.00'] },

  status: 'verified',
  bank_version: null,
};
