// HGE-BUOY-POLE-001 — pole hinged at the bed of a pond: length under water, angle, pull on the hinge.
// Situation. Original scenario and wording (ROADMAP §3).
import { hingedPole } from '../../../js/models/hingedPole.js';
import { figHingedPole } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-BUOY-POLE-001',
  subject: 'HGE',
  topic: 'Buoyancy and Flotation',
  topic_id: 'hge.buoyancy-and-flotation',
  subtopic_id: 'hge.buoyancy-and-flotation.buoyant-force',
  archetype: 'Pole hinged at the bed of a pond: length under water, angle, pull on the hinge',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    L: { min: 4, max: 8, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 4, step: 0.1, unit: 'm' },
    s: { min: 0.5, max: 0.8, step: 0.02, unit: '' },
    A: { min: 100, max: 400, step: 20, unit: 'cm²' },
  },
  constraints: [
    { rule: 'the pole floats at a clear angle', test: (v) => { let r; try { r = hingedPole(v); } catch { return false; } return r.q >= 20 && r.q <= 55; } },
  ],

  stem: 'A uniform wooden pole {L} m long is held at its lower end by a hinge on the bed of a pond that is {h} m deep. The pole has a cross section of {A} cm² and a specific gravity of {s}. It turns freely and comes to rest at an angle, with its upper end out of the water. Neglect the thickness of the pole. Take water at 9.81 kN/m³.',

  figure: figHingedPole,
  model: hingedPole,
  live: null,

  items: [
    {
      ask: 'What length of the pole is under water?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFloatingFree', value: (v, r) => v.s * v.L },
        { name: 'usedCubeRoot', value: (v, r) => v.L * Math.cbrt(v.s) },
        { name: 'dividedDepthByRoot', value: (v, r) => v.h / Math.sqrt(v.s) },
        { name: 'tookMeanWithWhole', value: (v, r) => (v.L * (1 + v.s)) / 2 },
        { name: 'usedMiddle', value: (v, r) => v.L / 2 },
        { name: 'tookMeanWithDepth', value: (v, r) => (v.L + v.h) / 2 },
        { name: 'dividedDepthByGravity', value: (v, r) => v.h / v.s },
        { name: 'squaredGravity', value: (v, r) => v.s * v.s * v.L },
      ],
      valid: (x, v, r) => x > 0.8 * v.h && x < v.L && Math.abs(x - r.x) >= 0.03 * r.x,
    },
    {
      ask: 'What angle does the pole make with the horizontal?',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'usedWholeLength', value: (v, r) => (Math.asin(v.h / v.L) * 180) / Math.PI },
        { name: 'gaveAngleWithVertical', value: (v, r) => 90 - r.q },
        { name: 'usedTangent', value: (v, r) => (Math.atan(v.h / r.x) * 180) / Math.PI },
        { name: 'usedFloatingFree', value: (v, r) => (Math.asin(Math.min(1, v.h / (v.s * v.L))) * 180) / Math.PI },
        { name: 'usedCosineOfWhole', value: (v, r) => (Math.acos(v.h / v.L) * 180) / Math.PI },
        { name: 'usedCubeRoot', value: (v, r) => (Math.asin(Math.min(1, v.h / (v.L * Math.cbrt(v.s)))) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 5 && x < 89 && Math.abs(x - r.q) >= 0.04 * r.q,
    },
    {
      ask: 'Determine the vertical force of the hinge on the pole.',
      pick: 'T', unit: 'N', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'gaveBuoyancy', value: (v, r) => r.B },
        { name: 'usedWholePoleUnderWater', value: (v, r) => 0.981 * v.A * v.L * (1 - v.s) },
        { name: 'halvedIt', value: (v, r) => r.T / 2 },
        { name: 'gaveWeightInAir', value: (v, r) => 0.981 * v.A * v.s * (v.L - r.x) },
        { name: 'gaveVolumeInAir', value: (v, r) => 0.981 * v.A * (v.L - r.x) },
        { name: 'doubledIt', value: (v, r) => 2 * r.T },
        { name: 'usedWeightAtMiddle', value: (v, r) => 0.75 * r.W },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.05 * Math.abs(r.T),
    },
  ],

  solution: (v, r) => [
    `Take moments about the hinge, where a is the area of the pole and θ its angle. The weight acts at the middle of the pole and the buoyant force at the middle of the wet length x: γ<sub>w</sub>(${v.s})a(${v.L})(${v.L / 2})cos θ = γ<sub>w</sub>a x(x/2)cos θ. So x = ${v.L}√${v.s} = ${say(r.x)} m.`,
    `The wet length reaches from the bed to the surface: sin θ = ${v.h}/${g(r.x)} = ${g(v.h / r.x)}, so θ = ${g(r.q)}°.`,
    `Buoyant force: 9810(${v.A} × 10<sup>−4</sup>)(${g(r.x)}) = ${g(r.B)} N. Weight: 9810(${v.s})(${v.A} × 10<sup>−4</sup>)(${v.L}) = ${g(r.W)} N. The hinge pulls the pole down with ${g(r.B)} − ${g(r.W)} = ${say(r.T)} N.`,
  ],

  refs: ['Hydrostatics: buoyancy and equilibrium of a hinged body'],

  // Hand-solved: 4.8; 38.7; 282.5.
  reference_instance: { vars: { L: 6, h: 3, s: 0.64, A: 300 }, answers: ['4.80', '38.7', '283'] },

  status: 'verified',
  bank_version: null,
};
