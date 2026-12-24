// MSTE-TRANS-RUNWAY-001 — runway: length for elevation, temperature and slope.
// Single item. Original scenario and wording (ROADMAP §3).
import { runwayLength } from '../../../js/models/runwayLength.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-RUNWAY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.transport-planning',
  archetype: 'Runway: length for elevation, temperature and slope',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L0: { min: 1200, max: 2600, step: 50, unit: 'm' },
    h: { min: 100, max: 700, step: 50, unit: 'm' },
    T: { min: 26, max: 32, step: 0.5, unit: '°C' },
    S: { min: 0.3, max: 0.9, step: 0.1, unit: '%' },
  },
  constraints: [
    { rule: 'elevation and temperature together add at most 35%', test: (v) => { let r; try { r = runwayLength(v); } catch { return false; } return r.L2 <= 1.35 * v.L0; } },
    { rule: 'the temperature fits the elevation', test: (v) => v.T <= 32 - v.h / 200 },
  ],

  stem: 'An airplane needs a runway of {L0} m at sea level in the standard atmosphere on level ground. The new airport lies {h} m above sea level, its reference temperature is {T}°C, and the runway has an effective slope of {S}%. Correct the length step by step, each time from the last result: 7% for each 300 m of elevation, then 1% for each degree above the standard temperature of the site, then 10% for each 1% of slope. The standard temperature is 15°C at sea level and falls by 6.5°C for each 1000 m.',

  figure: null,
  model: runwayLength,
  live: null,

  items: [
    {
      ask: 'What runway length is needed?',
      pick: 'L3', unit: 'm', sig: 3,
      distractors: [
        { name: 'seaLevelTemperature', value: (v, r) => r.L1 * (1 + 0.01 * (v.T - 15)) * (1 + 0.1 * v.S) },
        { name: 'leftOutElevation', value: (v, r) => (r.L3 * v.L0) / r.L1 },
        { name: 'leftOutTemperature', value: (v, r) => r.L1 * (1 + 0.1 * v.S) },
        { name: 'leftOutSlope', value: (v, r) => r.L2 },
        { name: 'addedParts', value: (v, r) => v.L0 * (1 + (0.07 * v.h) / 300 + 0.01 * (v.T - r.Ts) + 0.1 * v.S) },
        { name: 'wholeTemperature', value: (v, r) => r.L1 * (1 + 0.01 * v.T) * (1 + 0.1 * v.S) },
        { name: 'risingTemperature', value: (v, r) => r.L1 * (1 + 0.01 * (v.T - 15 - 0.0065 * v.h)) * (1 + 0.1 * v.S) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L3) >= 0.015 * r.L3,
    },
  ],

  solution: (v, r) => [
    `Elevation: ${v.L0}[1 + 0.07(${v.h}/300)] = ${g(r.L1)} m.`,
    `Standard temperature at the site: 15 − 0.0065(${v.h}) = ${g(r.Ts)}°C. The reference is ${g(v.T - r.Ts)} degrees higher: ${g(r.L1)}(1 + ${g(0.01 * (v.T - r.Ts))}) = ${g(r.L2)} m.`,
    `Slope: ${g(r.L2)}[1 + 0.10(${v.S})] = ${say(r.L3)} m. Thin, warm air gives less lift and less engine power, so the airplane needs a longer run. If the first two corrections add more than 35%, the ICAO manual asks for a special study.`,
  ],

  refs: ['Transportation: airport runway length'],

  // Hand-solved: 2280, 2665.32, 2798.59.
  reference_instance: { vars: { L0: 2000, h: 600, T: 28, S: 0.5 }, answers: ['2800'] },

  status: 'verified',
  bank_version: null,
};
