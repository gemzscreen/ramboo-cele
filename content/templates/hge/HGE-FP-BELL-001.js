// HGE-FP-BELL-001 — diving bell open below: rise of the water inside, air pressure, air needed to clear it.
// Situation. Original scenario and wording (ROADMAP §3).
import { divingBell } from '../../../js/models/divingBell.js';
import { figDivingBell } from '../../../js/figures/bellsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-BELL-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.compressibility',
  archetype: 'Diving bell open below: rise of the water inside, air pressure, air needed to clear it',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 1.8, max: 3.5, step: 0.1, unit: 'm' },
    d: { min: 5, max: 25, step: 0.5, unit: 'm' },
    A: { min: 2, max: 9, step: 0.5, unit: 'm²' },
  },
  constraints: [
    { rule: 'some air height is left', test: (v) => { let r; try { r = divingBell(v); } catch { return false; } return v.H - r.x >= 0.5; } },
  ],

  stem: 'A diving bell with vertical walls is closed on top and open below. It is {H} m high inside and its plan area is {A} m². At the surface it is full of air at the atmospheric pressure of 101.3 kPa. It is then lowered into the sea until its lower rim is {d} m below the surface. No air escapes and the temperature of the air stays the same. Seawater weighs 10.05 kN/m³.',

  figure: figDivingBell,
  model: divingBell,
  live: null,

  items: [
    {
      ask: 'How high does the water rise inside the bell, measured from the lower rim?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedDepthOfRim', value: (v, r) => (v.H * 10.05 * v.d) / (101.3 + 10.05 * v.d) },
        { name: 'usedDepthOfTop', value: (v, r) => (v.H * 10.05 * (v.d - v.H)) / (101.3 + 10.05 * (v.d - v.H)) },
        { name: 'gaveAirHeight', value: (v, r) => v.H - r.x },
        { name: 'usedGaugePressure', value: (v, r) => (v.H * 101.3) / (10.05 * v.d) },
        { name: 'tookHalf', value: (v, r) => v.H / 2 },
        { name: 'usedPressureRatioTwice', value: (v, r) => r.x ** 2 / v.H },
      ],
      valid: (x, v) => x > 0.05 && x < v.H,
    },
    {
      ask: 'Determine the absolute pressure of the air in the bell.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedDepthOfRim', value: (v, r) => r.full },
        { name: 'usedDepthOfTop', value: (v, r) => 101.3 + 10.05 * (v.d - v.H) },
        { name: 'gaveGauge', value: (v, r) => r.p - 101.3 },
        { name: 'usedFreshWater', value: (v, r) => 101.3 + 9.81 * (v.d - r.x) },
        { name: 'addedRise', value: (v, r) => 101.3 + 10.05 * (v.d + r.x) },
        { name: 'dividedByRise', value: (v, r) => (101.3 * v.H) / r.x },
      ],
      valid: (x) => x > 20,
    },
    {
      ask: 'How much air, measured at 101.3 kPa and the same temperature, must be pumped in to bring the water down to the lower rim?',
      pick: 'V', unit: 'm³', sig: 3,
      distractors: [
        { name: 'gaveSpaceOnly', value: (v, r) => v.A * r.x },
        { name: 'usedAbsolutePressure', value: (v, r) => (v.A * v.H * r.full) / 101.3 },
        { name: 'usedPressureNow', value: (v, r) => (v.A * r.x * r.p) / 101.3 },
        { name: 'usedSpaceAtFullPressure', value: (v, r) => (v.A * r.x * r.full) / 101.3 },
        { name: 'gaveBellVolume', value: (v, r) => v.A * v.H },
        { name: 'usedAirPressureNow', value: (v, r) => (v.A * v.H * (r.p - 101.3)) / 101.3 },
        { name: 'usedDepthOfTop', value: (v, r) => (v.A * v.H * 10.05 * (v.d - v.H)) / 101.3 },
      ],
      valid: (x) => x > 0.3,
    },
  ],

  solution: (v, r) => [
    `Let the water rise x. The air then fills ${v.H} − x of the height, and its surface is ${v.d} − x below the sea surface.`,
    `At constant temperature pV stays the same: [101.3 + 10.05(${v.d} − x)](${v.H} − x) = 101.3(${v.H}).`,
    `This gives 10.05x² − ${g(101.3 + 10.05 * (v.d + v.H))}x + ${g(10.05 * v.d * v.H)} = 0, and the root below ${v.H} is x = ${say(r.x)} m.`,
    `p = 101.3 + 10.05(${v.d} − ${g(r.x)}) = ${say(r.p)} kPa.`,
    `With the water at the rim the air is at 101.3 + 10.05(${v.d}) = ${g(r.full)} kPa and fills the whole bell, ${g(v.A * v.H)} m³.`,
    `Measured at 101.3 kPa that is ${g(v.A * v.H)}(${g(r.full)})/101.3 = ${g((v.A * v.H * r.full) / 101.3)} m³. The bell already has ${g(v.A * v.H)} m³, so add ${say(r.V)} m³.`,
  ],

  refs: ['Fluid mechanics: Boyle’s law with hydrostatic pressure'],

  // Hand-solved: 10.05x² − 226.925x + 251.25 = 0, x = 1.17; 101.3 + 10.05(8.8324) = 190; 10(100.5)/101.3 = 9.92.
  reference_instance: { vars: { H: 2.5, d: 10, A: 4 }, answers: ['1.17', '190', '9.92'] },

  status: 'verified',
  bank_version: null,
};
