// MSTE-TRANS-LINK-001 — travel time on a loaded road with the BPR formula.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { linkTime } from '../../../js/models/linkTime.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-LINK-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Travel time on a loaded road with the BPR formula',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    L: { min: 6, max: 24, step: 1, unit: 'km' },
    V: { min: 50, max: 80, step: 5, unit: 'km/h' },
    v: { min: 1500, max: 4000, step: 100, unit: 'vehicles an hour' },
    c: { min: 1600, max: 3600, step: 200, unit: 'vehicles an hour' },
  },
  constraints: [
    { rule: 'the volume is 0.9 to 1.5 of the capacity', test: (v) => v.v >= 0.9 * v.c && v.v <= 1.5 * v.c && v.v !== v.c },
  ],

  stem: 'A traffic model assigns {v} vehicles an hour to a road {L} km long, in one direction. The capacity in that direction is {c} vehicles an hour, and an empty road is driven at {V} km/h. The model uses the formula of the Bureau of Public Roads, t = t<sub>0</sub>[1 + 0.15(v/c)⁴], where t<sub>0</sub> is the travel time on the empty road.',

  figure: null,
  model: linkTime,
  live: null,

  items: [
    {
      ask: 'Determine the travel time on the road with this traffic.',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'gaveFreeTime', value: (v, r) => r.t0 },
        { name: 'leftOutPower', value: (v, r) => r.t0 * (1 + 0.15 * r.x) },
        { name: 'usedSquare', value: (v, r) => r.t0 * (1 + 0.15 * r.x ** 2) },
        { name: 'invertedRatio', value: (v, r) => r.t0 * (1 + 0.15 / r.x ** 4) },
        { name: 'raisedAll', value: (v, r) => r.t0 * (1 + (0.15 * r.x) ** 4) },
        { name: 'usedRatioOnly', value: (v, r) => r.t0 * r.x ** 4 },
        { name: 'leftOutCoefficient', value: (v, r) => r.t0 * (1 + r.x ** 4) },
      ],
    },
  ],

  solution: (v, r) => [
    `Empty road: t<sub>0</sub> = 60(${v.L})/${v.V} = ${g(r.t0)} min.`,
    `v/c = ${v.v}/${v.c} = ${g(r.x)}, and (v/c)⁴ = ${g(r.x ** 4)}.`,
    `t = ${g(r.t0)}[1 + 0.15(${g(r.x ** 4)})] = ${say(r.t)} min. The mean speed falls to ${g(r.S)} km/h.`,
  ],

  refs: ['Transport planning: volume-delay function of the Bureau of Public Roads'],

  // Hand-solved: 12[1 + 0.15(2.0736)] = 15.7.
  reference_instance: { vars: { L: 12, V: 60, v: 3000, c: 2500 }, answers: ['15.7'] },

  status: 'verified',
  bank_version: null,
};
