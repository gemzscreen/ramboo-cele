// HGE-STRESS-WHEEL-001 — pipe below a road: pressure of the soil, pressure of a wheel, load on one metre of pipe.
// Situation. Original scenario and wording (ROADMAP §3).
import { wheelOverPipe } from '../../../js/models/wheelOverPipe.js';
import { figWheelOverPipe } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-STRESS-WHEEL-001',
  subject: 'HGE',
  topic: 'Stresses in Soil Mass',
  topic_id: 'hge.stresses-in-soil-mass',
  subtopic_id: 'hge.stresses-in-soil-mass.stress-increase',
  archetype: 'Pipe below a road: pressure of the soil, pressure of a wheel, load on one metre of pipe',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    z: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
    D: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    g: { min: 17, max: 19.5, step: 0.5, unit: 'kN/m³' },
    W: { min: 40, max: 80, step: 5, unit: 'kN' },
    I: { min: 20, max: 35, step: 5, unit: '%' },
  },
  constraints: [
  ],

  stem: 'A concrete pipe with an outer diameter of {D} m lies below an unpaved road, with its top {z} m under the surface. The soil weighs {g} kN/m³ and is above the water table. A wheel of {W} kN stands straight above the pipe. Because trucks move and bounce, the wheel load is raised by {I}%. Take the wheel as a point load and use the Boussinesq equation.',

  figure: figWheelOverPipe,
  model: wheelOverPipe,
  live: null,

  items: [
    {
      ask: 'Determine the pressure of the soil at the top of the pipe.',
      pick: 'ps', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedMiddleOfPipe', value: (v, r) => v.g * (v.z + v.D / 2) },
        { name: 'usedBottomOfPipe', value: (v, r) => v.g * (v.z + v.D) },
        { name: 'usedSubmerged', value: (v, r) => (v.g - 9.81) * v.z },
        { name: 'usedHalfDepth', value: (v, r) => r.ps / 2 },
        { name: 'addedImpact', value: (v, r) => r.ps * (1 + v.I / 100) },
        { name: 'usedDiameter', value: (v, r) => v.g * v.D },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ps) >= 0.04 * r.ps,
    },
    {
      ask: 'Determine the pressure that the wheel adds there.',
      pick: 'pw', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutImpact', value: (v, r) => r.pw / (1 + v.I / 100) },
        { name: 'spreadTwoToOne', value: (v, r) => (v.W * (1 + v.I / 100)) / (v.z * v.z) },
        { name: 'leftOutThree', value: (v, r) => r.pw / 3 },
        { name: 'leftOutSquare', value: (v, r) => r.pw * v.z },
        { name: 'usedWestergaard', value: (v, r) => (2 * r.pw) / 3 },
        { name: 'usedCube', value: (v, r) => r.pw / v.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.pw) >= 0.04 * r.pw,
    },
    {
      ask: 'Take the sum of both pressures as uniform over the width of the pipe and along one metre of it. Determine the load on one metre of the pipe.',
      pick: 'w', unit: 'kN/m', sig: 3,
      distractors: [
        { name: 'leftOutWheel', value: (v, r) => r.ps * v.D },
        { name: 'leftOutSoil', value: (v, r) => r.pw * v.D },
        { name: 'usedHalfWidth', value: (v, r) => r.w / 2 },
        { name: 'usedCircumference', value: (v, r) => (r.w * Math.PI) / 2 },
        { name: 'gavePressure', value: (v, r) => r.ps + r.pw },
        { name: 'usedArea', value: (v, r) => (r.w * Math.PI * v.D) / 4 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.w) >= 0.04 * r.w,
    },
  ],

  solution: (v, r) => [
    `p = ${v.g}(${v.z}) = ${say(r.ps)} kPa.`,
    `Straight below a point load Δσ = 3P/(2πz²) with P = ${v.W}(${1 + v.I / 100}) = ${g(v.W * (1 + v.I / 100))} kN: 3(${g(v.W * (1 + v.I / 100))})/(2π × ${v.z}²) = ${say(r.pw)} kPa.`,
    `(${g(r.ps)} + ${g(r.pw)})(${v.D}) = ${say(r.w)} kN/m. This is on the safe side, because the pressure of the wheel falls off to the sides and along the pipe, most of all when the pipe is shallow. A deeper pipe gets more from the soil and much less from the wheel.`,
  ],

  refs: ['Geotechnical engineering: Boussinesq point load, buried pipes'],

  // Hand-solved: 21.6; 30.2; 46.6.
  reference_instance: { vars: { z: 1.2, D: 0.9, g: 18, W: 70, I: 30 }, answers: ['21.6', '30.2', '46.6'] },

  status: 'verified',
  bank_version: null,
};
