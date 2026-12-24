// MSTE-DE-RIVEROXYGEN-001 — oxygen in a river below a sewer outlet: time of the largest lack.
// Single item. Original scenario and wording (ROADMAP §3).
import { riverOxygen } from '../../../js/models/riverOxygen.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-RIVEROXYGEN-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.first-order',
  archetype: 'Oxygen in a river below a sewer outlet: time of the largest lack',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    k1: { min: 0.2, max: 0.4, step: 0.02, unit: '/day' },
    k2: { min: 0.44, max: 0.8, step: 0.02, unit: '/day' },
    L0: { min: 12, max: 30, step: 1, unit: 'mg/L' },
    D0: { min: 0.6, max: 2.4, step: 0.2, unit: 'mg/L' },
  },
  constraints: [
    { rule: 'the river gets worse before it gets better', test: (v) => { let r; try { r = riverOxygen(v); } catch { return false; } return r.t >= 0.6 && r.D >= 1.3 * v.D0 && r.D <= 7.5 && v.D0 >= 0.05 * v.L0; } },
  ],

  stem: 'Treated sewage flows into a river. Below the outlet the water has D mg/L less oxygen than water that is saturated with oxygen. Bacteria use oxygen, and the river takes up new oxygen from the air: dD/dt = k₁L₀e<sup>−k₁t</sup> − k₂D, where t is the time of travel in days. k₁ = {k1} per day, k₂ = {k2} per day, and the oxygen demand at the outlet is L₀ = {L0} mg/L. At the outlet D is {D0} mg/L.',

  figure: null,
  model: riverOxygen,
  live: null,

  items: [
    {
      ask: 'After how many days of travel is the lack of oxygen the largest?',
      pick: 't', unit: 'days', sig: 3,
      distractors: [
        { name: 'noStart', value: (v, r) => Math.log(v.k2 / v.k1) / (v.k2 - v.k1) },
        { name: 'addedStart', value: (v, r) => Math.log((v.k2 / v.k1) * (1 + (v.D0 * (v.k2 - v.k1)) / (v.k1 * v.L0))) / (v.k2 - v.k1) },
        { name: 'commonLog', value: (v, r) => Math.log10(r.q) / (v.k2 - v.k1) },
        { name: 'sumOfRates', value: (v, r) => Math.log(r.q) / (v.k2 + v.k1) },
        { name: 'oneOverK1', value: (v, r) => 1 / v.k1 },
        { name: 'oneOverK2', value: (v, r) => 1 / v.k2 },
        { name: 'leftOutK1', value: (v, r) => Math.log((v.k2 / v.k1) * (1 - (v.D0 * (v.k2 - v.k1)) / v.L0)) / (v.k2 - v.k1) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `The integrating factor e<sup>k₂t</sup> gives D = [k₁L₀/(k₂ − k₁)](e<sup>−k₁t</sup> − e<sup>−k₂t</sup>) + D₀e<sup>−k₂t</sup>.`,
    `dD/dt = 0 gives e<sup>(k₂ − k₁)t</sup> = (k₂/k₁)[1 − D₀(k₂ − k₁)/(k₁L₀)] = (${v.k2}/${v.k1})[1 − ${v.D0}(${g(v.k2 - v.k1)})/(${v.k1} × ${v.L0})] = ${g(r.q)}.`,
    `t = ln ${g(r.q)}/${g(v.k2 - v.k1)} = ${say(r.t)} days. There D = k₁L₀e<sup>−k₁t</sup>/k₂ = ${g(r.D)} mg/L, and after that the river recovers.`,
  ],

  refs: ['Differential equations: linear equations, oxygen sag of a river'],

  // Hand-solved: 2(1 - 1.6(0.3)/(0.3 x 20)) = 1.84; ln 1.84/0.3 = 2.0326.
  reference_instance: { vars: { k1: 0.3, k2: 0.6, L0: 20, D0: 1.6 }, answers: ['2.03'] },

  status: 'verified',
  bank_version: null,
};
