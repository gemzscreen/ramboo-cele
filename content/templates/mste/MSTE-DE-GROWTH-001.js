// MSTE-DE-GROWTH-001 — growth at a rate proportional to the amount: traffic forecast.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { trafficGrowth } from '../../../js/models/trafficGrowth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);
const c = (x) => x.toLocaleString('en-US');

export default {
  id: 'MSTE-DE-GROWTH-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Growth at a rate proportional to the amount: traffic forecast',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    N1: { min: 4000, max: 9000, step: 200, unit: 'vehicles/day' },
    N2: { min: 5000, max: 14000, step: 200, unit: 'vehicles/day' },
    t: { min: 3, max: 6, step: 1, unit: 'years' },
    T: { min: 8, max: 15, step: 1, unit: 'years' },
  },
  constraints: [
    { rule: 'the traffic grew by 15 to 60% between the counts', test: (v) => v.N2 >= 1.15 * v.N1 && v.N2 <= 1.6 * v.N1 },
    { rule: 'the forecast is under 40 000 vehicles a day', test: (v) => v.N1 * (v.N2 / v.N1) ** (v.T / v.t) < 40000 },
  ],

  stem: 'The daily traffic N on a new road grows at a rate proportional to N itself. A first count gave {N1:comma} vehicles a day, and a count {t} years later gave {N2:comma} vehicles a day. A planner needs a forecast for {T} years after the first count.',

  figure: null,
  model: trafficGrowth,
  live: null,

  items: [
    {
      ask: 'Determine the daily traffic in the forecast.',
      pick: 'N', unit: 'vehicles/day', sig: 3,
      distractors: [
        { name: 'usedStraightLine', value: (v, r) => r.line },
        { name: 'countedFromSecondCount', value: (v, r) => v.N2 * Math.exp(r.k * v.T) },
        { name: 'stoppedEarly', value: (v, r) => v.N1 * Math.exp(r.k * (v.T - v.t)) },
        { name: 'usedCommonLog', value: (v, r) => v.N1 * Math.exp((Math.log10(v.N2 / v.N1) * v.T) / v.t) },
        { name: 'usedYearlyRatio', value: (v, r) => v.N1 * (1 + (v.N2 / v.N1 - 1) / v.t) ** v.T },
      ],
    },
  ],

  solution: (v, r) => [
    `dN/dt = kN gives N = ${c(v.N1)}e<sup>kt</sup>, with t in years from the first count.`,
    `From the second count: k = ln(${c(v.N2)}/${c(v.N1)})/${v.t} = ${g(r.k)} per year.`,
    `After ${v.T} years: N = ${c(v.N1)}e<sup>${g(r.k * v.T)}</sup> = ${say(r.N)} vehicles a day.`,
  ],

  refs: ['Separable equation dN/dt = kN'],

  // Hand-solved: 8000(1.225)^(10/3) = 15 736.
  reference_instance: { vars: { N1: 8000, N2: 9800, t: 3, T: 10 }, answers: ['15700'] },

  status: 'verified',
  bank_version: null,
};
