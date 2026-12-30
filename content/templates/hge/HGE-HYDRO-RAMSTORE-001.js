// HGE-HYDRO-RAMSTORE-001 — loaded ram that stores pressure water: pressure, the same as a height of water, useful power.
// Situation. Original scenario and wording (ROADMAP §3).
import { ramStore } from '../../../js/models/ramStore.js';
import { figRamStore } from '../../../js/figures/layersAndCircles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-RAMSTORE-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.pressure-manometry',
  archetype: 'Loaded ram that stores pressure water: pressure, the same as a height of water, useful power',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 150, max: 400, step: 10, unit: 'mm' },
    W: { min: 80, max: 900, step: 10, unit: 'kN' },
    s: { min: 2, max: 6, step: 0.5, unit: 'm' },
    t: { min: 20, max: 90, step: 5, unit: 's' },
    E: { min: 50, max: 80, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'a pressure that steel pipes can carry', test: (v) => { let r; try { r = ramStore(v); } catch { return false; } return r.p >= 2500 && r.p <= 7000; } },
    { rule: 'a useful power', test: (v) => { let r; try { r = ramStore(v); } catch { return false; } return r.P >= 4; } },
  ],

  stem: 'The cranes of an old dock are driven by water under high pressure. The water is kept in an upright steel cylinder that is closed at the bottom. In it stands a ram with a diameter of {D} mm, which carries a heavy load on top. The load and the ram together weigh {W} kN. A tight seal closes the gap between the ram and the cylinder. The ram can sink {s} m and then pushes water through a pipe to the cranes. Neglect friction in the seal. The unit weight of water is 9.81 kN/m³.',

  figure: figRamStore,
  model: ramStore,
  live: null,

  items: [
    {
      ask: 'Determine the gauge pressure of the water below the ram.',
      pick: 'p', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'noQuarter', value: (v, r) => r.p / 4 },
        { name: 'noPi', value: (v, r) => v.W / (v.D / 1000) ** 2 },
        { name: 'noPiQuarter', value: (v, r) => (4 * v.W) / (v.D / 1000) ** 2 },
        { name: 'half', value: (v, r) => r.p / 2 },
        { name: 'circumference', value: (v, r) => v.W / ((Math.PI * v.D) / 1000) },
        { name: 'twice', value: (v, r) => 2 * r.p },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.p) >= 0.03 * r.p,
    },
    {
      ask: 'How high would a column of water have to be to give the same pressure?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'kiloPascal', value: (v, r) => r.p / 10 / 9.81 },
        { name: 'mercury', value: (v, r) => r.p / 9.81 / 13.6 },
        { name: 'noQuarter', value: (v, r) => r.h / 4 },
        { name: 'noPi', value: (v, r) => v.W / (v.D / 1000) ** 2 / 9.81 },
        { name: 'noPiQuarter', value: (v, r) => (4 * v.W) / (v.D / 1000) ** 2 / 9.81 },
        { name: 'twice', value: (v, r) => 2 * r.h },
        { name: 'half', value: (v, r) => r.h / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
    {
      ask: 'The ram sinks through its whole stroke in {t} s. The cranes turn {E}% of its energy into useful work. Determine their mean useful power.',
      pick: 'P', unit: 'kW', sig: 3,
      distractors: [
        { name: 'noLoss', value: (v, r) => r.J / v.t },
        { name: 'loss', value: (v, r) => (r.J * (100 - v.E)) / (100 * v.t) },
        { name: 'divided', value: (v, r) => (100 * r.J) / (v.E * v.t) },
        { name: 'half', value: (v, r) => r.P / 2 },
        { name: 'noStroke', value: (v, r) => (v.W * v.E) / (100 * v.t) },
        { name: 'twice', value: (v, r) => 2 * r.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Area of the ram: (π/4)(${v.D / 1000})² = ${g(v.W / r.p)} m². p = ${v.W}/${g(v.W / r.p)} = ${say(r.p)} kPa.`,
    `h = ${g(r.p)}/9.81 = ${say(r.h)} m. No tower could be that high, which is why a load is used instead.`,
    `Energy: ${v.W}(${v.s}) = ${g(r.J)} kJ. Power: ${v.E / 100}(${g(r.J)})/${v.t} = ${say(r.P)} kW. A small pump can lift the ram again slowly, while the cranes take the energy quickly.`,
  ],

  refs: ['Hydrostatics: pressure, energy of a loaded ram'],

  // Hand-solved: 200 mm, 200 kN, 5 m, 50 s, 80%: 6366; 649.0; 16.
  reference_instance: { vars: { D: 200, W: 200, s: 5, t: 50, E: 80 }, answers: ['6370', '649', '16.0'] },

  status: 'verified',
  bank_version: null,
};
