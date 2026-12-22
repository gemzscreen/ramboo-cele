// MSTE-CALC-PARTIAL-001 — growth rate of a conical stockpile whose radius and height both change.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { coneGrowth } from '../../../js/models/coneGrowth.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-CALC-PARTIAL-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.multivariable',
  archetype: 'Total derivative: volume rate of a cone with changing radius and height',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 3, max: 8, step: 0.5, unit: 'm' },
    h: { min: 2, max: 5, step: 0.5, unit: 'm' },
    dr: { min: 0.04, max: 0.12, step: 0.02, unit: 'm/min' },
    dh: { min: 0.02, max: 0.08, step: 0.02, unit: 'm/min' },
  },
  constraints: [
    { rule: 'the pile is no steeper than 40°', test: (v) => v.h <= 0.84 * v.r },
  ],

  stem: 'A conveyor drops sand on a conical stockpile. At a certain moment the base radius is {r} m and is growing at {dr} m/min, while the height is {h} m and is growing at {dh} m/min.',

  figure: null,
  model: coneGrowth,
  live: null,

  items: [
    {
      ask: 'At what rate is sand being added at that moment?',
      pick: 'rate', unit: 'm³/min', sig: 3,
      distractors: [
        { name: 'heldHeightConstant', value: (v, r) => r.fromR },
        { name: 'heldRadiusConstant', value: (v, r) => r.fromH },
        { name: 'forgotThird', value: (v, r) => 3 * r.rate },
        { name: 'forgotTheTwo', value: (v, r) => r.fromR / 2 + r.fromH },
        { name: 'multipliedTheRates', value: (v, r) => (Math.PI / 3) * 2 * v.r * v.dr * v.dh },
      ],
    },
  ],

  solution: (v, r) => [
    'V = πr²h/3, and both r and h change with time, so dV/dt = (∂V/∂r)(dr/dt) + (∂V/∂h)(dh/dt).',
    `Radius part: (π/3)(2rh)(dr/dt) = (π/3)(2)(${v.r})(${v.h})(${v.dr}) = ${g(r.fromR)} m³/min.`,
    `Height part: (π/3)r²(dh/dt) = (π/3)(${v.r})²(${v.dh}) = ${g(r.fromH)} m³/min.`,
    `Total: ${g(r.fromR)} + ${g(r.fromH)} = ${f(r.rate)} m³/min.`,
  ],

  refs: ['Calculus: total derivative of V(r, h)'],

  // Hand-solved: (pi/3)(2(4)(3)(0.1) + 16(0.06)) = (pi/3)(3.36) = 3.5186.
  reference_instance: { vars: { r: 4, h: 3, dr: 0.1, dh: 0.06 }, answers: ['3.52'] },

  status: 'verified',
  bank_version: null,
};
