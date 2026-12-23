// HGE-BUOY-STABLE-001 — rectangular pontoon: metacentric radius, metacentric height, righting moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { pontoonStability } from '../../../js/models/pontoonStability.js';
import { figPontoon } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-STABLE-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.stability-floating',
  archetype: 'Rectangular pontoon: metacentric radius, metacentric height, righting moment',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 5, max: 10, step: 0.5, unit: 'm' },
    L: { min: 12, max: 24, step: 1, unit: 'm' },
    d: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    KG: { min: 1, max: 3.5, step: 0.25, unit: 'm' },
    tilt: { min: 3, max: 6, step: 1, unit: 'deg' },
  },
  constraints: [
    { rule: 'metacentric height from 0.4 to 3 m', test: (v) => { const x = v.d / 2 + v.b ** 2 / (12 * v.d) - v.KG; return x >= 0.4 && x <= 3; } },
    { rule: 'the center of gravity is above the center of buoyancy', test: (v) => v.KG >= v.d / 2 + 0.3 },
    { rule: 'the metacentric radius is more than the height of G', test: (v) => v.b ** 2 / (12 * v.d) >= v.KG + 0.1 },
    { rule: 'longer than wide', test: (v) => v.L >= 1.5 * v.b },
  ],

  stem: 'A rectangular pontoon is {b} m wide and {L} m long. It floats upright in fresh water with a draft of {d} m. With its cargo, its center of gravity is {KG} m above the bottom, on the center line. A gust then heels it {tilt}° about its long axis, with the deck still above water. Take the metacenter as fixed at this angle.',

  figure: figPontoon,
  model: pontoonStability,
  live: null,

  items: [
    {
      ask: 'Determine the distance from the center of buoyancy to the metacenter with the pontoon upright.',
      pick: 'BM', unit: 'm', sig: 3,
      distractors: [
        { name: 'swappedWidthAndLength', value: (v, r) => v.L ** 2 / (12 * v.d) },
        { name: 'usedSix', value: (v, r) => 2 * r.BM },
        { name: 'usedThree', value: (v, r) => 4 * r.BM },
        { name: 'usedTwentyFour', value: (v, r) => r.BM / 2 },
        { name: 'usedDraftAsWidth', value: (v, r) => v.d ** 2 / (12 * v.b) },
      ],
    },
    {
      ask: 'Determine the metacentric height.',
      pick: 'GM', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutCenterOfGravity', value: (v, r) => v.d / 2 + r.BM },
        { name: 'usedFullDraftForBuoyancyCenter', value: (v, r) => r.BM - v.KG + v.d },
        { name: 'leftOutBuoyancyCenter', value: (v, r) => r.BM - v.KG },
        { name: 'gaveMetacentricRadius', value: (v, r) => r.BM },
        { name: 'usedWholeDistance', value: (v, r) => r.BM + v.KG - v.d / 2 },
      ],
    },
    {
      ask: 'Determine the righting moment at this angle.',
      pick: 'RM', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedMetacentricRadius', value: (v, r) => (r.RM * r.BM) / r.GM },
        { name: 'usedCosine', value: (v, r) => r.W * r.GM * Math.cos((v.tilt * Math.PI) / 180) },
        { name: 'leftOutUnitWeight', value: (v, r) => r.RM / 9.81 },
        { name: 'usedHalfDraft', value: (v, r) => r.RM / 2 },
        { name: 'usedDegreesWithoutSine', value: (v, r) => (r.W * r.GM * v.tilt) / 100 },
      ],
    },
  ],

  solution: (v, r) => [
    `Metacentric radius: BM = I/V = (Lb³/12)/(bLd) = b²/(12d) = ${v.b}²/(12 × ${v.d}) = ${say(r.BM)} m.`,
    `The center of buoyancy is ${v.d}/2 = ${g(v.d / 2)} m above the bottom. GM = ${g(v.d / 2)} + ${g(r.BM)} − ${v.KG} = ${say(r.GM)} m. It is positive, so the pontoon is stable.`,
    `Weight = buoyant force: 9.81(${v.b})(${v.L})(${v.d}) = ${g(r.W)} kN.`,
    `Righting moment: W(GM)sin θ = ${g(r.W)}(${g(r.GM)})sin ${v.tilt}° = ${say(r.RM)} kN·m.`,
  ],

  refs: ['Metacentric height of a floating body: GM = KB + BM − KG, with BM = I/V'],

  // Hand-solved: BM = 36/18 = 2; GM = 0.75 + 2 - 1.5 = 1.25; W = 1324; 1324.35(1.25) sin 6° = 173.0.
  reference_instance: { vars: { b: 6, L: 15, d: 1.5, KG: 1.5, tilt: 6 }, answers: ['2.00', '1.25', '173'] },

  status: 'verified',
  bank_version: null,
};
