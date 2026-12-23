// MSTE-HWY-KIRPICH-001 — peak flow at a road culvert from the time of concentration.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { ditchPeak } from '../../../js/models/ditchPeak.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-HWY-KIRPICH-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Peak flow at a road culvert from the time of concentration',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 300, max: 1500, step: 50, unit: 'm' },
    S: { min: 0.005, max: 0.05, step: 0.005, unit: '' },
    C: { min: 0.3, max: 0.7, step: 0.05, unit: '' },
    A: { min: 6, max: 60, step: 1, unit: 'ha' },
    a: { min: 3000, max: 8000, step: 200, unit: '' },
    b: { min: 15, max: 40, step: 5, unit: '' },
  },
  constraints: [
    { rule: 'the water takes 6 to 30 minutes', test: (v) => { let r; try { r = ditchPeak(v); } catch { return false; } return r.t >= 6 && r.t <= 30; } },
    { rule: 'the area fits the length', test: (v) => v.A * 1e4 >= 0.25 * v.L ** 2 && v.A * 1e4 <= 1.2 * v.L ** 2 },
    { rule: 'the rain is 60 to 250 mm/h', test: (v) => { let r; try { r = ditchPeak(v); } catch { return false; } return r.i >= 60 && r.i <= 250; } },
  ],

  stem: 'A road culvert drains {A} hectares with a runoff coefficient of {C}. The longest flow path is {L:comma} m with a mean slope of {S}. Take the time of concentration from Kirpich, t = 0.0195L<sup>0.77</sup>S<sup>−0.385</sup> with t in minutes and L in m, and the design rain as i = {a}/(t + {b}) in mm/h.',

  figure: null,
  model: ditchPeak,
  live: null,

  items: [
    {
      ask: 'Determine the peak flow by the rational method.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'leftOutTime', value: (v, r) => (v.C * (v.a / v.b) * v.A) / 360 },
        { name: 'leftOutCoefficient', value: (v, r) => r.Q / v.C },
        { name: 'usedPositiveExponent', value: (v, r) => (v.C * (v.a / (0.0195 * v.L ** 0.77 * v.S ** 0.385 + v.b)) * v.A) / 360 },
        { name: 'leftOutConstantB', value: (v, r) => (v.C * (v.a / r.t) * v.A) / 360 },
        { name: 'leftOutSlope', value: (v, r) => (v.C * (v.a / (0.0195 * v.L ** 0.77 + v.b)) * v.A) / 360 },
        { name: 'gaveLoss', value: (v, r) => ((1 - v.C) * r.i * v.A) / 360 },
      ],
    },
  ],

  solution: (v, r) => [
    `t = 0.0195(${v.L})<sup>0.77</sup>(${v.S})<sup>−0.385</sup> = ${g(r.t)} min.`,
    `Rain that lasts this long: i = ${v.a}/(${g(r.t)} + ${v.b}) = ${g(r.i)} mm/h.`,
    `Q = CiA/360 = ${v.C}(${g(r.i)})(${v.A})/360 = ${say(r.Q)} m³/s, with A in hectares.`,
  ],

  refs: ['Highway drainage: rational method, time of concentration (Kirpich)'],

  // Hand-solved: 0.0195(137.78)(4.5089) = 12.11 min; 5000/42.115 = 118.72; 0.4(118.72)(25)/360 = 3.30.
  reference_instance: { vars: { L: 600, S: 0.02, C: 0.4, A: 25, a: 5000, b: 30 }, answers: ['3.30'] },

  status: 'verified',
  bank_version: null,
};
