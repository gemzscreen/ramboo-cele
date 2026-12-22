// MSTE-ECON-GRADIENT-001 — present worth of upkeep that grows by a fixed amount each year.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gradientPresent } from '../../../js/models/gradientPresent.js';
import { formatSig } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-ECON-GRADIENT-001',
  subject: 'MSTE',
  topic: 'Economics',
  topic_id: 'mste.economics',
  subtopic_id: 'mste.economics.annuities-gradients',
  archetype: 'Arithmetic gradient: present worth of a yearly cost that grows by a fixed amount',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 50, max: 200, step: 10, unit: 'thousand pesos' },
    G: { min: 5, max: 40, step: 5, unit: 'thousand pesos' },
    n: { min: 5, max: 12, step: 1, unit: 'years' },
    i: { min: 8, max: 15, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'the growth adds 15% to 100% of the level part', test: (v) => { const r = gradientPresent(v); return r.fromG >= 0.15 * r.fromA && r.fromG <= r.fromA; } },
  ],

  stem: 'Repairs on a municipal grader are expected to cost {A} thousand pesos at the end of the first year, and {G} thousand pesos more in each year after that. The machine will be kept for {n} years, and money is worth {i}% a year.',

  figure: null,
  model: gradientPresent,
  live: null,

  items: [
    {
      ask: 'Determine the present worth of all the repairs.',
      pick: 'P', unit: 'thousand pesos', sig: 4,
      distractors: [
        { name: 'ignoredTheGrowth', value: (v, r) => r.fromA },
        { name: 'gaveUndiscountedSum', value: (v, r) => v.n * v.A + (v.G * v.n * (v.n - 1)) / 2 },
        { name: 'usedAverageCost', value: (v, r) => (v.A + (v.G * (v.n - 1)) / 2) * r.pa },
        { name: 'startedGrowthInYearOne', value: (v, r) => r.P + v.G * r.pa },
        { name: 'treatedGrowthAsLevel', value: (v, r) => (v.A + v.G) * r.pa },
      ],
    },
  ],

  solution: (v, r) => [
    `Split the costs into a level series of ${v.A} and a gradient of ${v.G} that starts in year 2.`,
    `Level part: P/A = (1.${String(v.i).padStart(2, '0')}<sup>${v.n}</sup> − 1)/[${v.i / 100}(1.${String(v.i).padStart(2, '0')}<sup>${v.n}</sup>)] = ${g(r.pa)}, so ${v.A}(${g(r.pa)}) = ${g(r.fromA)}.`,
    `Gradient part: P/G = [P/A − n/(1 + i)ⁿ]/i = ${g(r.pg)}, so ${v.G}(${g(r.pg)}) = ${g(r.fromG)}.`,
    `Present worth: ${g(r.fromA)} + ${g(r.fromG)} = ${formatSig(r.P, 4)} thousand pesos.`,
  ],

  refs: ['Engineering economy: arithmetic gradient, P/G = [P/A − n/(1 + i)ⁿ]/i'],

  // Hand-solved: P/A = 3.79079, 100 x = 379.08; P/G = 6.86180, 20 x = 137.24; total 516.31.
  reference_instance: { vars: { A: 100, G: 20, n: 5, i: 10 }, answers: ['516.3'] },

  status: 'verified',
  bank_version: null,
};
