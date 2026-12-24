// HGE-CONSOL-READINGS-001 — final settlement from three readings: final value, share reached, time until 95%.
// Situation. Original scenario and wording (ROADMAP §3).
import { threeReadings } from '../../../js/models/threeReadings.js';
import { figReadings } from '../../../js/figures/guttersAndGabions.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-READINGS-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Final settlement from three readings: final value, share reached, time until 95%',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    s1: { min: 120, max: 300, step: 5, unit: 'mm' },
    s2: { min: 200, max: 420, step: 5, unit: 'mm' },
    s3: { min: 250, max: 500, step: 5, unit: 'mm' },
    dt: { min: 2, max: 6, step: 1, unit: 'months' },
  },
  constraints: [
    { rule: 'the settlement slows down clearly', test: (v) => v.s2 - v.s1 >= 40 && v.s3 - v.s2 >= 20 && v.s3 - v.s2 <= 0.75 * (v.s2 - v.s1) && v.s3 - v.s2 >= 0.35 * (v.s2 - v.s1) },
    { rule: '55% is passed at the first reading and 65 to 92% is reached at the third', test: (v) => { let r; try { r = threeReadings(v); } catch { return false; } return r.U >= 65 && r.U <= 92 && v.s1 >= 0.55 * r.Sf; } },
  ],

  stem: 'A road fill stands on soft clay. Its settlement was read three times, {dt} months apart: {s1} mm, {s2} mm and {s3} mm. The load has not changed since before the first reading. In this late stage, the settlement that is still to come shrinks by the same ratio in every {dt} months.',

  figure: figReadings,
  model: threeReadings,
  live: null,

  items: [
    {
      ask: 'Determine the final primary settlement.',
      pick: 'Sf', unit: 'mm', sig: 3,
      distractors: [
        { name: 'nextReading', value: (v, r) => v.s3 + (v.s3 - v.s2) * r.b },
        { name: 'sameStepAgain', value: (v, r) => 2 * v.s3 - v.s2 },
        { name: 'twoMoreSteps', value: (v, r) => v.s3 + (v.s3 - v.s2) * (r.b + r.b * r.b) },
        { name: 'firstStepAgain', value: (v, r) => v.s3 + v.s2 - v.s1 },
        { name: 'stepsTwice', value: (v, r) => v.s3 + 2 * (v.s3 - v.s2) / (1 - r.b) },
        { name: 'sumOfSteps', value: (v, r) => v.s3 + 1.6 * (v.s2 - v.s1) / (1 - r.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Sf) >= 0.012 * r.Sf,
    },
    {
      ask: 'What part of this final settlement was reached at the third reading?',
      pick: 'U', unit: '%', sig: 3,
      distractors: [
        { name: 'secondReading', value: (v, r) => (100 * v.s2) / r.Sf },
        { name: 'ratio', value: (v, r) => 100 * r.b },
        { name: 'stillToCome', value: (v, r) => 100 - r.U },
        { name: 'ofNext', value: (v, r) => (100 * v.s3) / (v.s3 + (v.s3 - v.s2) * r.b) },
        { name: 'halfWay', value: (v, r) => (r.U + 100) / 2 },
        { name: 'firstReading', value: (v, r) => (100 * v.s1) / r.Sf },
        { name: 'stepsOnly', value: (v, r) => (100 * (v.s3 - v.s1)) / (r.Sf - v.s1) },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.U) >= 0.015 * r.U,
    },
    {
      ask: 'The pavement may be placed when 95% of the final settlement is reached. How long after the third reading is that?',
      pick: 't', unit: 'months', sig: 3,
      distractors: [
        { name: 'oneMore', value: (v, r) => v.dt },
        { name: 'straightLine', value: (v, r) => (v.dt * (0.95 * r.Sf - v.s3)) / (v.s3 - v.s2) },
        { name: 'fromFirst', value: (v, r) => r.t + 2 * v.dt },
        { name: 'ninetyPercent', value: (v, r) => (v.dt * Math.log(10 / (100 - r.U))) / Math.log(r.b) },
        { name: 'doubled', value: (v, r) => 2 * r.t },
        { name: 'ninetyEight', value: (v, r) => (v.dt * Math.log(2 / (100 - r.U))) / Math.log(r.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The steps are ${v.s2 - v.s1} and ${v.s3 - v.s2} mm, so the ratio is β = ${g(r.b)}. All later steps add up to ${v.s3 - v.s2}β/(1 − β) = ${g(r.Sf - v.s3)} mm. The final settlement is ${v.s3} + ${g(r.Sf - v.s3)} = ${say(r.Sf)} mm.`,
    `${v.s3}/${g(r.Sf)} = ${say(r.U)}%.`,
    `At the third reading ${g(100 - r.U)}% is still to come, and it must shrink to 5%: β^(t/${v.dt}) = 5/${g(100 - r.U)}. t = ${v.dt} ln(${g(5 / (100 - r.U))})/ln(${g(r.b)}) = ${say(r.t)} months. A good engineer keeps reading and checks the forecast, because the slow secondary settlement comes on top.`,
  ],

  refs: ['Geotechnical: settlement forecast from readings (Asaoka)'],

  // Hand-solved: 400; 87.5; 3.97.
  reference_instance: { vars: { s1: 240, s2: 330, s3: 375, dt: 3 }, answers: ['420', '89.3', '3.30'] },

  status: 'verified',
  bank_version: null,
};
