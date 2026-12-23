// HGE-LEP-WEDGE-001 — one trial wedge behind a rough wall: weight, thrust, reaction of the sand.
// Situation. Original scenario and wording (ROADMAP §3).
import { trialWedge } from '../../../js/models/trialWedge.js';
import { figTrialWedge } from '../../../js/figures/wedgesAndMains.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-WEDGE-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.coulomb',
  archetype: 'One trial wedge behind a rough wall: weight, thrust, reaction of the sand',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 4, max: 8, step: 0.5, unit: 'm' },
    g: { min: 16, max: 19, step: 0.5, unit: 'kN/m³' },
    phi: { min: 28, max: 36, step: 1, unit: '°' },
    d: { min: 12, max: 22, step: 1, unit: '°' },
    th: { min: 52, max: 66, step: 1, unit: '°' },
  },
  constraints: [
    { rule: 'the wall is less rough than the sand', test: (v) => v.d <= 0.7 * v.phi },
    { rule: 'the trial plane is close to the critical one', test: (v) => { let r; try { r = trialWedge(v); } catch { return false; } return r.P >= 0.93 * r.best; } },
  ],

  stem: 'A wall {H} m high has a vertical back and holds dry sand with a level surface. The sand weighs {g} kN/m³ and has a friction angle of {phi}°. The friction angle between the wall and the sand is {d}°. To find the active thrust with Coulomb’s method, a wedge of sand is tried that slides down on a plane at {th}° to the horizontal through the heel of the wall. Work on 1 m of wall.',

  figure: figTrialWedge,
  model: trialWedge,
  live: null,

  items: [
    {
      ask: 'Determine the weight of the trial wedge.',
      pick: 'W', unit: 'kN', sig: 3,
      distractors: [
        { name: 'invertedSlope', value: (v, r) => (v.g * v.H ** 2 * Math.tan((v.th * Math.PI) / 180)) / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.W },
        { name: 'usedSine', value: (v, r) => (v.g * v.H ** 2 * Math.cos((v.th * Math.PI) / 180)) / 2 },
        { name: 'usedFrictionAngle', value: (v, r) => (v.g * v.H ** 2 * Math.tan((v.phi * Math.PI) / 180)) / 2 },
        { name: 'usedRankinePlane', value: (v, r) => (v.g * v.H ** 2 * Math.tan(((45 - v.phi / 2) * Math.PI) / 180)) / 2 },
      ],
    },
    {
      ask: 'Determine the total thrust on the wall that this wedge gives, inclined at the angle of wall friction.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWallFriction', value: (v, r) => r.W * Math.tan(((v.th - v.phi) * Math.PI) / 180) },
        { name: 'gaveLevelPart', value: (v, r) => r.P * Math.cos((v.d * Math.PI) / 180) },
        { name: 'leftOutSandFriction', value: (v, r) => r.W * Math.sin((v.th * Math.PI) / 180) },
        { name: 'addedWallFriction', value: (v, r) => (r.W * Math.sin(((v.th - v.phi) * Math.PI) / 180)) / Math.cos(((v.th - v.phi + v.d) * Math.PI) / 180) },
        { name: 'usedSineOnly', value: (v, r) => r.W * Math.sin(((v.th - v.phi) * Math.PI) / 180) },
      ],
    },
    {
      ask: 'Determine the reaction of the sand below the trial plane.',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutWallFriction', value: (v, r) => r.W / Math.cos(((v.th - v.phi) * Math.PI) / 180) },
        { name: 'usedCosineOnly', value: (v, r) => r.W * Math.cos(((v.th - v.phi) * Math.PI) / 180) },
        { name: 'subtractedForces', value: (v, r) => r.W - r.P },
        { name: 'tookRightAngle', value: (v, r) => Math.hypot(r.W, r.P) },
        { name: 'leftOutCosine', value: (v, r) => r.W / Math.cos(((v.th - v.phi - v.d) * Math.PI) / 180) },
      ],
    },
  ],

  solution: (v, r) => [
    `The wedge reaches ${v.H}/tan ${v.th}° = ${g(r.run)} m back from the wall. W = ½(${v.g})(${v.H})(${g(r.run)}) = ${say(r.W)} kN.`,
    `Three forces act on the wedge: its weight W, the thrust P at ${v.d}° to the normal of the wall, and the reaction R at ${v.phi}° to the normal of the plane. Both resist the sliding, so each has an upward part.`,
    `R makes an angle of ${v.th}° − ${v.phi}° = ${v.th - v.phi}° with the vertical, and P makes ${v.d}° with the horizontal.`,
    `Law of sines in the triangle of forces: P = W sin ${v.th - v.phi}°/cos(${v.th - v.phi}° − ${v.d}°) = ${say(r.P)} kN.`,
    `R = W cos ${v.d}°/cos(${v.th - v.phi}° − ${v.d}°) = ${say(r.R)} kN. Other planes are tried until the largest P is found.`,
  ],

  refs: ['Coulomb’s earth pressure theory: equilibrium of a trial wedge'],

  // Hand-solved: 324/tan 61° = 179.6; 179.6 sin 31°/cos 11° = 94.2; 179.6 cos 20°/cos 11° = 171.9.
  reference_instance: { vars: { H: 6, g: 18, phi: 30, d: 20, th: 61 }, answers: ['180', '94.2', '172'] },

  status: 'verified',
  bank_version: null,
};
