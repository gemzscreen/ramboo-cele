// MSTE-CM-WEIGHTPROGRESS-001 — project of three parts at different stages: progress of the whole project.
// Single item. Original scenario and wording (ROADMAP §3).
import { weightedProgress } from '../../../js/models/weightedProgress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-WEIGHTPROGRESS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.time-cost',
  archetype: 'Project of three parts at different stages: progress of the whole project',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A: { min: 5, max: 40, step: 1, unit: 'million pesos' },
    B: { min: 5, max: 40, step: 1, unit: 'million pesos' },
    C: { min: 5, max: 40, step: 1, unit: 'million pesos' },
    a: { min: 70, max: 100, step: 5, unit: '%' },
    b: { min: 25, max: 60, step: 5, unit: '%' },
    c: { min: 0, max: 15, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'parts of clearly different size', test: (v) => Math.abs(v.A - v.B) >= 5 && Math.abs(v.B - v.C) >= 5 && Math.abs(v.A - v.C) >= 3 },
    { rule: 'the plain mean would mislead', test: (v) => { let r; try { r = weightedProgress(v); } catch { return false; } return Math.abs(r.P - (v.a + v.b + v.c) / 3) >= 3; } },
  ],

  stem: 'A project has three parts: the foundation for {A} million pesos, the frame for {B} million and the finishes for {C} million. The foundation is {a}% complete, the frame {b}% and the finishes {c}%. The progress of the project is measured by the contract value of the work.',

  figure: null,
  model: weightedProgress,
  live: null,

  items: [
    {
      ask: 'How far is the whole project complete?',
      pick: 'P', unit: '%', sig: 3,
      distractors: [
        { name: 'plainMean', value: (v, r) => (v.a + v.b + v.c) / 3 },
        { name: 'foundationOnly', value: (v, r) => (v.A * v.a) / r.T },
        { name: 'twoParts', value: (v, r) => (v.A * v.a + v.B * v.b) / (v.A + v.B) },
        { name: 'frame', value: (v, r) => v.b },
        { name: 'left', value: (v, r) => 100 - r.P },
        { name: 'turned', value: (v, r) => (v.C * v.a + v.B * v.b + v.A * v.c) / r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 1.5,
    },
  ],

  solution: (v, r) => [
    `Contract value: ${v.A} + ${v.B} + ${v.C} = ${g(r.T)} million pesos.`,
    `Work done: ${v.a / 100}(${v.A}) + ${v.b / 100}(${v.B}) + ${v.c / 100}(${v.C}) = ${g(r.E)} million pesos.`,
    `Progress: ${g(r.E)}/${g(r.T)} = ${say(r.P)}%. The plain mean of the three percentages, ${g((v.a + v.b + v.c) / 3)}%, treats all parts as equally large.`,
  ],

  refs: ['Construction management: weighted progress'],

  // Hand-solved: 10, 25, 15 at 100, 40, 0 percent: 40.
  reference_instance: { vars: { A: 10, B: 25, C: 15, a: 100, b: 40, c: 0 }, answers: ['40.0'] },

  status: 'verified',
  bank_version: null,
};
