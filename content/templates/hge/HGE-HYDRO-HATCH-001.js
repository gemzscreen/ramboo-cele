// HGE-HYDRO-HATCH-001 — hatch in a closed tank with compressed air: force, center of pressure, force on the latch.
// Situation. Original scenario and wording (ROADMAP §3).
import { hatchUnderAir } from '../../../js/models/hatchUnderAir.js';
import { figHatchUnderAir } from '../../../js/figures/hatchesAndFills.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-HATCH-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Hatch in a closed tank with compressed air: force, center of pressure, force on the latch',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    p: { min: 20, max: 80, step: 5, unit: 'kPa' },
    d: { min: 1, max: 3, step: 0.25, unit: 'm' },
    b: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    h: { min: 0.8, max: 1.8, step: 0.1, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A closed tank holds water under compressed air with a gauge pressure of {p} kPa. A rectangular hatch in its vertical side is {b} m wide and {h} m high, and its top edge is {d} m below the water surface. The hatch is hinged along its top edge and is held shut by a latch at its bottom edge. Outside is the atmosphere. Water weighs 9.81 kN/m³.',

  figure: figHatchUnderAir,
  model: hatchUnderAir,
  live: null,

  items: [
    {
      ask: 'Determine the total force on the hatch.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutAir', value: (v, r) => (r.q - v.p) * v.b * v.h },
        { name: 'usedDepthOfTop', value: (v, r) => (v.p + 9.81 * v.d) * v.b * v.h },
        { name: 'usedDepthOfBottom', value: (v, r) => (v.p + 9.81 * (v.d + v.h)) * v.b * v.h },
        { name: 'usedAirOnly', value: (v, r) => v.p * v.b * v.h },
        { name: 'addedAtmosphere', value: (v, r) => (r.q + 101.3) * v.b * v.h },
        { name: 'countedAirTwice', value: (v, r) => (r.q + v.p) * v.b * v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * Math.abs(r.F),
    },
    {
      ask: 'How far below the center of the hatch does this force act?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutAir', value: (v, r) => (1000 * v.h * v.h) / (12 * (v.d + v.h / 2)) },
        { name: 'usedDepthOfTop', value: (v, r) => (9810 * v.h * v.h) / (12 * (v.p + 9.81 * v.d)) },
        { name: 'tookOneSixth', value: (v, r) => (1000 * v.h) / 6 },
        { name: 'usedSixInsteadOfTwelve', value: (v, r) => 2 * r.e },
        { name: 'usedAirOnly', value: (v, r) => (9810 * v.h * v.h) / (12 * v.p) },
        { name: 'usedInertiaAboutEdge', value: (v, r) => 4 * r.e },
        { name: 'addedAtmosphere', value: (v, r) => (9810 * v.h * v.h) / (12 * (r.q + 101.3)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.05 * Math.abs(r.e),
    },
    {
      ask: 'Determine the horizontal force on the latch.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutAir', value: (v, r) => ((r.q - v.p) * v.b * v.h) / 2 + (9.81 * v.b * v.h * v.h) / 12 },
        { name: 'tookOneThird', value: (v, r) => r.F / 3 },
        { name: 'tookTwoThirds', value: (v, r) => (2 * r.F) / 3 },
        { name: 'gaveWholeForce', value: (v, r) => r.F },
        { name: 'addedAtmosphere', value: (v, r) => ((r.q + 101.3) * v.b * v.h) / 2 },
        { name: 'usedDepthOfTop', value: (v, r) => ((v.p + 9.81 * v.d) * v.b * v.h) / 2 - (9.81 * v.b * v.h * v.h) / 12 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.05 * Math.abs(r.P),
    },
  ],

  solution: (v, r) => [
    `Pressure at the center: ${v.p} + 9.81(${v.d} + ${g(v.h / 2)}) = ${g(r.q)} kPa. Force: ${g(r.q)}(${v.b})(${v.h}) = ${say(r.F)} kN.`,
    `Only the part that grows with depth moves the force off the center: e = 9.81h²/(12p<sub>c</sub>) = 9.81(${v.h})²/[12(${g(r.q)})] = ${g(r.e / 1000)} m = ${say(r.e)} mm.`,
    `Moment about the hinge: P(${v.h}) = ${g(r.F)}(${g(v.h / 2)} + ${g(r.e / 1000)}), so P = ${say(r.P)} kN.`,
  ],

  refs: ['Hydrostatics: force on a plane surface below a gas pressure'],

  // Hand-solved: 65.506(1.2) = 78.6; 1.1772/65.506 = 0.01797; 78.607(0.61797)/1.2 = 40.5.
  reference_instance: { vars: { p: 40, d: 2, b: 1, h: 1.2 }, answers: ['78.6', '18.0', '40.5'] },

  status: 'verified',
  bank_version: null,
};
