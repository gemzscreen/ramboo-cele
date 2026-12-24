// HGE-HYDRO-TIPGATE-001 — gate that opens by itself: center of pressure, water level at which it turns, force then.
// Situation. Original scenario and wording (ROADMAP §3).
import { tippingGate } from '../../../js/models/tippingGate.js';
import { figTippingGate } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TIPGATE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Gate that opens by itself: center of pressure, water level at which it turns, force then',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 1.2, max: 2.4, step: 0.2, unit: 'm' },
    b: { min: 1, max: 2.5, step: 0.25, unit: 'm' },
    a: { min: 0.5, max: 1.1, step: 0.05, unit: 'm' },
    d: { min: 0.5, max: 1.5, step: 0.25, unit: 'm' },
  },
  constraints: [
    { rule: 'the gate still stands at the first level, and turns before the water is very deep', test: (v) => v.a > 0.36 * v.h && v.a < 0.47 * v.h && (() => { const y = (v.h * v.h) / (12 * (v.h / 2 - v.a)) - v.h / 2; return y > v.d + 0.3 && y < 6; })() },
  ],

  stem: 'A rectangular gate in a vertical wall is {h} m high and {b} m wide. It turns on a horizontal shaft that is {a} m above its bottom edge, and a stop keeps the bottom edge from moving outward. Water stands on one side only. The gate has to open by itself when the water has risen far enough. Neglect friction and the weight of the gate. Water weighs 9.81 kN/m³.',

  figure: figTippingGate,
  model: tippingGate,
  live: null,

  items: [
    {
      ask: 'When the water stands {d} m above the top edge of the gate, how far is the center of pressure above its bottom edge?',
      pick: 'c', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDepthOfTop', value: (v, r) => v.h / 2 - (v.h * v.h) / (12 * v.d) },
        { name: 'usedOneThird', value: (v, r) => v.h / 3 },
        { name: 'measuredFromTop', value: (v, r) => v.h - r.c },
        { name: 'gaveMiddle', value: (v, r) => v.h / 2 },
        { name: 'usedDepthOfBottom', value: (v, r) => v.h / 2 - (v.h * v.h) / (12 * (v.d + v.h)) },
        { name: 'gaveOffsetOnly', value: (v, r) => v.h / 2 - r.c },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.c) >= 0.05 * Math.abs(r.c),
    },
    {
      ask: 'How far above the top edge of the gate is the water when the gate begins to turn?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveDepthOfCenter', value: (v, r) => r.m },
        { name: 'subtractedWholeHeight', value: (v, r) => r.m - v.h },
        { name: 'gaveDepthOfBottom', value: (v, r) => r.m + v.h / 2 },
        { name: 'usedInertiaAboutEdge', value: (v, r) => (v.h * v.h) / (3 * (v.h / 2 - v.a)) - v.h / 2 },
        { name: 'usedShaftFromBottom', value: (v, r) => (v.h * v.h) / (12 * v.a) + v.h / 2 },
        { name: 'tookDepthOfShaft', value: (v, r) => r.m - v.a },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.05 * Math.abs(r.y),
    },
    {
      ask: 'Determine the force of the water on the gate at that moment.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDepthAboveTop', value: (v, r) => 9.81 * r.y * v.b * v.h },
        { name: 'usedDepthOfBottom', value: (v, r) => 9.81 * (r.y + v.h) * v.b * v.h },
        { name: 'usedDepthOfShaft', value: (v, r) => 9.81 * (r.y + v.h - v.a) * v.b * v.h },
        { name: 'leftOutHeight', value: (v, r) => 9.81 * r.m * v.b },
        { name: 'tookHalf', value: (v, r) => r.F / 2 },
        { name: 'usedFirstLevel', value: (v, r) => 9.81 * (v.d + v.h / 2) * v.b * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
  ],

  solution: (v, r) => [
    `The center of pressure is h²/(12y<sub>c</sub>) below the middle, with y<sub>c</sub> = ${v.d} + ${g(v.h / 2)} = ${g(v.d + v.h / 2)} m. Above the bottom edge: ${g(v.h / 2)} − ${g(v.h * v.h)}/[12(${g(v.d + v.h / 2)})] = ${say(r.c)} m. This is below the shaft, so the gate rests on its stop.`,
    `The gate begins to turn when the center of pressure is at the shaft: h²/(12y<sub>c</sub>) = ${g(v.h / 2)} − ${v.a} = ${g(v.h / 2 - v.a)} m, so y<sub>c</sub> = ${g(r.m)} m. The water is then ${g(r.m)} − ${g(v.h / 2)} = ${say(r.y)} m above the top edge. With more water the force acts above the shaft, so the top turns outward and the bottom turns inward, away from the stop.`,
    `Force: 9.81(${g(r.m)})(${v.b})(${v.h}) = ${say(r.F)} kN.`,
  ],

  refs: ['Hydrostatics: center of pressure on a plane surface'],

  // Hand-solved: 0.9 − 3.24/22.8 = 0.758; 3.24/1.2 − 0.9 = 1.80; 9.81(2.7)(2.7) = 71.5.
  reference_instance: { vars: { h: 1.8, b: 1.5, a: 0.8, d: 1 }, answers: ['0.758', '1.80', '71.5'] },

  status: 'verified',
  bank_version: null,
};
