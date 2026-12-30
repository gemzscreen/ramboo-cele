// PSAD-CMT-GRAIN-001 — timber block crushed along the grain: moisture content, specific gravity, strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { timberBlock } from '../../../js/models/timberBlock.js';
import { figTimberBlock } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-GRAIN-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.timber-testing',
  archetype: 'Timber block crushed along the grain: moisture content, specific gravity, strength',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m1: { min: 260, max: 460, step: 5, unit: 'g' },
    m0: { min: 225, max: 400, step: 5, unit: 'g' },
    P: { min: 60, max: 150, step: 2.5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the moisture content is 10 to 22%', test: (v) => { let r; try { r = timberBlock(v); } catch { return false; } return r.mc >= 10 && r.mc <= 22; } },
    { rule: 'the strength suits the density of the wood', test: (v) => { let r; try { r = timberBlock(v); } catch { return false; } return r.sc >= 65 * r.sg && r.sc <= 85 * r.sg; } },
  ],

  stem: 'A clear block of timber measures 50 mm by 50 mm by 200 mm, with the grain along its length. At the time of the test it has a mass of {m1} g. It is crushed along the grain in a testing machine, and the largest load is {P} kN. All the pieces are then dried in an oven until the mass stops changing, at {m0} g.',

  figure: figTimberBlock,
  model: timberBlock,
  live: null,

  items: [
    {
      ask: 'Determine the moisture content of the timber at the test.',
      pick: 'mc', unit: '%', sig: 3,
      distractors: [
        { name: 'usedWetMass', value: (v, r) => (100 * (v.m1 - v.m0)) / v.m1 },
        { name: 'usedMassPerVolume', value: (v, r) => (v.m1 - v.m0) / 5 },
        { name: 'addedMasses', value: (v, r) => (200 * (v.m1 - v.m0)) / (v.m1 + v.m0) },
        { name: 'gaveLostGrams', value: (v, r) => v.m1 - v.m0 },
        { name: 'usedDensityOfDryWood', value: (v, r) => (v.m1 - v.m0) / 10 },
      ],
    },
    {
      ask: 'Determine the specific gravity of the timber, from its oven-dry mass and its volume at the test.',
      pick: 'sg', unit: '', sig: 3,
      distractors: [
        { name: 'usedWetMass', value: (v, r) => v.m1 / 500 },
        { name: 'removedWaterVolume', value: (v, r) => v.m0 / (500 - (v.m1 - v.m0)) },
        { name: 'addedWaterVolume', value: (v, r) => v.m0 / (500 + (v.m1 - v.m0)) },
        { name: 'dividedTwice', value: (v, r) => v.m0 ** 2 / v.m1 / 500 },
        { name: 'usedMeanMass', value: (v, r) => (v.m1 + v.m0) / 1000 },
      ],
    },
    {
      ask: 'Determine the compressive strength of the timber parallel to the grain.',
      pick: 'sc', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedLongFace', value: (v, r) => v.P / 10 },
        { name: 'usedRoundSection', value: (v, r) => v.P / 1.9635 },
        { name: 'correctedForWater', value: (v, r) => (r.sc * v.m0) / v.m1 },
        { name: 'raisedForWater', value: (v, r) => (r.sc * v.m1) / v.m0 },
        { name: 'usedHalfArea', value: (v, r) => 2 * r.sc },
      ],
    },
  ],

  solution: (v, r) => [
    `The water that left the wood: ${v.m1} − ${v.m0} = ${v.m1 - v.m0} g. Moisture content is given on the dry mass: ${v.m1 - v.m0}/${v.m0} = ${say(r.mc)}%.`,
    `Volume at the test: 5(5)(20) = 500 cm³. Specific gravity: ${v.m0}/500 = ${say(r.sg)}.`,
    `The load acts on the end of the block, 50 mm by 50 mm: ${v.P}(1000)/2500 = ${say(r.sc)} MPa.`,
  ],

  refs: ['Testing of small clear pieces of timber: moisture content, specific gravity, compression parallel to grain (ASTM D143)'],

  // Hand-solved: 45/300 = 15%; 300/500 = 0.600; 110 000/2500 = 44.0.
  reference_instance: { vars: { m1: 345, m0: 300, P: 110 }, answers: ['15.0', '0.600', '44.0'] },

  status: 'verified',
  bank_version: null,
};
