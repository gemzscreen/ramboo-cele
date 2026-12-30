// HGE-HYDRO-RISERBOX-001 — closed box with a thin open pipe on its roof: push on the floor, push on the roof, force on the ground.
// Situation. Original scenario and wording (ROADMAP §3).
import { riserBox } from '../../../js/models/riserBox.js';
import { figRiserBox } from '../../../js/figures/ponds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-RISERBOX-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Closed box with a thin open pipe on its roof: push on the floor, push on the roof, force on the ground',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 2.5, max: 6, step: 0.5, unit: 'm' },
    B: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    c: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    h: { min: 2, max: 7, step: 0.5, unit: 'm' },
    G: { min: 15, max: 90, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'a steel box of a usual weight', test: (v) => v.G >= 2.5 * v.L * v.B && v.G <= 5 * v.L * v.B },
  ],

  stem: 'A closed steel box stands on the ground. Inside it is {L} m long, {B} m wide and {c} m high. A thin open pipe rises from its roof. The box and the pipe are filled until the water in the pipe stands {h} m above the roof. The empty box weighs {G} kN. The water in the thin pipe weighs so little that it may be neglected. The unit weight of water is 9.81 kN/m³.',

  figure: figRiserBox,
  model: riserBox,
  live: null,

  items: [
    {
      ask: 'Determine the push of the water on the floor of the box.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'waterWeight', value: (v, r) => r.W },
        { name: 'roof', value: (v, r) => r.U },
        { name: 'middle', value: (v, r) => 9.81 * (v.h + v.c / 2) * v.L * v.B },
        { name: 'noArea', value: (v, r) => 9.81 * (v.h + v.c) },
        { name: 'boxAdded', value: (v, r) => r.F + v.G },
        { name: 'halfPressure', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the push of the water on the roof of the box.',
      pick: 'U', unit: 'kN', sig: 3,
      distractors: [
        { name: 'floor', value: (v, r) => r.F },
        { name: 'waterWeight', value: (v, r) => r.W },
        { name: 'difference', value: (v, r) => Math.abs(r.U - r.W) },
        { name: 'middle', value: (v, r) => 9.81 * (v.h + v.c / 2) * v.L * v.B },
        { name: 'half', value: (v, r) => r.U / 2 },
        { name: 'lessBox', value: (v, r) => Math.abs(r.U - v.G) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'Determine the force of the filled box on the ground.',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'floorAndBox', value: (v, r) => r.F + v.G },
        { name: 'floorOnly', value: (v, r) => r.F },
        { name: 'waterOnly', value: (v, r) => r.W },
        { name: 'allPushes', value: (v, r) => r.F + r.U + v.G },
        { name: 'boxTaken', value: (v, r) => Math.abs(r.W - v.G) },
        { name: 'halfFloor', value: (v, r) => r.F / 2 + v.G },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N) >= 0.03 * r.N,
    },
  ],

  solution: (v, r) => [
    `The floor is ${v.h} + ${v.c} = ${g(v.h + v.c)} m below the water level. F = 9.81(${g(v.h + v.c)})(${v.L})(${v.B}) = ${say(r.F)} kN.`,
    `The roof is ${v.h} m below the level and is pushed up: 9.81(${v.h})(${v.L})(${v.B}) = ${say(r.U)} kN.`,
    `The box is pushed down on its floor and up on its roof. The difference is the weight of the water in the box, ${g(r.F)} − ${g(r.U)} = ${g(r.W)} kN. With the box: ${g(r.W)} + ${v.G} = ${say(r.N)} kN. The high pressure stays inside, where the walls hold the roof and the floor together.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces, hydrostatic paradox'],

  // Hand-solved: 4 by 3 m, 1.5 m, 5 m, 40 kN: 765.2; 588.6; 216.6.
  reference_instance: { vars: { L: 4, B: 3, c: 1.5, h: 5, G: 40 }, answers: ['765', '589', '217'] },

  status: 'verified',
  bank_version: null,
};
