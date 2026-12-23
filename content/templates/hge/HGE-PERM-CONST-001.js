// HGE-PERM-CONST-001 — constant-head test: permeability, seepage velocity, head that lifts the sand.
// Situation. Original scenario and wording (ROADMAP §3).
import { constantHead } from '../../../js/models/constantHead.js';
import { figConstantHead } from '../../../js/figures/flowAndGround.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-CONST-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.permeability',
  archetype: 'Constant-head test: permeability, seepage velocity, head that lifts the sand',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 75, max: 100, step: 25, unit: 'mm' },
    L: { min: 150, max: 250, step: 10, unit: 'mm' },
    h: { min: 150, max: 400, step: 25, unit: 'mm' },
    V: { min: 200, max: 800, step: 50, unit: 'cm³' },
    t: { min: 60, max: 240, step: 30, unit: 's' },
    n: { min: 34, max: 44, step: 1, unit: '%' },
  },
  constraints: [
    { rule: 'permeability from 0.1 to 1 mm/s', test: (v) => { let r; try { r = constantHead(v); } catch { return false; } return r.k >= 0.1 && r.k <= 1; } },
    { rule: 'the gradient is not close to 1', test: (v) => Math.abs(v.h / v.L - 1) >= 0.15 },
  ],

  stem: 'In a constant-head test, water flows down through a sand sample {d} mm in diameter and {L} mm long under a steady head difference of {h} mm. In {t} s, {V} cm³ of water is collected. The porosity of the sand is {n}% and the specific gravity of its grains is 2.66. Later the flow through the same sample is reversed, so that the water moves up.',

  figure: figConstantHead,
  model: constantHead,
  live: null,

  items: [
    {
      ask: 'Determine the coefficient of permeability of the sand.',
      pick: 'k', unit: 'mm/s', sig: 3,
      distractors: [
        { name: 'leftOutGradient', value: (v, r) => r.v },
        { name: 'multipliedByGradient', value: (v, r) => r.v * r.i },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.k / 4 },
        { name: 'usedSquareSample', value: (v, r) => (r.k * Math.PI) / 4 },
        { name: 'usedPorosity', value: (v, r) => (100 * r.k) / v.n },
      ],
    },
    {
      ask: 'Determine the mean velocity of the water through the pores during the test.',
      pick: 'vs', unit: 'mm/s', sig: 3,
      distractors: [
        { name: 'gaveDischargeVelocity', value: (v, r) => r.v },
        { name: 'multipliedByPorosity', value: (v, r) => (r.v * v.n) / 100 },
        { name: 'usedSolids', value: (v, r) => (100 * r.v) / (100 - v.n) },
        { name: 'usedPermeability', value: (v, r) => (100 * r.k) / v.n },
        { name: 'usedVoidRatio', value: (v, r) => (r.v * (100 - v.n)) / v.n },
        { name: 'multipliedByGradient', value: (v, r) => r.vs * r.i },
      ],
    },
    {
      ask: 'With upward flow, at what head difference does the sand start to boil?',
      pick: 'hc', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutPorosity', value: (v, r) => 1.66 * v.L },
        { name: 'usedPorosityAsVoidRatio', value: (v, r) => (1.66 * v.L) / (1 + v.n / 100) },
        { name: 'usedWholeGravity', value: (v, r) => 2.66 * (1 - v.n / 100) * v.L },
        { name: 'usedVoids', value: (v, r) => (1.66 * v.L * v.n) / 100 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area: (π/4)(${v.d})² = ${g(r.A)} mm². Discharge velocity: v = ${1000 * v.V}/[${v.t}(${g(r.A)})] = ${g(r.v)} mm/s.`,
    `Gradient: i = ${v.h}/${v.L} = ${g(r.i)}. k = v/i = ${say(r.k)} mm/s.`,
    `The water moves only through the pores: v<sub>s</sub> = v/n = ${g(r.v)}/${v.n / 100} = ${say(r.vs)} mm/s.`,
    `The sand boils when the upward seepage force equals its submerged weight: i<sub>c</sub> = (G<sub>s</sub> − 1)(1 − n) = 1.66(${g(1 - v.n / 100)}) = ${g(r.hc / v.L)}.`,
    `h = ${g(r.hc / v.L)}(${v.L}) = ${say(r.hc)} mm.`,
  ],

  refs: ['Darcy\'s law', 'Critical hydraulic gradient: (Gs − 1)/(1 + e)'],

  // Hand-solved: v 0.53052, i 1.5, k 0.3537; /0.4 = 1.326; 1.66(0.6)(200) = 199.2.
  reference_instance: { vars: { d: 100, L: 200, h: 300, V: 500, t: 120, n: 40 }, answers: ['0.354', '1.33', '199'] },

  status: 'verified',
  bank_version: null,
};
