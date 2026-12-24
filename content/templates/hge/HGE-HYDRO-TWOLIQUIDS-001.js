// HGE-HYDRO-TWOLIQUIDS-001 — tank wall with oil over water: force of the oil, total force, its depth.
// Situation. Original scenario and wording (ROADMAP §3).
import { oilOverWaterWall } from '../../../js/models/oilOverWaterWall.js';
import { figOilOverWaterWall } from '../../../js/figures/sluicesAndLakes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TWOLIQUIDS-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Tank wall with oil over water: force of the oil, total force, its depth',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 0.8, max: 2, step: 0.1, unit: 'm' },
    s: { min: 0.75, max: 0.9, step: 0.01, unit: '' },
    c: { min: 1, max: 3, step: 0.1, unit: 'm' },
    b: { min: 2, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'An open rectangular tank holds {a} m of oil with a specific gravity of {s} on top of {c} m of water. One of its upright walls is {b} m long. Take water at 9.81 kN/m³.',

  figure: figOilOverWaterWall,
  model: oilOverWaterWall,
  live: null,

  items: [
    {
      ask: 'Determine the force of the oil on this wall.',
      pick: 'F1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.F1 },
        { name: 'usedWater', value: (v, r) => r.F1 / v.s },
        { name: 'leftOutLength', value: (v, r) => r.F1 / v.b },
        { name: 'usedWholeDepth', value: (v, r) => (9.81 * v.s * (v.a + v.c) ** 2 * v.b) / 2 },
        { name: 'gaveOilOnWaterPart', value: (v, r) => r.F2 },
        { name: 'usedThird', value: (v, r) => (2 * r.F1) / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F1) >= 0.05 * Math.abs(r.F1),
    },
    {
      ask: 'Determine the total force of the two liquids on this wall.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutOilPressure', value: (v, r) => r.F1 + r.F3 },
        { name: 'usedWaterOnly', value: (v, r) => (9.81 * (v.a + v.c) ** 2 * v.b) / 2 },
        { name: 'usedOilOnly', value: (v, r) => (9.81 * v.s * (v.a + v.c) ** 2 * v.b) / 2 },
        { name: 'usedBottomPressure', value: (v, r) => r.pb * (v.a + v.c) * v.b },
        { name: 'usedMeanOfBottom', value: (v, r) => (r.pb * (v.a + v.c) * v.b) / 2 },
        { name: 'leftOutOil', value: (v, r) => r.F2 + r.F3 },
        { name: 'gaveWaterPart', value: (v, r) => r.F3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.025 * r.F,
    },
    {
      ask: 'How far below the surface of the oil does the total force act?',
      pick: 'y', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedTwoThirds', value: (v, r) => (2 * (v.a + v.c)) / 3 },
        { name: 'usedMiddle', value: (v, r) => (v.a + v.c) / 2 },
        { name: 'gaveHeightAboveBottom', value: (v, r) => v.a + v.c - r.y },
        { name: 'leftOutOilOnWaterPart', value: (v, r) => ((r.F1 * 2 * v.a) / 3 + r.F3 * (v.a + (2 * v.c) / 3)) / (r.F1 + r.F3) },
        { name: 'gaveWaterTriangle', value: (v, r) => v.a + (2 * v.c) / 3 },
        { name: 'usedMiddleOfWater', value: (v, r) => v.a + v.c / 2 },
        { name: 'usedThreeQuarters', value: (v, r) => 0.75 * (v.a + v.c) },
      ],
      valid: (x, v, r) => x >= 0.45 * (v.a + v.c) && Math.abs(x - r.y) >= 0.015 * r.y,
    },
  ],

  solution: (v, r) => [
    `Pressure below the oil: 9.81(${v.s})(${v.a}) = ${g(r.p)} kPa. Force of the oil: ½(${g(r.p)})(${v.a})(${v.b}) = ${say(r.F1)} kN.`,
    `Along the water the pressure grows from ${g(r.p)} to ${g(r.p)} + 9.81(${v.c}) = ${g(r.pb)} kPa. Split it: a rectangle of ${g(r.p)}(${v.c})(${v.b}) = ${g(r.F2)} kN and a triangle of ½(9.81 × ${v.c})(${v.c})(${v.b}) = ${g(r.F3)} kN. The total force is ${g(r.F1)} + ${g(r.F2)} + ${g(r.F3)} = ${say(r.F)} kN.`,
    `The three parts act ${g((2 * v.a) / 3)}, ${g(v.a + v.c / 2)} and ${g(v.a + (2 * v.c) / 3)} m below the surface. y = [${g(r.F1)}(${g((2 * v.a) / 3)}) + ${g(r.F2)}(${g(v.a + v.c / 2)}) + ${g(r.F3)}(${g(v.a + (2 * v.c) / 3)})]/${g(r.F)} = ${say(r.y)} m.`,
  ],

  refs: ['Hydrostatics: pressure of layered liquids on a plane surface'],

  // Hand-solved: 26.487; + 70.632 + 58.86 = 155.98; 369.84/155.98 = 2.37.
  reference_instance: { vars: { a: 1.5, s: 0.8, c: 2, b: 3 }, answers: ['26.5', '156', '2.37'] },

  status: 'verified',
  bank_version: null,
};
