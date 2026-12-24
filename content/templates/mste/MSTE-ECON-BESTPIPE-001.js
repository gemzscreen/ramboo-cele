// MSTE-ECON-BESTPIPE-001 — water main with a pump: diameter with the least yearly cost.
// Single item. Original scenario and wording (ROADMAP §3).
import { bestPipe } from '../../../js/models/bestPipe.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-ECON-BESTPIPE-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.alternatives',
  archetype: 'Water main with a pump: diameter with the least yearly cost',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 800, max: 4000, step: 200, unit: 'thousand' },
    b: { min: 0.05, max: 1, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the pipe is 150 to 500 mm', test: (v) => { let r; try { r = bestPipe(v); } catch { return false; } return r.D >= 150 && r.D <= 500; } },
  ],

  stem: 'Water is pumped through a long main. A wide pipe costs more, but it needs less pumping. For a diameter D in meters, the pipe costs {a}D thousand pesos a year, and the power to overcome friction costs {b}/D⁵ thousand pesos a year.',

  figure: null,
  model: bestPipe,
  live: null,

  items: [
    {
      ask: 'Which diameter gives the least cost?',
      pick: 'D', unit: 'mm', sig: 3,
      distractors: [
        { name: 'equalCosts', value: (v, r) => r.eq },
        { name: 'powerFive', value: (v, r) => 1000 * (v.b / v.a) ** 0.2 },
        { name: 'sixTimes', value: (v, r) => 1000 * ((6 * v.b) / v.a) ** (1 / 6) },
        { name: 'leftOutRootSix', value: (v, r) => 1000 * ((5 * v.b) / v.a) ** 0.2 },
        { name: 'fourth', value: (v, r) => 1000 * ((4 * v.b) / v.a) ** 0.2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.02 * r.D,
    },
  ],

  solution: (v, r) => [
    `K = ${v.a}D + ${v.b}D⁻⁵.`,
    `dK/dD = ${v.a} − 5(${v.b})D⁻⁶ = 0, so D⁶ = ${g(5 * v.b)}/${v.a}.`,
    `D = ${g(r.D / 1000)} m, or ${say(r.D)} mm. The cost is then ${g(r.K)} thousand pesos a year, five sixths of it for the pipe. In practice the next larger pipe on the market is chosen.`,
  ],

  refs: ['Engineering economics: least total cost'],

  // Hand-solved: (5 x 0.4/2000)^(1/6) = 0.316228 m.
  reference_instance: { vars: { a: 2000, b: 0.4 }, answers: ['316'] },

  status: 'verified',
  bank_version: null,
};
