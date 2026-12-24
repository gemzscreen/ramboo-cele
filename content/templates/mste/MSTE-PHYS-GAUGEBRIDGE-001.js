// MSTE-PHYS-GAUGEBRIDGE-001 — strain gauge in a bridge circuit: stress in the steel from the voltage.
// Single item. Original scenario and wording (ROADMAP §3).
import { gaugeBridge } from '../../../js/models/gaugeBridge.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-GAUGEBRIDGE-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Strain gauge in a bridge circuit: stress in the steel from the voltage',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Vs: { min: 2.5, max: 10, step: 2.5, unit: 'V' },
    k: { min: 2, max: 2.1, step: 0.05, unit: '' },
    s: { min: 40, max: 180, step: 5, unit: 'MPa' },
    E: { min: 200, max: 200, step: 1, unit: 'GPa' },
  },
  constraints: [
  ],

  stem: 'A strain gauge is glued along a steel tie rod. When the rod is stretched, the resistance of the gauge grows by ΔR/R = kε, with k = {k}. The gauge is one arm of a bridge of four equal resistances, which is fed with {Vs} V. At first the bridge is balanced, so its output is zero. The change of resistance is very small, so the linear approximation can be used. Then the rod is loaded to a stress of {s} MPa. E = {E} GPa.',

  figure: null,
  model: gaugeBridge,
  live: null,

  items: [
    {
      ask: 'What output voltage does the bridge show?',
      pick: 'V', unit: 'mV', sig: 3,
      distractors: [
        { name: 'wholeSupply', value: (v, r) => 4 * r.V },
        { name: 'halfBridge', value: (v, r) => 2 * r.V },
        { name: 'leftOutFactor', value: (v, r) => r.V / v.k },
        { name: 'eighth', value: (v, r) => r.V / 2 },
        { name: 'oneThird', value: (v, r) => (4 * r.V) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.V) >= 0.03 * r.V,
    },
  ],

  solution: (v, r) => [
    `ε = σ/E = ${v.s}/${1000 * v.E} = ${g(r.e)} × 10⁻⁶. ΔR/R = ${v.k}(${g(r.e)} × 10⁻⁶) = ${g(v.k * r.e)} × 10⁻⁶.`,
    `Each side of the bridge halves the supply. When one of two equal resistances grows by a small part x, its share of the voltage changes from ½ to (1 + x)/(2 + x), which is about ½ + x/4.`,
    `V = ${v.Vs}(${g(v.k * r.e)} × 10⁻⁶)/4 = ${say(r.V)} mV. The signal is very small, so it needs an amplifier.`,
  ],

  refs: ['Physics: Wheatstone bridge, strain gauges'],

  // Hand-solved: 5(2)(600e-6)/4 = 1.5 mV.
  reference_instance: { vars: { Vs: 5, k: 2, s: 120, E: 200 }, answers: ['1.50'] },

  status: 'verified',
  bank_version: null,
};
