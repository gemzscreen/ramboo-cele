// HGE-REL-DRUM-001 — closed tank full of water that turns: pressure at the lid and at the bottom, force on the lid.
// Situation. Original scenario and wording (ROADMAP §3).
import { fullDrumSpin } from '../../../js/models/fullDrumSpin.js';
import { figFullDrumSpin } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-DRUM-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.rotation-vessels',
  archetype: 'Closed tank full of water that turns: pressure at the lid and at the bottom, force on the lid',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.5, max: 1.8, step: 0.1, unit: 'm' },
    H: { min: 0.6, max: 2.4, step: 0.1, unit: 'm' },
    N: { min: 60, max: 240, step: 10, unit: 'rpm' },
  },
  constraints: [
    { rule: 'the turning adds 3 to 120 kPa', test: (v) => { let r; try { r = fullDrumSpin(v); } catch { return false; } return r.top >= 3 && r.top <= 120; } },
    { rule: 'the two parts of the pressure differ', test: (v) => { let r; try { r = fullDrumSpin(v); } catch { return false; } return Math.abs(r.top / (9.81 * v.H) - 1) >= 0.15; } },
  ],

  stem: 'A round tank with a flat lid is filled with water to the lid. Its inside height is {H} m and its inside diameter is {D} m. A small open hole at the center of its lid keeps the pressure there at zero gauge. The tank turns about its vertical axis at {N} rpm until all the water turns with it. The tank stays full. The density of water is 1000 kg/m³ and g = 9.81 m/s².',

  figure: figFullDrumSpin,
  model: fullDrumSpin,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure under the lid at the wall.',
      pick: 'top', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.top },
        { name: 'usedDiameter', value: (v, r) => 4 * r.top },
        { name: 'gaveBottom', value: (v, r) => r.low },
        { name: 'usedHalfRadius', value: (v, r) => r.top / 4 },
        { name: 'gaveHead', value: (v, r) => r.top / 9.81 },
        { name: 'tookMeanOfCenterAndWall', value: (v, r) => r.top / 2 },
      ],
      valid: (x) => x > 0.2,
    },
    {
      ask: 'Determine the gauge pressure on the bottom at the wall.',
      pick: 'low', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutDepth', value: (v, r) => r.top },
        { name: 'leftOutTurning', value: (v, r) => 9.81 * v.H },
        { name: 'subtractedDepth', value: (v, r) => Math.abs(r.top - 9.81 * v.H) },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.top + 9.81 * v.H },
        { name: 'usedHalfTheDepth', value: (v, r) => r.top + 4.905 * v.H },
        { name: 'usedMeanOnTop', value: (v, r) => r.top / 2 + 9.81 * v.H },
      ],
      valid: (x) => x > 0.2,
    },
    {
      ask: 'Determine the upward force of the water on the lid.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedPressureAtWall', value: (v, r) => 2 * r.F },
        { name: 'usedCone', value: (v, r) => (4 * r.F) / 3 },
        { name: 'usedThird', value: (v, r) => (2 * r.F) / 3 },
        { name: 'usedDiameter', value: (v, r) => 4 * r.F },
        { name: 'addedDepth', value: (v, r) => r.F + 9.81 * v.H * Math.PI * r.R ** 2 },
        { name: 'usedBottomPressure', value: (v, r) => (Math.PI * r.R ** 2 * r.low) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `ω = 2π(${v.N})/60 = ${g(r.w)} rad/s. The wall is ${g(r.R)} m from the axis.`,
    `The pressure grows with the square of the distance from the axis: p = ½ρω²R² = ½(1)(${g(r.w)})²(${g(r.R)})² = ${say(r.top)} kPa.`,
    `At the bottom the depth is added: ${g(r.top)} + 9.81(${v.H}) = ${say(r.low)} kPa.`,
    `The pressure under the lid is a paraboloid, zero at the center, so its mean is half the pressure at the wall.`,
    `F = ½(${g(r.top)})π(${g(r.R)})² = ${say(r.F)} kN.`,
  ],

  refs: ['Fluid mechanics: rotation of a closed vessel, forced vortex'],

  // Hand-solved: ω² = 157.914, 157.914(0.25)/2 = 19.7; 19.739 + 11.772 = 31.5; 19.739(0.7854)/2 = 7.75.
  reference_instance: { vars: { D: 1, H: 1.2, N: 120 }, answers: ['19.7', '31.5', '7.75'] },

  status: 'verified',
  bank_version: null,
};
