// HGE-FP-MOUNTAIN-001 — pump station on a mountain: air pressure, density of the air, highest suction lift.
// Situation. Original scenario and wording (ROADMAP §3).
import { mountainPump } from '../../../js/models/mountainPump.js';
import { figMountainPump } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-MOUNTAIN-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.density-weight',
  archetype: 'Pump station on a mountain: air pressure, density of the air, highest suction lift',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 700, max: 2900, step: 50, unit: 'm' },
    T: { min: 8, max: 24, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'a cooler place when higher', test: (v) => v.T <= 30 - 0.006 * v.H && v.T >= 18 - 0.006 * v.H },
  ],

  stem: 'A pump station for a mountain town stands at a height H = {H} m above sea level. The air pressure at sea level is p₀ = 101.325 kPa. Take the temperature of the air as {T}°C at all heights, so that p = p₀e<sup>−gH/(RT)</sup>, with R = 287 J/(kg·K) and T in kelvin. The well water is at 10°C. Its vapor pressure is 1.23 kPa, and it weighs 9.80 kN/m³.',

  figure: figMountainPump,
  model: mountainPump,
  live: null,

  items: [
    {
      ask: 'Determine the air pressure at the station.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'evenDensity', value: (v, r) => 101.325 * (1 - r.x) },
        { name: 'lostPressure', value: (v, r) => 101.325 - r.p },
        { name: 'divided', value: (v, r) => 101.325 / (1 + r.x) },
        { name: 'seaLevelDensity', value: (v, r) => 101.325 - (1.225 * 9.81 * v.H) / 1000 },
        { name: 'powerOfTen', value: (v, r) => 101.325 * 10 ** -r.x },
        { name: 'signTurned', value: (v, r) => 101.325 * Math.exp(r.x) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.015 * r.p,
    },
    {
      ask: 'Determine the density of the air there.',
      pick: 'rho', unit: 'kg/m³', sig: 3,
      distractors: [
        { name: 'seaPressure', value: (v, r) => 101325 / (287 * r.K) },
        { name: 'atZeroDegrees', value: (v, r) => (1000 * r.p) / (287 * 273.15) },
        { name: 'standardAir', value: (v, r) => 1.225 },
        { name: 'lostPressure', value: (v, r) => (1000 * (101.325 - r.p)) / (287 * r.K) },
        { name: 'ratioSquared', value: (v, r) => (1000 * r.p * r.p) / (101.325 * 287 * r.K) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.rho) >= 0.02 * r.rho,
    },
    {
      ask: 'What is the greatest height above the well water at which a pump can stand and still draw it, without any losses?',
      pick: 'hs', unit: 'm', sig: 3,
      distractors: [
        { name: 'seaLevel', value: (v, r) => (101.325 - 1.23) / 9.80 },
        { name: 'addedVapor', value: (v, r) => (r.p + 1.23) / 9.80 },
        { name: 'lostPressure', value: (v, r) => (101.325 - r.p) / 9.80 },
        { name: 'ratioTwice', value: (v, r) => ((101.325 - 1.23) / 9.80) * (r.p / 101.325) ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.hs) >= 0.02 * r.hs,
    },
  ],

  solution: (v, r) => [
    `T = ${v.T} + 273.15 = ${g(r.K)} K. gH/(RT) = 9.81(${v.H})/[287(${g(r.K)})] = ${g(r.x)}. p = 101.325e<sup>−${g(r.x)}</sup> = ${say(r.p)} kPa.`,
    `ρ = p/(RT) = ${g(1000 * r.p)}/[287(${g(r.K)})] = ${say(r.rho)} kg/m³.`,
    `The air pushes the water up the pipe, and the pressure at the pump cannot fall below the vapor pressure: h = (${g(r.p)} − 1.23)/9.80 = ${say(r.hs)} m. At sea level it is ${g((101.325 - 1.23) / 9.80)} m. Real pumps reach much less, because of the losses and the pressure they need at the inlet.`,
  ],

  refs: ['Fluid properties: gas law, vapor pressure; hydrostatics of the atmosphere'],

  // Hand-solved: 1500 m, 18 C: 14 715/(287 x 291.15) = 0.176102; e^-0.1761 = 0.838533: 84.964; 1.01682; 83.734/9.80.
  reference_instance: { vars: { H: 1500, T: 18 }, answers: ['85.0', '1.02', '8.54'] },

  status: 'verified',
  bank_version: null,
};
