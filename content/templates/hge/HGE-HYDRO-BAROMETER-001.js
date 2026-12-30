// HGE-HYDRO-BAROMETER-001 — barometer at the foot and top of a mountain: height, pressure at the top, reading of a closed tank.
// Situation. Original scenario and wording (ROADMAP §3).
import { barometerClimb } from '../../../js/models/barometerClimb.js';
import { figBarometerHill } from '../../../js/figures/bulkheadsAndCells.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-BAROMETER-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Barometer at the foot and top of a mountain: height, pressure at the top, reading of a closed tank',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h1: { min: 740, max: 765, step: 1, unit: 'mm' },
    h2: { min: 580, max: 700, step: 1, unit: 'mm' },
    d: { min: 1.05, max: 1.2, step: 0.01, unit: 'kg/m³' },
    G: { min: 40, max: 250, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'a mountain, not a hill', test: (v) => v.h1 - v.h2 >= 60 },
    { rule: 'the air is between 15 and 25 °C', test: (v) => Math.abs((0.133416 * (v.h1 + v.h2)) / 2 / v.d / 0.287 - 293) <= 5 },
  ],

  stem: 'Surveyors carry a mercury barometer up a mountain. It reads {h1} mm at the foot and {h2} mm at the top. The mean density of the air between them is {d} kg/m³, and mercury has a specific gravity of 13.6. They also bring a closed steel air tank. Its gauge reads {G} kPa at the foot. The temperature and the volume of the tank do not change.',

  figure: figBarometerHill,
  model: barometerClimb,
  live: null,

  items: [
    {
      ask: 'How high is the top above the foot?',
      pick: 'z', unit: 'm', sig: 3,
      distractors: [
        { name: 'water', value: (v, r) => r.z / 13.6 },
        { name: 'airStandard', value: (v, r) => (13600 * (v.h1 - v.h2)) / 1225 },
        { name: 'meanReading', value: (v, r) => (13600 * (v.h1 + v.h2)) / 2000 / v.d / 10 },
        { name: 'gravityTwice', value: (v, r) => r.z / 1.4 },
        { name: 'densityLeftOut', value: (v, r) => 13.6 * (v.h1 - v.h2) },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.z },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.z) >= 0.03 * r.z,
    },
    {
      ask: 'Determine the absolute atmospheric pressure on the top of the mountain.',
      pick: 'p2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'foot', value: (v, r) => r.p1 },
        { name: 'difference', value: (v, r) => r.p1 - r.p2 },
        { name: 'standard', value: (v, r) => 101.325 },
        { name: 'added', value: (v, r) => r.p1 + (r.p1 - r.p2) },
        { name: 'mean', value: (v, r) => (r.p1 + r.p2) / 2 },
        { name: 'standardShare', value: (v, r) => 101.325 - 2 * (r.p1 - r.p2) },
        { name: 'noGravity', value: (v, r) => 0.136 * v.h2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p2) >= 0.03 * r.p2,
    },
    {
      ask: 'What does the gauge of the tank read at the top?',
      pick: 'G2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'same', value: (v, r) => v.G },
        { name: 'subtracted', value: (v, r) => v.G - (r.p1 - r.p2) },
        { name: 'absolute', value: (v, r) => v.G + r.p1 },
        { name: 'topAdded', value: (v, r) => v.G + r.p2 },
        { name: 'share', value: (v, r) => (v.G * v.h2) / v.h1 },
        { name: 'shareTurned', value: (v, r) => (v.G * v.h1) / v.h2 },
        { name: 'twice', value: (v, r) => v.G + 2 * (r.p1 - r.p2) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.G2) >= 0.03 * r.G2,
    },
  ],

  solution: (v, r) => [
    `The air between the two places weighs as much as ${g(v.h1 - v.h2)} mm of mercury: ${v.d}z = 13 600(${g((v.h1 - v.h2) / 1000)}), so z = ${say(r.z)} m.`,
    `p = 13.6(9.81)(${g(v.h2 / 1000)}) = ${say(r.p2)} kPa.`,
    `The absolute pressure in the tank stays the same: ${v.G} + 13.6(9.81)(${g(v.h1 / 1000)}) = ${g(v.G + r.p1)} kPa. A gauge shows the difference to the air around it, which is now lower: ${g(v.G + r.p1)} − ${g(r.p2)} = ${say(r.G2)} kPa. The tank did not gain any air.`,
  ],

  refs: ['Hydrostatics: barometer, absolute and gauge pressure'],

  // Hand-solved: 760 and 640 mm, 1.1, 80 kPa: 1632/1.1 = 1483.64; 85.3862; 80 + 16.0099 = 96.0099.
  reference_instance: { vars: { h1: 760, h2: 640, d: 1.1, G: 80 }, answers: ['1480', '85.4', '96.0'] },

  status: 'verified',
  bank_version: null,
};
