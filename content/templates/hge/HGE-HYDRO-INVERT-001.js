// HGE-HYDRO-INVERT-001 — inverted U-tube with oil over water on a sloping pipe: difference of pressure, head lost, reading at a larger flow.
// Situation. Original scenario and wording (ROADMAP §3).
import { invertedGauge } from '../../../js/models/invertedGauge.js';
import { figInvertedGauge } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-INVERT-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Inverted U-tube with oil over water on a sloping pipe: difference of pressure, head lost, reading at a larger flow',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s: { min: 0.7, max: 0.9, step: 0.02, unit: '' },
    R: { min: 100, max: 500, step: 10, unit: 'mm' },
    z: { min: 100, max: 600, step: 20, unit: 'mm' },
    up: { min: 10, max: 40, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the head lost is 20 mm or more', test: (v) => { let r; try { r = invertedGauge(v); } catch { return false; } return r.hf >= 20 && r.hf <= 150; } },
    { rule: 'the rise and the reading differ', test: (v) => Math.abs(v.R - v.z) >= 20 },
    { rule: 'the head lost is not close to the rise', test: (v) => { let r; try { r = invertedGauge(v); } catch { return false; } return Math.abs(r.hf - v.z) >= 20; } },
  ],

  stem: 'Water flows up a sloping pipe of one diameter from A to B, and B is {z} mm higher than A. An inverted U-tube joins the two points. Water stands in both legs, and oil with a specific gravity of {s} fills the top of the tube above it. The top of the water in the leg from A is {R} mm higher than the top of the water in the leg from B. Water weighs 9.81 kN/m³.',

  figure: figInvertedGauge,
  model: invertedGauge,
  live: null,

  items: [
    {
      ask: 'By how much is the pressure at A above the pressure at B?',
      pick: 'dp', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutRise', value: (v, r) => (9.81 * r.hf) / 1000 },
        { name: 'leftOutOil', value: (v, r) => (9.81 * (v.R + v.z)) / 1000 },
        { name: 'subtractedRise', value: (v, r) => (9.81 * Math.abs(v.z - r.hf)) / 1000 },
        { name: 'addedOil', value: (v, r) => (9.81 * (v.R * (1 + v.s) + v.z)) / 1000 },
        { name: 'leftOutReading', value: (v, r) => (9.81 * v.z) / 1000 },
      ],
    },
    {
      ask: 'Determine the head lost between A and B.',
      pick: 'hf', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gavePressureHead', value: (v, r) => r.hf + v.z },
        { name: 'gaveReading', value: (v, r) => v.R },
        { name: 'usedOilOnly', value: (v, r) => v.R * v.s },
        { name: 'usedMercuryForm', value: (v, r) => v.R * (1 / v.s - 1) },
        { name: 'subtractedRise', value: (v, r) => Math.abs(r.hf - v.z) },
      ],
    },
    {
      ask: 'The flow grows by {up}%, and the friction factor stays the same. Determine the new difference of the columns.',
      pick: 'R2', unit: 'mm', sig: 3,
      distractors: [
        { name: 'grewInProportion', value: (v, r) => v.R * (1 + v.up / 100) },
        { name: 'grewWithRoot', value: (v, r) => v.R * Math.sqrt(1 + v.up / 100) },
        { name: 'grewWithCube', value: (v, r) => v.R * (1 + v.up / 100) ** 3 },
        { name: 'keptReading', value: (v, r) => v.R },
        { name: 'includedTheRise', value: (v, r) => v.R * (1 + v.up / 100) ** 2 + v.z },
      ],
    },
  ],

  solution: (v, r) => [
    `Start at A, go up the water to the top of the column on its side, then down ${v.R} mm through the oil and down the other water column to B.`,
    `Let the water in the leg of B stand x above B. The top on the side of A is then x + ${v.R} + ${v.z} above A.`,
    `p<sub>A</sub> − 9.81(x + ${(v.R + v.z) / 1000}) + 9.81(${v.s})(${v.R / 1000}) + 9.81x = p<sub>B</sub>. The unknown x drops out.`,
    `p<sub>A</sub> − p<sub>B</sub> = 9.81[${v.R / 1000}(1 − ${v.s}) + ${v.z / 1000}] = ${say(r.dp)} kPa.`,
    `Energy from A to B with equal velocities: h<sub>L</sub> = (p<sub>A</sub> − p<sub>B</sub>)/γ − ${v.z / 1000} = ${v.R / 1000}(1 − ${v.s}) = ${g(r.hf / 1000)} m = ${say(r.hf)} mm. The reading alone gives the head lost.`,
    `The head lost, and with it the reading, goes with the square of the flow: ${v.R}(${1 + v.up / 100})² = ${say(r.R2)} mm.`,
  ],

  refs: ['Manometers: inverted U-tube; energy equation'],

  // Hand-solved: 0.25(0.2) = 0.05 m; 9.81(0.05 + 0.3) = 3.43; 250(1.44) = 360.
  reference_instance: { vars: { s: 0.8, R: 250, z: 300, up: 20 }, answers: ['3.43', '50.0', '360'] },

  status: 'verified',
  bank_version: null,
};
