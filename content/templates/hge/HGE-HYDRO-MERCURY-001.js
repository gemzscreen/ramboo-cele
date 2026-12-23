// HGE-HYDRO-MERCURY-001 — open mercury U-tube on a water pipe: gauge pressure, absolute pressure, reading after a rise.
// Situation. Original scenario and wording (ROADMAP §3).
import { mercuryGauge } from '../../../js/models/mercuryGauge.js';
import { figMercury } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-MERCURY-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Open mercury U-tube on a water pipe: gauge pressure, absolute pressure, reading after a rise',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a: { min: 0.3, max: 1, step: 0.05, unit: 'm' },
    h: { min: 0.2, max: 0.6, step: 0.05, unit: 'm' },
    dp: { min: 10, max: 50, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'gauge pressure of 15 kPa or more', test: (v) => { let r; try { r = mercuryGauge(v); } catch { return false; } return r.p >= 15; } },
  ],

  stem: 'An open U-tube with mercury is fixed to a horizontal pipe that carries fresh water. The leg joined to the pipe is full of water down to the mercury, whose surface there is {a} m below the center of the pipe. In the leg open to the air, the mercury stands {h} m higher than in the other leg. Later, the pressure in the pipe rises by {dp} kPa. Both legs have the same bore. The specific gravity of mercury is 13.6, water weighs 9.81 kN/m³ and the air pressure is 101.3 kPa.',

  figure: figMercury,
  model: mercuryGauge,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure at the center of the pipe at first.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => 9.81 * 13.6 * v.h },
        { name: 'addedWater', value: (v, r) => 9.81 * (13.6 * v.h + v.a) },
        { name: 'usedWholeWaterLeg', value: (v, r) => 9.81 * (13.6 * v.h - v.a - v.h) },
        { name: 'usedMercuryLessWater', value: (v, r) => 9.81 * 12.6 * v.h },
      ],
    },
    {
      ask: 'Determine the absolute pressure at the center of the pipe at first.',
      pick: 'abs', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutWater', value: (v, r) => 9.81 * 13.6 * v.h + 101.3 },
        { name: 'addedWater', value: (v, r) => 9.81 * (13.6 * v.h + v.a) + 101.3 },
        { name: 'subtractedGauge', value: (v, r) => 101.3 - r.p },
        { name: 'gaveAirPressure', value: (v, r) => 101.3 },
        { name: 'gaveGauge', value: (v, r) => r.p },
      ],
      valid: (x) => x > 0,
    },
    {
      ask: 'Determine the difference of the mercury levels after the pressure rises.',
      pick: 'h2', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveTheChange', value: (v, r) => r.dh },
        { name: 'leftOutHalf', value: (v, r) => v.h + v.dp / (9.81 * 12.6) },
        { name: 'tookChangeAway', value: (v, r) => v.h - r.dh },
        { name: 'usedWaterColumn', value: (v, r) => v.h + v.dp / 9.81 },
        { name: 'usedTwiceTheChange', value: (v, r) => v.h + 2 * r.dh },
        { name: 'usedHalfTheChange', value: (v, r) => v.h + r.dh / 2 },
      ],
      valid: (x) => x > 0,
    },
  ],

  solution: (v, r) => [
    `Start in the open leg and go down ${v.h} m of mercury to the level of the lower mercury surface: 9.81(13.6)(${v.h}) = ${g(9.81*13.6*v.h)} kPa. Then go up ${v.a} m of water to the pipe: p = ${g(9.81*13.6*v.h)} − 9.81(${v.a}) = ${say(r.p)} kPa.`,
    `Absolute pressure: ${g(r.p)} + 101.3 = ${say(r.abs)} kPa.`,
    `If the difference of levels grows by x, the mercury in the leg to the pipe goes down by x/2 and the other goes up by x/2. So ${v.dp} = 9.81(13.6x − x/2) and x = ${v.dp}/[9.81(13.1)] = ${g(r.dh)} m.`,
    `New difference: ${v.h} + ${g(r.dh)} = ${say(r.h2)} m.`,
  ],

  refs: ['Hydrostatic pressure in a manometer: p changes by γh'],

  // Hand-solved: 9.81(4.76 − 0.6) = 40.81; + 101.3 = 142.1; 0.35 + 20/128.511 = 0.5056.
  reference_instance: { vars: { a: 0.6, h: 0.35, dp: 20 }, answers: ['40.8', '142', '0.506'] },

  status: 'verified',
  bank_version: null,
};
