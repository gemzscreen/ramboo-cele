// PSAD-RC-BEARINGWALL-001 — bearing wall by the simplified formula: strength with held ends, with free ends, largest height.
// Situation. Original scenario and wording (ROADMAP §3).
import { bearingWall } from '../../../js/models/bearingWall.js';
import { figBearingWall } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-BEARINGWALL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.slender-columns',
  archetype: 'Bearing wall by the simplified formula: strength with held ends, with free ends, largest height',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    h: { min: 150, max: 250, step: 10, unit: 'mm' },
    H: { min: 2.8, max: 5, step: 0.1, unit: 'm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    Pu: { min: 400, max: 1200, step: 10, unit: 'kN/m' },
  },
  constraints: [
    { rule: 'the wall is not thinner than H/25', test: (v) => v.H <= 0.025 * v.h && v.H >= 0.014 * v.h },
    { rule: 'a common concrete', test: (v) => [21, 24, 28, 35].includes(v.fc) },
    { rule: 'the load takes a clear part of the strength', test: (v) => { let r; try { r = bearingWall(v); } catch { return false; } return v.Pu >= 0.4 * r.P0 && v.Pu <= 0.75 * r.P0 && Math.abs(r.Hm - v.H) >= 0.05 * v.H; } },
  ],

  stem: 'A solid concrete wall is {h} mm thick and {H} m high between its supports. f′<sub>c</sub> = {fc} MPa. The load acts within the middle third of the thickness and is spread along the whole wall, and the wall is braced against moving sideways. For such a wall NSCP 2015 gives φP<sub>n</sub> = 0.55φf′<sub>c</sub>A<sub>g</sub>[1 − (kℓ<sub>c</sub>/32h)²] with φ = 0.65. Take k = 0.8 if an end is held against rotation, and k = 1.0 if both ends can rotate.',

  figure: figBearingWall,
  model: bearingWall,
  live: null,

  items: [
    {
      ask: 'Determine the design axial strength of 1 m of the wall if its lower end is held against rotation.',
      pick: 'P8', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noSlenderness', value: (v, r) => r.P0 },
        { name: 'leftOutPhi', value: (v, r) => r.P8 / 0.65 },
        { name: 'bothFree', value: (v, r) => r.P1 },
        { name: 'notSquared', value: (v, r) => r.P0 * (1 - (25 * v.H) / v.h) },
        { name: 'columnFactor', value: (v, r) => (r.P8 * 0.85) / 0.55 },
        { name: 'halfOnly', value: (v, r) => r.P8 / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P8) >= 0.03 * r.P8,
    },
    {
      ask: 'Determine this strength if both ends can rotate.',
      pick: 'P1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noSlenderness', value: (v, r) => r.P0 },
        { name: 'held', value: (v, r) => r.P8 },
        { name: 'leftOutPhi', value: (v, r) => r.P1 / 0.65 },
        { name: 'notSquared', value: (v, r) => r.P0 * (1 - (31.25 * v.H) / v.h) },
        { name: 'columnFactor', value: (v, r) => (r.P1 * 0.85) / 0.55 },
        { name: 'wrongScale', value: (v, r) => (0.8 * r.P8) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P1) >= 0.03 * r.P1,
    },
    {
      ask: 'The lower end is held against rotation, and the factored load is {Pu} kN for each meter of wall. By the formula alone, how high could the wall be?',
      pick: 'Hm', unit: 'm', sig: 3,
      distractors: [
        { name: 'kOne', value: (v, r) => 0.8 * r.Hm },
        { name: 'kInverted', value: (v, r) => 0.64 * r.Hm },
        { name: 'noRoot', value: (v, r) => (32 * v.h * (1 - v.Pu / r.P0)) / 800 },
        { name: 'usedShare', value: (v, r) => (32 * v.h * Math.sqrt(v.Pu / r.P0)) / 800 },
        { name: 'limit', value: (v, r) => 0.025 * v.h },
        { name: 'noShare', value: (v, r) => 0.04 * v.h },
        { name: 'leftOutPhi', value: (v, r) => (32 * v.h * Math.sqrt(1 - (0.65 * v.Pu) / r.P0)) / 800 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Hm) >= 0.03 * r.Hm,
    },
  ],

  solution: (v, r) => [
    `0.55φf′<sub>c</sub>A<sub>g</sub> = 0.55(0.65)(${v.fc})(${v.h})(1000)/1000 = ${g(r.P0)} kN. kℓ<sub>c</sub>/32h = 0.8(${g(1000 * v.H)})/[32(${v.h})] = ${g((25 * v.H) / v.h)}. φP<sub>n</sub> = ${g(r.P0)}(1 − ${g((25 * v.H) / v.h)}²) = ${say(r.P8)} kN.`,
    `With k = 1.0 the ratio is ${g((31.25 * v.H) / v.h)}, and φP<sub>n</sub> = ${g(r.P0)}(1 − ${g((31.25 * v.H) / v.h)}²) = ${say(r.P1)} kN.`,
    `Set the strength equal to the load: 1 − (0.8ℓ<sub>c</sub>/32h)² = ${v.Pu}/${g(r.P0)} = ${g(v.Pu / r.P0)}. So ℓ<sub>c</sub> = [32(${v.h})/0.8]√(1 − ${g(v.Pu / r.P0)})/1000 = ${say(r.Hm)} m. If the wall is longer than it is high, the code also limits its height to 25 times its thickness, here ${g(0.025 * v.h)} m.`,
  ],

  refs: ['NSCP 2015, Section 411.5.3: simplified design method for walls'],

  // Hand-solved: 0.3575(28)(200) = 2002 kN; ratio 0.45: 1596.6; ratio 0.5625: 1368.6; 1000 kN: 8 sqrt(1 - 0.4995) = 5.6596.
  reference_instance: { vars: { h: 200, H: 3.6, fc: 28, Pu: 1000 }, answers: ['1600', '1370', '5.66'] },

  status: 'verified',
  bank_version: null,
};
