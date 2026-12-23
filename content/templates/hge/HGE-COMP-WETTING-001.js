// HGE-COMP-WETTING-001 — water for a fill before it is rolled: dry mass, water to add, truck trips.
// Situation. Original scenario and wording (ROADMAP §3).
import { wettingFill } from '../../../js/models/wettingFill.js';
import { figWettingFill } from '../../../js/figures/hammersAndBuckets.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-COMP-WETTING-001',
  subject: 'HGE',
  topic: 'Compaction',
  topic_id: 'hge.compaction',
  subtopic_id: 'hge.compaction.field-compaction',
  archetype: 'Water for a fill before it is rolled: dry mass, water to add, truck trips',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 800, max: 6000, step: 100, unit: 'm³' },
    d: { min: 1650, max: 1950, step: 10, unit: 'kg/m³' },
    w1: { min: 4, max: 9, step: 0.5, unit: '%' },
    w2: { min: 10, max: 16, step: 0.5, unit: '%' },
    x: { min: 5, max: 20, step: 5, unit: '%' },
    T: { min: 8, max: 16, step: 1, unit: 'm³' },
  },
  constraints: [
    { rule: 'the wet fill is not over 90% saturated', test: (v) => (v.w2 * 2.65) / (2650 / v.d - 1) <= 90 },
    { rule: 'the soil needs 3 to 9% more water', test: (v) => v.w2 - v.w1 >= 3 && v.w2 - v.w1 <= 9 },
    { rule: '10 to 60 trips, and the last truck is not almost empty or almost full', test: (v) => { let r; try { r = wettingFill(v); } catch { return false; } return r.trips >= 10 && r.trips <= 60 && (r.out / v.T) % 1 >= 0.1 && (r.out / v.T) % 1 <= 0.9; } },
  ],

  stem: 'A contractor must place {V:comma} m³ of compacted fill at a dry density of {d:comma} kg/m³ and a water content of {w2}%. The loose soil at the site has a water content of {w1}%. A truck brings water to the soil before it is rolled. Of the water that the truck delivers, {x}% evaporates before it is mixed in. The truck holds {T} m³. Take the density of water as 1000 kg/m³. Water contents are based on the dry mass.',

  figure: figWettingFill,
  model: wettingFill,
  live: null,

  items: [
    {
      ask: 'Determine the dry mass of the soil in the fill.',
      pick: 'dry', unit: 't', sig: 3,
      distractors: [
        { name: 'dividedByWantedWater', value: (v, r) => r.dry / (1 + v.w2 / 100) },
        { name: 'multipliedByWantedWater', value: (v, r) => r.dry * (1 + v.w2 / 100) },
        { name: 'dividedByPresentWater', value: (v, r) => r.dry / (1 + v.w1 / 100) },
        { name: 'multipliedByPresentWater', value: (v, r) => r.dry * (1 + v.w1 / 100) },
        { name: 'usedDifferenceOfWater', value: (v, r) => r.dry * (1 - (v.w2 - v.w1) / 100) },
      ],
    },
    {
      ask: 'How much water must the truck deliver?',
      pick: 'out', unit: 'm³', sig: 3,
      distractors: [
        { name: 'leftOutLoss', value: (v, r) => r.add },
        { name: 'addedLossToNeed', value: (v, r) => r.add * (1 + v.x / 100) },
        { name: 'usedWholeWantedWater', value: (v, r) => ((r.dry * v.w2) / 100) / (1 - v.x / 100) },
        { name: 'usedPresentWater', value: (v, r) => ((r.dry * v.w1) / 100) / (1 - v.x / 100) },
        { name: 'subtractedLoss', value: (v, r) => r.add * (1 - v.x / 100) },
        { name: 'usedMoistMass', value: (v, r) => r.out * (1 + v.w2 / 100) },
        { name: 'usedVolumeForMass', value: (v, r) => ((v.V * (v.w2 - v.w1)) / 100) / (1 - v.x / 100) },
      ],
    },
    {
      ask: 'How many trips of the truck are needed?',
      pick: 'trips', unit: 'trips', sig: 3, decimals: 0,
      distractors: [
        { name: 'roundedDown', value: (v, r) => r.trips - 1 },
        { name: 'leftOutLoss', value: (v, r) => Math.ceil(r.add / v.T) },
        { name: 'usedWholeWantedWater', value: (v, r) => Math.ceil(((r.dry * v.w2) / 100) / (1 - v.x / 100) / v.T) },
        { name: 'addedSpareTrip', value: (v, r) => r.trips + 1 },
        { name: 'subtractedLoss', value: (v, r) => Math.ceil((r.add * (1 - v.x / 100)) / v.T) },
        { name: 'usedVolumeForMass', value: (v, r) => Math.ceil(((v.V * (v.w2 - v.w1)) / 100) / (1 - v.x / 100) / v.T) },
      ],
    },
  ],

  solution: (v, r) => [
    `Dry mass: ${v.V}(${v.d})/1000 = ${say(r.dry)} t. Rolling and wetting do not change it.`,
    `Water that must stay in the soil: ${g(r.dry)}(${v.w2} − ${v.w1})/100 = ${g(r.add)} t, or ${g(r.add)} m³.`,
    `Only ${100 - v.x}% of the delivered water stays: ${g(r.add)}/${g(1 - v.x / 100)} = ${say(r.out)} m³.`,
    `Trips: ${g(r.out)}/${v.T} = ${g(r.out / v.T)}, so ${r.trips} trips.`,
  ],

  refs: ['Compaction in the field: water content control'],

  // Hand-solved: 2000(1.8) = 3600; 3600(0.05)/0.9 = 200; 200/12 = 16.67, 17 trips.
  reference_instance: { vars: { V: 2000, d: 1800, w1: 8, w2: 13, x: 10, T: 12 }, answers: ['3600', '200', '17'] },

  status: 'verified',
  bank_version: null,
};
