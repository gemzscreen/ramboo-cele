// HGE-REL-SPINPIPE-001 — level pipe full of water that turns about its middle: pressure and force at a closed end, speed for a given pressure.
// Situation. Original scenario and wording (ROADMAP §3).
import { spinPipe } from '../../../js/models/spinPipe.js';
import { figSpinPipe } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-REL-SPINPIPE-001',
  subject: 'HGE',
  topic: 'Relative Equilibrium of Liquids',
  topic_id: 'hge.relative-equilibrium-of-liquids',
  subtopic_id: 'hge.relative-equilibrium-of-liquids.rotation-vessels',
  archetype: 'Level pipe full of water that turns about its middle: pressure and force at a closed end, speed for a given pressure',
  format: 'situation',
  board_frequency: '5/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    r: { min: 0.4, max: 1, step: 0.1, unit: 'm' },
    z: { min: 0.3, max: 0.8, step: 0.1, unit: 'm' },
    d: { min: 40, max: 80, step: 10, unit: 'mm' },
    N: { min: 120, max: 300, step: 10, unit: 'rpm' },
    pm: { min: 120, max: 300, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the pressure is 30 to 200 kPa and the limit is higher', test: (v) => { let r; try { r = spinPipe(v); } catch { return false; } return r.p >= 30 && r.p <= 200 && v.pm >= 1.2 * r.p && v.pm <= 4 * r.p; } },
  ],

  stem: 'A level pipe with an inside diameter of {d} mm is closed at both ends. It turns about an upright axis through its middle, and each closed end is {r} m from the axis. An open upright tube stands on the axis and joins the pipe. The pipe is full, and the water stands {z} m above its center line in the tube. Neglect the small width of the tube.',

  figure: figSpinPipe,
  model: spinPipe,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at a closed end when the pipe turns at {N} rpm.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutTube', value: (v, r) => r.p - 9.81 * v.z },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.p - 9.81 * v.z },
        { name: 'tubeOnly', value: (v, r) => 9.81 * v.z },
        { name: 'usedWholeLength', value: (v, r) => 4 * r.p - 3 * 9.81 * v.z },
        { name: 'usedRpm', value: (v, r) => (v.N * v.N * v.r * v.r) / 2000 + 9.81 * v.z },
        { name: 'addedAir', value: (v, r) => r.p + 101.3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'Determine the force of the water on the closed end.',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'leftOutTube', value: (v, r) => r.F * (1 - (9.81 * v.z) / r.p) },
        { name: 'usedRadiusAsDiameter', value: (v, r) => 4 * r.F },
        { name: 'usedSquare', value: (v, r) => (4 * r.F) / Math.PI },
        { name: 'halved', value: (v, r) => r.F / 2 },
        { name: 'usedCircumference', value: (v, r) => (r.p * Math.PI * v.d) / 10 },
        { name: 'leftOutHalf', value: (v, r) => (r.F * (2 * r.p - 9.81 * v.z)) / r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'At what speed does the pressure at the closed end reach {pm} kPa?',
      pick: 'N2', unit: 'rpm', sig: 3,
      distractors: [
        { name: 'proportional', value: (v, r) => (v.N * v.pm) / r.p },
        { name: 'leftOutTube', value: (v, r) => v.N * Math.sqrt(v.pm / r.p) },
        { name: 'addedTube', value: (v, r) => (Math.sqrt(2 * (v.pm + 9.81 * v.z)) / v.r) * (30 / Math.PI) },
        { name: 'leftOutTwo', value: (v, r) => r.N2 / Math.SQRT2 },
        { name: 'gaveRadians', value: (v, r) => (r.N2 * Math.PI) / 30 },
        { name: 'usedOneTurn', value: (v, r) => r.N2 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.N2) >= 0.02 * r.N2,
    },
  ],

  solution: (v, r) => [
    `ω = 2π(${v.N})/60 = ${g(r.w)} rad/s. The pressure grows from the axis by ρω²r²/2 = ${g(r.w)}²(${v.r})²/2 = ${g((r.w * v.r) ** 2 / 2)} kPa (with ρ = 1 t/m³). Add 9.81(${v.z}) = ${g(9.81 * v.z)} kPa from the tube: ${say(r.p)} kPa.`,
    `The pipe is narrow, so the pressure is nearly the same over the end: ${g(r.p)}(π/4)(${v.d / 1000})² = ${g(r.F / 1000)} kN = ${say(r.F)} N.`,
    `${v.pm} − ${g(9.81 * v.z)} = ω²(${v.r})²/2, so ω = ${g((r.N2 * Math.PI) / 30)} rad/s = ${say(r.N2)} rpm. The pressure from turning grows with the square of the speed.`,
  ],

  refs: ['Hydraulics: relative equilibrium, rotation'],

  // Hand-solved: 83.9; 165; 314.
  reference_instance: { vars: { r: 0.6, z: 0.5, d: 50, N: 200, pm: 200 }, answers: ['83.9', '165', '314'] },

  status: 'verified',
  bank_version: null,
};
