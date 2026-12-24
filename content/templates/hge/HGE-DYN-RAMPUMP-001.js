// HGE-DYN-RAMPUMP-001 — hydraulic ram: water lifted, water that runs off, energy that a pump would need.
// Situation. Original scenario and wording (ROADMAP §3).
import { ramPump } from '../../../js/models/ramPump.js';
import { figRamPump } from '../../../js/figures/domesAndDocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-RAMPUMP-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.pumps-turbines',
  archetype: 'Hydraulic ram: water lifted, water that runs off, energy that a pump would need',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Q: { min: 60, max: 300, step: 5, unit: 'L/min' },
    h: { min: 2, max: 6, step: 0.2, unit: 'm' },
    H: { min: 15, max: 50, step: 1, unit: 'm' },
    e: { min: 50, max: 70, step: 1, unit: '%' },
    ep: { min: 45, max: 65, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'a common ratio of lift and fall', test: (v) => v.H >= 5 * v.h && v.H <= 12 * v.h },
    { rule: 'different efficiencies', test: (v) => v.e !== v.ep },
  ],

  stem: 'A mountain village without electricity uses a hydraulic ram. A pipe leads {Q} L/min from a stream to the ram, which lies {h} m below the water level of the stream. Each time its valve shuts, the pressure wave pushes a part of this water up to a tank {H} m above the ram. The rest runs off at the ram. The efficiency is {e}%: this is qH/(Qh), where q is the flow that is lifted and Q is the whole flow that comes down. Both heights, H to the tank and h to the stream, are measured from the ram.',

  figure: figRamPump,
  model: ramPump,
  live: null,

  items: [
    {
      ask: 'How much water reaches the tank?',
      pick: 'q', unit: 'L/min', sig: 3,
      distractors: [
        { name: 'noEfficiency', value: (v, r) => (v.Q * v.h) / v.H },
        { name: 'netLift', value: (v, r) => ((v.e / 100) * v.Q * v.h) / (v.H - v.h) },
        { name: 'sum', value: (v, r) => ((v.e / 100) * v.Q * v.h) / (v.H + v.h) },
        { name: 'divided', value: (v, r) => (v.Q * v.h) / v.H / (v.e / 100) },
        { name: 'lossShare', value: (v, r) => ((1 - v.e / 100) * v.Q * v.h) / v.H },
        { name: 'halfLift', value: (v, r) => (2 * (v.e / 100) * v.Q * v.h) / v.H },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'How much water runs off at the ram?',
      pick: 'w', unit: 'L/min', sig: 3,
      distractors: [
        { name: 'everything', value: (v, r) => v.Q },
        { name: 'noEfficiency', value: (v, r) => v.Q * (1 - v.h / v.H) },
        { name: 'efficiencyOnly', value: (v, r) => v.Q * (1 - v.e / 100) },
        { name: 'lossOfWork', value: (v, r) => v.Q * (v.e / 100) },
        { name: 'added', value: (v, r) => v.Q + r.q },
        { name: 'twiceLifted', value: (v, r) => v.Q - 2 * r.q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.012 * r.w,
    },
    {
      ask: 'An electric pump with an efficiency of {ep}% could stand beside the ram, take the same amount from an open basin at the level of the ram, and lift it to the same tank. Neglect the friction in the pipe. How much electric energy would it need in 30 days of 24 hours?',
      pick: 'E', unit: 'kWh', sig: 3,
      distractors: [
        { name: 'noEfficiency', value: (v, r) => (r.E * v.ep) / 100 },
        { name: 'multiplied', value: (v, r) => r.E * (v.ep / 100) ** 2 },
        { name: 'fromStream', value: (v, r) => (r.E * (v.H - v.h)) / v.H },
        { name: 'allWater', value: (v, r) => (r.E * v.Q) / r.q },
        { name: 'halfDays', value: (v, r) => r.E / 2 },
        { name: 'ramEfficiency', value: (v, r) => (r.E * v.ep) / v.e },
        { name: 'year', value: (v, r) => (r.E * 365) / 30 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.E) >= 0.03 * r.E,
    },
  ],

  solution: (v, r) => [
    `qH = ${v.e / 100}Qh, so q = ${v.e / 100}(${v.Q})(${v.h})/${v.H} = ${say(r.q)} L/min.`,
    `What comes down must go somewhere: ${v.Q} − ${g(r.q)} = ${say(r.w)} L/min runs off. This large flow is the price for lifting water without fuel, so a ram suits places where the stream has more water than people need.`,
    `The pump gives ρgqH = 1000(9.81)(${g(r.q)}/60 000)(${v.H}) = ${g((r.W * v.ep) / 100)} W to the water, so it draws ${g((r.W * v.ep) / 100)}/${v.ep / 100} = ${g(r.W)} W. In 720 hours this is ${say(r.E)} kWh.`,
  ],

  refs: ['Hydrodynamics: water hammer pump, efficiency'],

  // Hand-solved: 160 L/min, 4 m, 32 m, 60%: 12; 148; 9.81(0.2)(32)/0.5 = 125.568 W; 90.409 kWh.
  reference_instance: { vars: { Q: 160, h: 4, H: 32, e: 60, ep: 50 }, answers: ['12.0', '148', '90.4'] },

  status: 'verified',
  bank_version: null,
};
