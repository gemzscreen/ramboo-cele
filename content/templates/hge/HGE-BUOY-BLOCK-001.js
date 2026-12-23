// HGE-BUOY-BLOCK-001 — block weighed in air and in water: volume, specific gravity, force on the sling in brine.
// Situation. Original scenario and wording (ROADMAP §3).
import { submergedBlock } from '../../../js/models/submergedBlock.js';
import { figSubmergedBlock } from '../../../js/figures/soilWater.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-BUOY-BLOCK-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Block weighed in air and in water: volume, specific gravity, force on the sling in brine',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Wa: { min: 20, max: 60, step: 1, unit: 'kN' },
    Ww: { min: 11, max: 38, step: 1, unit: 'kN' },
    s: { min: 1.04, max: 1.2, step: 0.02, unit: '' },
  },
  constraints: [
    { rule: 'specific gravity of a rock, 2.3 to 2.9', test: (v) => { if (v.Ww >= v.Wa) return false; const { SG } = submergedBlock(v); return SG >= 2.3 && SG <= 2.9; } },
  ],

  stem: 'A crane lifts a solid block of stone. The load cell on the sling reads {Wa} kN with the block in the air and {Ww} kN with the block hanging fully under fresh water. The block is later lowered into a brine pond where the specific gravity of the liquid is {s}. Neglect the volume of the sling and use γ<sub>w</sub> = 9.81 kN/m³.',

  figure: figSubmergedBlock,
  model: submergedBlock,
  live: null,

  items: [
    {
      ask: 'Determine the volume of the block.',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'usedWeightInAir', value: (v, r) => v.Wa / 9.81 },
        { name: 'usedForceInWater', value: (v, r) => v.Ww / 9.81 },
        { name: 'usedBrineUnitWeight', value: (v, r) => r.lift / (9.81 * v.s) },
        { name: 'addedTheReadings', value: (v, r) => (v.Wa + v.Ww) / 9.81 },
      ],
    },
    {
      ask: 'Determine the specific gravity of the stone.',
      pick: 'SG', unit: '', sig: 3,
      distractors: [
        { name: 'dividedByForceInWater', value: (v, r) => v.Wa / v.Ww },
        { name: 'usedForceInWaterOverLift', value: (v, r) => v.Ww / r.lift },
        { name: 'dividedByBrineLift', value: (v, r) => v.Wa / (v.s * r.lift) },
        { name: 'addedBothWeights', value: (v, r) => (v.Wa + v.Ww) / r.lift },
      ],
    },
    {
      ask: 'What force is on the sling when the block hangs fully under the brine?',
      pick: 'Wl', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveTheBrineLift', value: (v, r) => v.s * r.lift },
        { name: 'multipliedByBrineGravity', value: (v, r) => v.Ww * v.s },
        { name: 'dividedByBrineGravity', value: (v, r) => v.Ww / v.s },
        { name: 'usedLessLiftInBrine', value: (v, r) => v.Wa - r.lift / v.s },
        { name: 'subtractedLiftFromWaterReading', value: (v, r) => Math.abs(v.Ww - v.s * r.lift) },
      ],
    },
  ],

  solution: (v, r) => [
    `The loss of weight in fresh water is the buoyant force: ${v.Wa} − ${v.Ww} = ${g(r.lift)} kN.`,
    `It equals the weight of the water pushed aside, so V = ${g(r.lift)}/9.81 = ${f(r.V)} m³.`,
    `Specific gravity: weight of the block over the weight of the same volume of water = ${v.Wa}/${g(r.lift)} = ${f(r.SG)}.`,
    `In brine the buoyant force grows to ${v.s}(${g(r.lift)}) = ${g(v.s * r.lift)} kN, so the sling carries ${v.Wa} − ${g(v.s * r.lift)} = ${f(r.Wl)} kN.`,
  ],

  refs: ['Archimedes’ principle: buoyant force = unit weight of the liquid × volume pushed aside'],

  // Hand-solved: lift 15 kN; V = 1.529 m³; SG = 40/15 = 2.667; 40 - 1.1(15) = 23.5 kN.
  reference_instance: { vars: { Wa: 40, Ww: 25, s: 1.1 }, answers: ['1.53', '2.67', '23.5'] },

  status: 'verified',
  bank_version: null,
};
