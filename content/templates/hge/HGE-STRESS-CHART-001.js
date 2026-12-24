// HGE-STRESS-CHART-001 — influence chart for stress in soil: length on the drawing, stress from one building, stress from two.
// Situation. Original scenario and wording (ROADMAP §3).
import { influenceChart } from '../../../js/models/influenceChart.js';
import { figInfluenceChart } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-CHART-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Influence chart for stress in soil: length on the drawing, stress from one building, stress from two',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    AB: { min: 25, max: 50, step: 5, unit: 'mm' },
    z: { min: 4, max: 12, step: 1, unit: 'm' },
    I: { min: 0.005, max: 0.005, step: 1, unit: '' },
    B: { min: 8, max: 20, step: 1, unit: 'm' },
    n1: { min: 30, max: 90, step: 1, unit: 'fields' },
    n2: { min: 8, max: 40, step: 1, unit: 'fields' },
    q1: { min: 80, max: 200, step: 10, unit: 'kPa' },
    q2: { min: 80, max: 200, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the drawing fits a sheet and building 1 matters more', test: (v) => v.B * v.AB / v.z >= 40 && v.B * v.AB / v.z <= 200 && v.n1 >= 1.4 * v.n2 },
    { rule: 'the pressures differ', test: (v) => Math.abs(v.q1 - v.q2) >= 20 },
    { rule: 'the number of fields fits a point inside a building of this size', test: (v) => v.B >= 0.8 * v.z && v.B <= 2 * v.z && v.n1 >= 230 * (0.0886 + (0.0717 * v.B) / v.z) && v.n1 <= 194 * ((0.383 * v.B) / v.z - 0.0664) },
  ],

  stem: 'Newmark’s chart has rings and rays that cut it into fields of equal influence, each with an influence value of {I}. Its scale line is {AB} mm long and stands for the depth of the point below the ground. The stress increase is wanted {z} m below a point inside building 1. The plans of two buildings are drawn to the scale of the chart with this point at its center. Building 1 is a square with sides of {B} m. It covers {n1} fields and presses on the soil with {q1} kPa. Building 2 covers {n2} fields and presses with {q2} kPa.',

  figure: figInfluenceChart,
  model: influenceChart,
  live: null,

  items: [
    {
      ask: 'How long is a side of building 1 on the drawing?',
      pick: 'l', unit: 'mm', sig: 3,
      distractors: [
        { name: 'invertedRatio', value: (v, r) => (v.z * v.AB) / v.B },
        { name: 'usedDepthAsLine', value: (v, r) => (1000 * v.B) / (v.z * v.AB) },
        { name: 'halved', value: (v, r) => r.l / 2 },
        { name: 'gaveScaleLine', value: (v, r) => v.AB },
        { name: 'doubled', value: (v, r) => 2 * r.l },
        { name: 'addedLine', value: (v, r) => r.l + v.AB },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.l) >= 0.03 * r.l,
    },
    {
      ask: 'Determine the stress increase from building 1 alone.',
      pick: 's1', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'gavePressure', value: (v, r) => v.q1 },
        { name: 'usedSecondPressure', value: (v, r) => v.I * v.n1 * v.q2 },
        { name: 'allFields', value: (v, r) => v.I * (v.n1 + v.n2) * v.q1 },
        { name: 'usedHalfValue', value: (v, r) => r.s1 / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.s1 },
        { name: 'uncoveredFields', value: (v, r) => (1 - v.I * v.n1) * v.q1 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s1) >= 0.03 * r.s1,
    },
    {
      ask: 'Determine the stress increase from both buildings.',
      pick: 's', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'meanPressure', value: (v, r) => (v.I * (v.n1 + v.n2) * (v.q1 + v.q2)) / 2 },
        { name: 'firstOnly', value: (v, r) => r.s1 },
        { name: 'secondOnly', value: (v, r) => r.s2 },
        { name: 'subtracted', value: (v, r) => Math.abs(r.s1 - r.s2) },
        { name: 'allFirstPressure', value: (v, r) => v.I * (v.n1 + v.n2) * v.q1 },
        { name: 'allSecondPressure', value: (v, r) => v.I * (v.n1 + v.n2) * v.q2 },
        { name: 'sumOfPressures', value: (v, r) => v.I * v.n1 * (v.q1 + v.q2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.02 * r.s,
    },
  ],

  solution: (v, r) => [
    `${v.z} m are drawn as ${v.AB} mm, so ${v.B} m are drawn as ${v.B}(${v.AB})/${v.z} = ${say(r.l)} mm.`,
    `Every covered field gives the same share: Δσ = I N q = ${v.I}(${v.n1})(${v.q1}) = ${say(r.s1)} kPa.`,
    `Building 2 adds ${v.I}(${v.n2})(${v.q2}) = ${g(r.s2)} kPa. Together: ${say(r.s)} kPa. For another depth the plans must be drawn again to a new scale.`,
  ],

  refs: ['Soil mechanics: Newmark influence chart'],

  // Hand-solved: 60; 27.6; 41.1.
  reference_instance: { vars: { AB: 40, z: 8, I: 0.005, B: 12, n1: 46, n2: 18, q1: 120, q2: 150 }, answers: ['60.0', '27.6', '41.1'] },

  status: 'verified',
  bank_version: null,
};
