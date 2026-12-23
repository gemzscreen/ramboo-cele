// HGE-BEAR-GROUP-001 — group of piles in clay: separate piles, block failure, allowable load.
// Situation. Original scenario and wording (ROADMAP §3).
import { pileGroup } from '../../../js/models/pileGroup.js';
import { figPileGroup } from '../../../js/figures/weirsAndPiles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BEAR-GROUP-001',
  subject: 'HGE',
  topic: 'Bearing Capacity',
  topic_id: 'hge.bearing-capacity',
  subtopic_id: 'hge.bearing-capacity.piles',
  archetype: 'Group of piles in clay: separate piles, block failure, allowable load',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    nx: { min: 3, max: 6, step: 1, unit: '' },
    ny: { min: 3, max: 5, step: 1, unit: '' },
    s: { min: 0.8, max: 1.4, step: 0.1, unit: 'm' },
    d: { min: 0.3, max: 0.45, step: 0.05, unit: 'm' },
    L: { min: 10, max: 18, step: 1, unit: 'm' },
    cu: { min: 25, max: 75, step: 5, unit: 'kPa' },
    al: { min: 0.5, max: 1, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'spacing from 2.5 to 3 times the side', test: (v) => v.s >= 2.5 * v.d - 1e-9 && v.s <= 3 * v.d + 1e-9 },
    { rule: 'less adhesion for stiffer clay', test: (v) => Math.abs(v.al - (1.175 - 0.009 * v.cu)) <= 0.08 },
    { rule: 'at least as many piles one way as the other', test: (v) => v.nx >= v.ny },
    { rule: 'the two capacities differ by 8% or more', test: (v) => { let r; try { r = pileGroup(v); } catch { return false; } return Math.abs(r.sum - r.block) >= 0.08 * r.least; } },
  ],

  stem: 'A pile cap rests on {nx} × {ny} square concrete piles driven in clay. Each pile is {d} m on a side and {L} m long. The piles are {s} m apart, center to center, in both directions. The clay has an undrained cohesion of {cu} kPa, and the adhesion factor for the shafts of the piles is {al}. Take the end bearing as 9 times the undrained cohesion, for one pile and for the block. The full cohesion acts on the sides of the block. Neglect the bearing of the cap on the clay.',

  figure: figPileGroup,
  model: pileGroup,
  live: null,

  items: [
    {
      ask: 'Determine the ultimate load of the group if each pile acts separately.',
      pick: 'sum', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutEndBearing', value: (v, r) => v.nx * v.ny * r.skin },
        { name: 'leftOutAdhesionFactor', value: (v, r) => v.nx * v.ny * (r.skin / v.al + r.tip) },
        { name: 'gaveOnePile', value: (v, r) => r.one },
        { name: 'usedPilesOnTheEdge', value: (v, r) => (2 * (v.nx + v.ny) - 4) * r.one },
        { name: 'usedTwoSides', value: (v, r) => v.nx * v.ny * (r.skin / 2 + r.tip) },
        { name: 'countedOneRowLess', value: (v, r) => (v.nx - 1) * v.ny * r.one },
      ],
    },
    {
      ask: 'Determine the ultimate load of the group if it fails as one block.',
      pick: 'block', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutEndBearing', value: (v, r) => r.side },
        { name: 'leftOutSides', value: (v, r) => r.base },
        { name: 'usedAdhesionFactor', value: (v, r) => v.al * r.side + r.base },
        { name: 'usedTwoSides', value: (v, r) => r.side / 2 + r.base },
        { name: 'usedCentersOnly', value: (v, r) => 2 * (r.B1 + r.B2 - 2 * v.d) * v.L * v.cu + 9 * v.cu * (r.B1 - v.d) * (r.B2 - v.d) },
        { name: 'usedFullSpacing', value: (v, r) => 2 * (v.nx + v.ny) * v.s * v.L * v.cu + 9 * v.cu * v.nx * v.ny * v.s ** 2 },
      ],
    },
    {
      ask: 'Determine the allowable load of the group with a factor of safety of 3.',
      pick: 'allow', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedLargerCapacity', value: (v, r) => Math.max(r.sum, r.block) / 3 },
        { name: 'usedAverage', value: (v, r) => (r.sum + r.block) / 6 },
        { name: 'addedBoth', value: (v, r) => (r.sum + r.block) / 3 },
        { name: 'usedFactorTwo', value: (v, r) => r.least / 2 },
        { name: 'usedFactorFour', value: (v, r) => r.least / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `One pile: skin ${v.al}(${v.cu})(4 × ${v.d})(${v.L}) = ${g(r.skin)} kN, end 9(${v.cu})(${v.d})² = ${g(r.tip)} kN, total ${g(r.one)} kN.`,
    `Separate piles: ${v.nx * v.ny}(${g(r.one)}) = ${say(r.sum)} kN.`,
    `Block: ${v.nx - 1}(${v.s}) + ${v.d} = ${g(r.B1)} m by ${v.ny - 1}(${v.s}) + ${v.d} = ${g(r.B2)} m.`,
    `Sides 2(${g(r.B1)} + ${g(r.B2)})(${v.L})(${v.cu}) = ${g(r.side)} kN, end 9(${v.cu})(${g(r.B1)})(${g(r.B2)}) = ${g(r.base)} kN. Block: ${say(r.block)} kN.`,
    `The smaller one governs, here the ${r.block < r.sum ? 'block' : 'separate piles'}: ${g(r.least)}/3 = ${say(r.allow)} kN.`,
  ],

  refs: ['Pile in clay by the alpha method, with 9cᵤ at the tip', 'Block failure of a pile group in clay'],

  // Hand-solved: 12(672 + 55.125) = 8725.5; 2(5.7)(12)(50) + 450(3.35)(2.35) = 10382.6; 8725.5/3 = 2908.5.
  reference_instance: { vars: { nx: 4, ny: 3, s: 1, d: 0.35, L: 12, cu: 50, al: 0.8 }, answers: ['8730', '10400', '2910'] },

  status: 'verified',
  bank_version: null,
};
