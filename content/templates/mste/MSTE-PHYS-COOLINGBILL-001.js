// MSTE-PHYS-COOLINGBILL-001 — air conditioner of a site office: monthly bill from its coefficient of performance.
// Single item. Original scenario and wording (ROADMAP §3).
import { coolingBill } from '../../../js/models/coolingBill.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-COOLINGBILL-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Air conditioner of a site office: monthly bill from its coefficient of performance',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    Q: { min: 3, max: 12, step: 0.5, unit: 'kW' },
    e: { min: 2.6, max: 4.6, step: 0.2, unit: '' },
    h: { min: 7, max: 12, step: 1, unit: 'h' },
    p: { min: 9, max: 14, step: 0.5, unit: '₱/kWh' },
  },
  constraints: [
  ],

  stem: 'An air conditioner takes heat out of a site office at an average rate of {Q} kW. Its coefficient of performance is {e}. It runs {h} hours a day on 26 working days in a month. Electricity costs {p} pesos per kWh.',

  figure: null,
  model: coolingBill,
  live: null,

  items: [
    {
      ask: 'What does the electricity for the air conditioner cost in a month?',
      pick: 'C', unit: 'pesos', sig: 3,
      distractors: [
        { name: 'heatAsPower', value: (v, r) => v.Q * v.h * 26 * v.p },
        { name: 'multiplied', value: (v, r) => v.Q * v.e * v.h * 26 * v.p },
        { name: 'heatPump', value: (v, r) => (v.Q * v.h * 26 * v.p) / (v.e + 1) },
        { name: 'onlyDifference', value: (v, r) => (v.Q * v.h * 26 * v.p) / (v.e - 1) },
        { name: 'wholeMonth', value: (v, r) => (30 * r.C) / 26 },
        { name: 'efficiency', value: (v, r) => (v.Q * v.h * 26 * v.p * (v.e - 1)) / v.e },
        { name: 'dayAndNight', value: (v, r) => (24 * r.C) / v.h },
        { name: 'energyOnly', value: (v, r) => r.E },
        { name: 'convertedTwice', value: (v, r) => r.C / 3.6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.C) >= 0.03 * r.C,
    },
  ],

  solution: (v, r) => [
    `The coefficient of performance is the heat taken out divided by the electric energy used.`,
    `Electric power: ${v.Q}/${v.e} = ${g(r.W)} kW. Energy: ${g(r.W)}(${v.h})(26) = ${g(r.E)} kWh.`,
    `The bill is ${g(r.E)}(${v.p}) = ${say(r.C)} pesos. The machine moves heat and does not make cold, so it can move more energy than it uses.`,
  ],

  refs: ['Physics: heat pumps, electric energy'],

  // Hand-solved: 6/3.2 = 1.875 kW; 9 h: 438.75 kWh; 12.5: 5484.4.
  reference_instance: { vars: { Q: 6, e: 3.2, h: 9, p: 12.5 }, answers: ['5480'] },

  status: 'verified',
  bank_version: null,
};
