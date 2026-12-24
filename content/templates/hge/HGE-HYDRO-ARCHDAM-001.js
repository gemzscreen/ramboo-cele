// HGE-HYDRO-ARCHDAM-001 — arch dam between rock walls: radius, thrust in a ring, thickness.
// Situation. Original scenario and wording (ROADMAP §3).
import { archDam } from '../../../js/models/archDam.js';
import { figArchDam } from '../../../js/figures/damsAndSpins.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-ARCHDAM-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.dams-walls',
  archetype: 'Arch dam between rock walls: radius, thrust in a ring, thickness',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    B: { min: 40, max: 120, step: 5, unit: 'm' },
    q: { min: 90, max: 140, step: 5, unit: '°' },
    h: { min: 20, max: 60, step: 5, unit: 'm' },
    s: { min: 3, max: 6, step: 0.5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the dam is 1.5 to 8 m thick', test: (v) => { let r; try { r = archDam(v); } catch { return false; } return r.t >= 1.5 && r.t <= 8 && r.t <= 0.12 * r.r; } },
  ],

  stem: 'An arch dam closes a gorge. Seen from above it is an arc of a circle with a central angle of {q}°, and its center line meets the rock walls {B} m apart. Look at a level ring 1 m high that lies {h} m below the water surface. The downstream side is dry. Treat the ring as a thin arch that carries the water pressure alone, and let the pressure act on the radius of the center line.',

  figure: figArchDam,
  model: archDam,
  live: null,

  items: [
    {
      ask: 'Determine the radius of the center line.',
      pick: 'r', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeAngle', value: (v, r) => v.B / (2 * Math.sin(Math.PI - (v.q * Math.PI) / 180)) },
        { name: 'usedDiameter', value: (v, r) => 2 * r.r },
        { name: 'halfTheWidth', value: (v, r) => v.B / 2 },
        { name: 'usedArcLength', value: (v, r) => v.B / ((v.q * Math.PI) / 180) },
        { name: 'usedTangent', value: (v, r) => v.B / (2 * Math.tan((v.q * Math.PI) / 360)) },
        { name: 'usedCosine', value: (v, r) => v.B / (2 * Math.cos((v.q * Math.PI) / 360)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.r) >= 0.03 * r.r,
    },
    {
      ask: 'Determine the thrust in the ring.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'halved', value: (v, r) => r.T / 2 },
        { name: 'usedChord', value: (v, r) => r.p * v.B },
        { name: 'usedHalfChord', value: (v, r) => (r.p * v.B) / 2 },
        { name: 'usedMeanPressure', value: (v, r) => (2 * r.T) / 3 },
        { name: 'usedArc', value: (v, r) => r.p * r.l },
        { name: 'doubled', value: (v, r) => 2 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'Determine the thickness needed for an allowable compressive stress of {s} MPa.',
      pick: 't', unit: 'm', sig: 3,
      distractors: [
        { name: 'halved', value: (v, r) => r.t / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.t },
        { name: 'usedHalfChord', value: (v, r) => (r.p * v.B) / (2000 * v.s) },
        { name: 'usedChord', value: (v, r) => (r.p * v.B) / (1000 * v.s) },
        { name: 'usedMeanPressure', value: (v, r) => (2 * r.t) / 3 },
        { name: 'usedArc', value: (v, r) => (r.p * r.l) / (1000 * v.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t) >= 0.03 * r.t,
    },
  ],

  solution: (v, r) => [
    `Half of the width is r sin(${v.q}°/2): r = ${v.B / 2}/sin ${v.q / 2}° = ${say(r.r)} m.`,
    `p = 9.81(${v.h}) = ${g(r.p)} kPa. Cut the ring at both walls: the parts of the two thrusts square to the chord, 2T sin ${v.q / 2}°, balance p times the chord. This gives T = p r = ${g(r.p)}(${g(r.r)}) = ${say(r.T)} kN.`,
    `t = ${g(r.T)}/(${1000 * v.s} kPa × 1 m) = ${say(r.t)} m. A larger central angle gives a smaller radius and a thinner but longer dam.`,
  ],

  refs: ['Hydraulics: arch dams, cylinder theory'],

  // Hand-solved: 46.2; 18 124; 4.53.
  reference_instance: { vars: { B: 80, q: 120, h: 40, s: 4 }, answers: ['46.2', '18100', '4.53'] },

  status: 'verified',
  bank_version: null,
};
