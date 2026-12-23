// HGE-FP-AIRTANK-001 — compressed air in a tank: density, mass, volume of free air used.
// Situation. Original scenario and wording (ROADMAP §3).
import { airTank } from '../../../js/models/airTank.js';
import { figAirTank } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FP-AIRTANK-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.density-weight',
  archetype: 'Compressed air in a tank: density, mass, volume of free air used',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    V: { min: 0.5, max: 4, step: 0.25, unit: 'm³' },
    p1: { min: 500, max: 1000, step: 50, unit: 'kPa' },
    p2: { min: 100, max: 400, step: 50, unit: 'kPa' },
    T: { min: 24, max: 36, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'at least 200 kPa is used', test: (v) => v.p1 - v.p2 >= 200 },
  ],

  stem: 'A steel tank with a volume of {V} m³ holds compressed air for the tools on a site. The gauge reads {p1} kPa and the air is at {T} °C. The tools then use air until the gauge reads {p2} kPa. By that time the air in the tank is again at {T} °C. Treat air as an ideal gas with R = 287 J/(kg·K). The pressure of the atmosphere is 101.3 kPa.',

  figure: figAirTank,
  model: airTank,
  live: null,

  items: [
    {
      ask: 'Determine the density of the air in the tank before any is used.',
      pick: 'rho', unit: 'kg/m³', sig: 3,
      distractors: [
        { name: 'usedGaugePressure', value: (v, r) => v.p1 / (0.287 * r.Tk) },
        { name: 'gaveDensityAfter', value: (v, r) => (v.p2 + 101.3) / (0.287 * r.Tk) },
        { name: 'subtractedAtmosphere', value: (v, r) => (v.p1 - 101.3) / (0.287 * r.Tk) },
        { name: 'usedFreeAir', value: (v, r) => 101.3 / (0.287 * r.Tk) },
        { name: 'gaveMassInTank', value: (v, r) => r.m1 },
      ],
    },
    {
      ask: 'Determine the mass of air that the tools use.',
      pick: 'out', unit: 'kg', sig: 3,
      distractors: [
        { name: 'gaveFirstMass', value: (v, r) => r.m1 },
        { name: 'gaveMassLeft', value: (v, r) => r.m1 - r.out },
        { name: 'subtractedAtmosphere', value: (v, r) => ((v.p1 - v.p2 - 101.3) * v.V) / (0.287 * r.Tk) },
        { name: 'addedAtmosphere', value: (v, r) => ((v.p1 - v.p2 + 101.3) * v.V) / (0.287 * r.Tk) },
        { name: 'gaveDensityChange', value: (v, r) => r.out / v.V },
      ],
    },
    {
      ask: 'What volume does the used air take at {T} °C and at the pressure of the atmosphere?',
      pick: 'free', unit: 'm³', sig: 3,
      distractors: [
        { name: 'countedAllAir', value: (v, r) => ((v.p1 + 101.3) * v.V) / 101.3 },
        { name: 'usedPressureRatio', value: (v, r) => (v.V * (v.p1 + 101.3)) / (v.p2 + 101.3) },
        { name: 'countedAirToAtmosphere', value: (v, r) => (v.p1 * v.V) / 101.3 },
        { name: 'subtractedTank', value: (v, r) => r.free - v.V },
        { name: 'addedTank', value: (v, r) => r.free + v.V },
      ],
    },
  ],

  solution: (v, r) => [
    `Absolute pressure: ${v.p1} + 101.3 = ${g(v.p1 + 101.3)} kPa. Absolute temperature: ${v.T} + 273 = ${r.Tk} K.`,
    `ρ = p/RT = ${g(v.p1 + 101.3)}/[0.287(${r.Tk})] = ${say(r.rho)} kg/m³.`,
    `At one temperature the mass in the tank goes with the pressure. Mass used: (${v.p1} − ${v.p2})(${v.V})/[0.287(${r.Tk})] = ${say(r.out)} kg. The pressure of the atmosphere cancels in the difference.`,
    `At 101.3 kPa: (${v.p1} − ${v.p2})(${v.V})/101.3 = ${say(r.free)} m³.`,
  ],

  refs: ['Ideal gas law with absolute pressure and temperature'],

  // Hand-solved: 801.3/86.1 = 9.31; 400(2)/86.1 = 9.29; 800/101.3 = 7.90.
  reference_instance: { vars: { V: 2, p1: 700, p2: 300, T: 27 }, answers: ['9.31', '9.29', '7.90'] },

  status: 'verified',
  bank_version: null,
};
