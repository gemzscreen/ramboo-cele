// MSTE-SAFE-HEAT-001 — work in the heat: minutes of work allowed in each hour.
// Single item. Original scenario and wording (ROADMAP §3).
import { heatShift } from '../../../js/models/heatShift.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-HEAT-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Work in the heat: minutes of work allowed in each hour',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    w: { min: 27, max: 30, step: 0.5, unit: '°C' },
    g: { min: 38, max: 48, step: 1, unit: '°C' },
    a: { min: 32, max: 36, step: 1, unit: '°C' },
    R: { min: 22, max: 26, step: 0.5, unit: '°C' },
    L: { min: 28, max: 30, step: 0.5, unit: '°C' },
  },
  constraints: [
    { rule: 'the work takes 15 to 52 minutes of the hour', test: (v) => { let r; try { r = heatShift(v); } catch { return false; } return r.t >= 15 && r.t <= 52; } },
  ],

  stem: 'Workers place reinforcing bars in the sun. The natural wet bulb temperature is {w} °C, the globe temperature is {g} °C and the air temperature is {a} °C. In the sun, the wet bulb globe temperature (WBGT) is 0.7 of the first plus 0.2 of the second plus 0.1 of the third. In the air-conditioned rest room it is {R} °C. The safety plan limits the mean WBGT of each hour to {L} °C.',

  figure: null,
  model: heatShift,
  live: null,

  items: [
    {
      ask: 'How many minutes of each hour may the workers spend working?',
      pick: 't', unit: 'min', sig: 3,
      distractors: [
        { name: 'gaveRest', value: (v, r) => 60 - r.t },
        { name: 'usedAirTemperature', value: (v, r) => (60 * (v.L - v.R)) / (v.a - v.R) },
        { name: 'dividedByLimit', value: (v, r) => (60 * v.L) / r.B },
        { name: 'usedGlobe', value: (v, r) => (60 * (v.L - v.R)) / (v.g - v.R) },
        { name: 'usedIndoorFormula', value: (v, r) => (60 * (v.L - v.R)) / (0.7 * v.w + 0.3 * v.g - v.R) },
        { name: 'dividedRestByWork', value: (v, r) => (60 * v.R) / r.B },
        { name: 'comparedExcess', value: (v, r) => (60 * (v.L - v.R)) / (r.B - v.L) },
        { name: 'usedWetBulb', value: (v, r) => (60 * (v.L - v.R)) / (v.w - v.R) },
      ],
      valid: (x, v, r) => x > 0 && x < 60 && Math.abs(x - r.t) >= 0.05 * r.t,
    },
  ],

  solution: (v, r) => [
    `At the work: WBGT = 0.7(${v.w}) + 0.2(${v.g}) + 0.1(${v.a}) = ${g(r.B)} °C.`,
    `With t minutes of work and 60 − t of rest: ${g(r.B)}t + ${v.R}(60 − t) = 60(${v.L}).`,
    `t = 60(${v.L} − ${v.R})/(${g(r.B)} − ${v.R}) = ${say(r.t)} minutes.`,
  ],

  refs: ['Occupational health: heat stress and the WBGT index'],

  // Hand-solved: 60(2.5)/4 = 37.5.
  reference_instance: { vars: { w: 28, g: 40, a: 34, R: 27, L: 29.5 }, answers: ['37.5'] },

  status: 'verified',
  bank_version: null,
};
