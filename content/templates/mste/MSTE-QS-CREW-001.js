// MSTE-QS-CREW-001 — labor cost of a cubic meter of concrete.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { crewRate } from '../../../js/models/crewRate.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-QS-CREW-001',
  subject: 'MSTE',
  topic: 'Quantity Surveying',
  topic_id: 'mste.quantity-surveying',
  subtopic_id: 'mste.quantity-surveying.cost-estimating',
  archetype: 'Labor cost of a cubic meter of concrete',
  format: 'single',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    m: { min: 2, max: 6, step: 1, unit: '' },
    l: { min: 5, max: 15, step: 1, unit: '' },
    wf: { min: 1000, max: 1400, step: 50, unit: 'pesos' },
    wm: { min: 800, max: 1000, step: 25, unit: 'pesos' },
    wl: { min: 600, max: 775, step: 25, unit: 'pesos' },
    b: { min: 10, max: 30, step: 5, unit: '%' },
    q: { min: 10, max: 36, step: 2, unit: 'm³' },
  },
  constraints: [
    { rule: 'each worker pours 1 to 3 m³ a day', test: (v) => v.q >= v.m + v.l + 1 && v.q <= 3 * (v.m + v.l + 1) },
  ],

  stem: 'A crew of one foreman, {m} masons and {l} laborers pours {q} m³ of concrete in a day. The daily wage is ₱{wf:comma} for the foreman, ₱{wm} for a mason and ₱{wl} for a laborer. Benefits add {b}% to the wages.',

  figure: null,
  model: crewRate,
  live: null,

  items: [
    {
      ask: 'Determine the labor cost of one cubic meter of concrete.',
      pick: 'cost', unit: 'pesos/m³', sig: 3,
      distractors: [
        { name: 'leftOutBenefits', value: (v, r) => r.wages / v.q },
        { name: 'leftOutForeman', value: (v, r) => ((r.wages - v.wf) * (1 + v.b / 100)) / v.q },
        { name: 'leftOutLaborers', value: (v, r) => ((r.wages - v.l * v.wl) * (1 + v.b / 100)) / v.q },
        { name: 'subtractedBenefits', value: (v, r) => (r.wages * (1 - v.b / 100)) / v.q },
        { name: 'leftOutMasons', value: (v, r) => ((r.wages - v.m * v.wm) * (1 + v.b / 100)) / v.q },
        { name: 'countedBenefitsTwice', value: (v, r) => (r.wages * (1 + v.b / 50)) / v.q },
        { name: 'countedForemanTwice', value: (v, r) => ((r.wages + v.wf) * (1 + v.b / 100)) / v.q },
      ],
    },
  ],

  solution: (v, r) => [
    `Wages for a day: ${v.wf} + ${v.m}(${v.wm}) + ${v.l}(${v.wl}) = ${r.wages} pesos.`,
    `With benefits: ${r.wages}(${1 + v.b / 100}) = ${(r.wages * (1 + v.b / 100)).toFixed(2)} pesos.`,
    `For each cubic meter: ${(r.wages * (1 + v.b / 100)).toFixed(2)}/${v.q} = ${say(r.cost)} pesos.`,
  ],

  refs: ['Quantity surveying: labor cost from crew output'],

  // Hand-solved: 1000 + 2400 + 4800 = 8200; 8200(1.2)/18 = 547.
  reference_instance: { vars: { m: 3, l: 8, wf: 1000, wm: 800, wl: 600, b: 20, q: 18 }, answers: ['547'] },

  status: 'verified',
  bank_version: null,
};
