// HGE-HYDRO-TUNNELPLUG-001 — concrete plug in a round tunnel: push of the water, its distance from the axis, length of the plug.
// Situation. Original scenario and wording (ROADMAP §3).
import { tunnelPlug } from '../../../js/models/tunnelPlug.js';
import { figTunnelPlug } from '../../../js/figures/conesAndPlugs.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-TUNNELPLUG-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.plane-surface-forces',
  archetype: 'Concrete plug in a round tunnel: push of the water, its distance from the axis, length of the plug',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 2.4, max: 6, step: 0.2, unit: 'm' },
    H: { min: 15, max: 90, step: 5, unit: 'm' },
    t: { min: 0.1, max: 0.4, step: 0.05, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a plug of a usual length', test: (v) => { let r; try { r = tunnelPlug(v); } catch { return false; } return r.L >= 1.2 && r.L <= 8; } },
  ],

  stem: 'A round tunnel with a diameter of {D} m is closed by a concrete plug with an upright face. On one side the tunnel and its shaft are full of water, which stands {H} m above the axis of the tunnel. The other side is dry. The shear stress between the concrete and the rock shall not exceed {t} MPa, taken as uniform over the whole contact area. The unit weight of water is 9.81 kN/m³.',

  figure: figTunnelPlug,
  model: tunnelPlug,
  live: null,

  items: [
    {
      ask: 'Determine the push of the water on the plug.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => 4 * r.F },
        { name: 'circumference', value: (v, r) => r.p * Math.PI * v.D },
        { name: 'square', value: (v, r) => r.p * v.D * v.D },
        { name: 'noPi', value: (v, r) => (r.p * v.D * v.D) / 4 },
        { name: 'halfPressure', value: (v, r) => r.F / 2 },
        { name: 'twice', value: (v, r) => 2 * r.F },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'How far below the axis of the tunnel does this push act?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'rectangle', value: (v, r) => (1000 * v.D * v.D) / (12 * v.H) },
        { name: 'radius', value: (v, r) => (1000 * v.D * v.D) / (4 * v.H) },
        { name: 'radiusTwice', value: (v, r) => (1000 * v.D * v.D) / (64 * v.H) },
        { name: 'eighth', value: (v, r) => (1000 * v.D * v.D) / (8 * v.H) },
        { name: 'thirdOfRadius', value: (v, r) => (1000 * v.D * v.D) / (32 * v.H) },
        { name: 'oneDiameter', value: (v, r) => (1000 * v.D) / (16 * v.H) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'How long must the plug be for this shear stress?',
      pick: 'L', unit: 'm', sig: 3,
      distractors: [
        { name: 'radius', value: (v, r) => 2 * r.L },
        { name: 'noPi', value: (v, r) => r.F / (1000 * v.t * v.D) },
        { name: 'twoThirds', value: (v, r) => 1.5 * r.L },
        { name: 'square', value: (v, r) => r.F / (4000 * v.t * v.D) },
        { name: 'half', value: (v, r) => r.L / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.L) >= 0.03 * r.L,
    },
  ],

  solution: (v, r) => [
    `The pressure at the axis, 9.81(${v.H}) = ${g(r.p)} kPa, is the mean pressure on the round face. F = ${g(r.p)}(π/4)(${v.D})² = ${say(r.F)} kN.`,
    `The push acts below the center by e = I/(Ah), with I/A = D²/16 for a circle: ${v.D}²/(16 × ${v.H}) = ${g(r.e / 1000)} m = ${say(r.e)} mm. At a great depth this is very little, because the pressure is nearly the same all over the face.`,
    `Contact area for each meter: π(${v.D}) = ${g(Math.PI * v.D)} m². L = ${g(r.F)}/[${g(1000 * v.t)}(${g(Math.PI * v.D)})] = ${say(r.L)} m. This is the length for shear only. Real plugs are often longer, because water must not find a way around them through the rock.`,
  ],

  refs: ['Hydrostatics: forces on plane surfaces, center of pressure'],

  // Hand-solved: 4 m, 50 m, 0.2 MPa: 6163.8; 20; 2.4525.
  reference_instance: { vars: { D: 4, H: 50, t: 0.2 }, answers: ['6160', '20.0', '2.45'] },

  status: 'verified',
  bank_version: null,
};
