// HGE-SLOPE-SAND-001 — long sand slope: dry, with seepage along it, steepest safe slope.
// Situation. Original scenario and wording (ROADMAP §3).
import { sandSlope } from '../../../js/models/sandSlope.js';
import { figSandSlope } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SLOPE-SAND-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.infinite-slopes',
  archetype: 'Long sand slope: dry, with seepage along it, steepest safe slope',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 14, max: 28, step: 1, unit: '°' },
    phi: { min: 30, max: 38, step: 1, unit: '°' },
    gs: { min: 18.5, max: 21, step: 0.5, unit: 'kN/m³' },
    F: { min: 1.2, max: 1.5, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the dry slope stands', test: (v) => Math.tan((v.phi * Math.PI) / 180) >= 1.15 * Math.tan((v.b * Math.PI) / 180) },
    { rule: 'the steepest slope differs from the given one', test: (v) => { let r; try { r = sandSlope(v); } catch { return false; } return Math.abs(r.bmax - v.b) >= 0.8; } },
  ],

  stem: 'A long slope of clean sand is inclined at {b}°. The sand has no cohesion, a friction angle of {phi}° and a saturated unit weight of {gs} kN/m³. In dry weather there is no water in the sand. In long rains water seeps through it parallel to the surface, and the water table then stands at the surface. Treat the slope as infinite, and use 9.81 kN/m³ for water.',

  figure: figSandSlope,
  model: sandSlope,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety of the slope in dry weather.',
      pick: 'Fd', unit: '', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => 1 / r.Fd },
        { name: 'gaveSeepage', value: (v, r) => r.Fw },
        { name: 'usedAngles', value: (v, r) => v.phi / v.b },
        { name: 'usedSines', value: (v, r) => Math.sin((v.phi * Math.PI) / 180) / Math.sin((v.b * Math.PI) / 180) },
        { name: 'usedCosine', value: (v, r) => r.Fd * Math.cos((v.b * Math.PI) / 180) },
        { name: 'usedSineOfSlope', value: (v, r) => Math.tan((v.phi * Math.PI) / 180) / Math.sin((v.b * Math.PI) / 180) },
        { name: 'invertedWaterFactor', value: (v, r) => r.Fd / r.k },
      ],
    },
    {
      ask: 'Determine the factor of safety in long rains.',
      pick: 'Fw', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutSeepage', value: (v, r) => r.Fd },
        { name: 'usedWaterRatio', value: (v, r) => (9.81 / v.gs) * r.Fd },
        { name: 'tookHalfOfWater', value: (v, r) => ((v.gs - 4.905) / v.gs) * r.Fd },
        { name: 'usedWaterOverBuoyant', value: (v, r) => (9.81 / (v.gs - 9.81)) * r.Fd },
        { name: 'usedCosine', value: (v, r) => r.Fw * Math.cos((v.b * Math.PI) / 180) },
      ],
    },
    {
      ask: 'How steep may the slope be for a factor of safety of {F} in long rains?',
      pick: 'bmax', unit: '°', sig: 3,
      distractors: [
        { name: 'leftOutSeepage', value: (v, r) => (Math.atan(Math.tan((v.phi * Math.PI) / 180) / v.F) * 180) / Math.PI },
        { name: 'leftOutFactor', value: (v, r) => (Math.atan(r.k * Math.tan((v.phi * Math.PI) / 180)) * 180) / Math.PI },
        { name: 'dividedAngle', value: (v, r) => v.phi / v.F },
        { name: 'usedDryScale', value: (v, r) => (v.b * r.Fd) / v.F },
        { name: 'usedWaterRatio', value: (v, r) => (Math.atan(((9.81 / v.gs) * Math.tan((v.phi * Math.PI) / 180)) / v.F) * 180) / Math.PI },
        { name: 'tookHalfOfWater', value: (v, r) => (Math.atan((((v.gs - 4.905) / v.gs) * Math.tan((v.phi * Math.PI) / 180)) / v.F) * 180) / Math.PI },
      ],
    },
  ],

  solution: (v, r) => [
    `Without cohesion the depth cancels out. Dry: F = tan φ/tan β = tan ${v.phi}°/tan ${v.b}° = ${say(r.Fd)}.`,
    `With seepage along the slope, only the buoyant weight presses the grains together, while the whole saturated weight pulls down the slope.`,
    `F = (γ′/γ<sub>sat</sub>)(tan φ/tan β) = [(${v.gs} − 9.81)/${v.gs}](${g(r.Fd)}) = ${say(r.Fw)}. ${r.Fw < 1 ? 'It is less than 1, so the slope slides in long rains.' : 'It is more than 1, so the slope still stands.'}`,
    `For F = ${v.F}: tan β = ${g(r.k)} tan ${v.phi}°/${v.F}, so β = ${say(r.bmax)}°.`,
  ],

  refs: ['Infinite slope without cohesion, dry and with seepage parallel to the surface'],

  // Hand-solved: 0.6745/0.3640 = 1.85; 0.5095(1.853) = 0.944; tan β = 0.2749: 15.4°.
  reference_instance: { vars: { b: 20, phi: 34, gs: 20, F: 1.25 }, answers: ['1.85', '0.944', '15.4'] },

  status: 'verified',
  bank_version: null,
};
