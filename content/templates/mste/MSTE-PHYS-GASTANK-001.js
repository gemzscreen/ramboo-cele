// MSTE-PHYS-GASTANK-001 — closed air tank that warms in the sun: new gauge pressure.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { gasTank } from '../../../js/models/gasTank.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-GASTANK-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.heat',
  archetype: 'Closed air tank that warms in the sun: new gauge pressure',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    p: { min: 150, max: 340, step: 5, unit: 'kPa' },
    T1: { min: 18, max: 28, step: 1, unit: '°C' },
    T2: { min: 52, max: 75, step: 1, unit: '°C' },
    a: { min: 101.3, max: 101.3, step: 0.1, unit: 'kPa' },
  },
  constraints: [
    { rule: 'it gets warmer by 30° or more', test: (v) => v.T2 - v.T1 >= 30 },
    { rule: 'absolute pressure matters', test: (v) => { let r; try { r = gasTank(v); } catch { return false; } return (r.p2 - (v.p * (v.T2 + 273)) / (v.T1 + 273)) / r.p2 <= -0.03 || (r.p2 - (v.p * (v.T2 + 273)) / (v.T1 + 273)) / r.p2 >= 0.03; } },
  ],

  stem: 'A steel air tank is filled in the morning and shut. At {T1} °C its gauge shows {p} kPa. In the afternoon sun the air inside is at {T2} °C. The tank does not leak and its volume stays the same. The air outside has a pressure of {a} kPa.',

  figure: null,
  model: gasTank,
  live: null,

  items: [
    {
      ask: 'What does the gauge show in the afternoon?',
      pick: 'p2', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'usedGaugePressure', value: (v, r) => (v.p * (v.T2 + 273)) / (v.T1 + 273) },
        { name: 'usedCelsius', value: (v, r) => (v.p * v.T2) / v.T1 },
        { name: 'gaveAbsolutePressure', value: (v, r) => r.abs2 },
        { name: 'invertedTemperatures', value: (v, r) => (r.abs1 * (v.T1 + 273)) / (v.T2 + 273) - v.a },
        { name: 'keptPressure', value: (v, r) => v.p },
        { name: 'subtractedAirTwice', value: (v, r) => r.abs2 - 2 * v.a },
      ],
    },
  ],

  solution: (v, r) => [
    `Absolute pressure in the morning: ${v.p} + ${v.a} = ${g(r.abs1)} kPa. Absolute temperatures: ${v.T1 + 273} K and ${v.T2 + 273} K.`,
    `With the same volume, pressure grows with absolute temperature: ${g(r.abs1)}(${v.T2 + 273}/${v.T1 + 273}) = ${g(r.abs2)} kPa.`,
    `Gauge: ${g(r.abs2)} − ${v.a} = ${say(r.p2)} kPa.`,
  ],

  refs: ['Physics: gas law at constant volume, gauge and absolute pressure'],

  // Hand-solved: 301.3(330/300) − 101.3 = 230.
  reference_instance: { vars: { p: 200, T1: 27, T2: 57, a: 101.3 }, answers: ['230'] },

  status: 'verified',
  bank_version: null,
};
