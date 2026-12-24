// MSTE-PHYS-SOLARLAMP-001 — solar lamps of a remote site: size of the panels.
// Single item. Original scenario and wording (ROADMAP §3).
import { solarLamp } from '../../../js/models/solarLamp.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-SOLARLAMP-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Solar lamps of a remote site: size of the panels',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    P: { min: 60, max: 400, step: 20, unit: 'W' },
    t: { min: 8, max: 12, step: 1, unit: 'h' },
    h: { min: 3.5, max: 5, step: 0.5, unit: 'h' },
    n: { min: 60, max: 80, step: 5, unit: '%' },
    d: { min: 2, max: 2, step: 1, unit: 'nights' },
    u: { min: 50, max: 50, step: 1, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A remote construction site has lamps with a total power of {P} W that burn {t} hours every night. Solar panels charge a battery during the day. A day gives as much energy as {h} hours of full sun. Only {n}% of the energy from the panels reaches the lamps, because of losses in the wires, the battery and the electronics.',

  figure: null,
  model: solarLamp,
  live: null,

  items: [
    {
      ask: 'What power must the panels have in full sun?',
      pick: 'W', unit: 'W', sig: 3,
      distractors: [
        { name: 'leftOutLosses', value: (v, r) => r.E / v.h },
        { name: 'timesEfficiency', value: (v, r) => (r.E * v.n) / (100 * v.h) },
        { name: 'wholeDay', value: (v, r) => (100 * r.E) / (24 * v.n) },
        { name: 'lampPower', value: (v, r) => v.P },
        { name: 'lossOnly', value: (v, r) => (100 * r.E) / (v.h * (100 - v.n)) },
        { name: 'addedLoss', value: (v, r) => (r.E * (200 - v.n)) / (100 * v.h) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `The lamps need ${v.P}(${v.t}) = ${g(r.E)} Wh a night.`,
    `The panels must deliver ${g(r.E)}/${v.n / 100} = ${g((100 * r.E) / v.n)} Wh a day.`,
    `In ${v.h} hours of full sun this takes ${g((100 * r.E) / v.n)}/${v.h} = ${say(r.W)} W. If the battery must last two nights without sun and only half of it may be used, it must hold at least ${g(r.B)} Wh.`,
  ],

  refs: ['Physics: electrical energy and power, efficiency'],

  // Hand-solved: 200(10)/0.8/4 = 625.
  reference_instance: { vars: { P: 200, t: 10, h: 4, n: 80, d: 2, u: 50 }, answers: ['625'] },

  status: 'verified',
  bank_version: null,
};
