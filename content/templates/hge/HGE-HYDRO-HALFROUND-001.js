// HGE-HYDRO-HALFROUND-001 — half-round shell on the bed of a lake: level force on one side, downward force, resultant on one half.
// Situation. Original scenario and wording (ROADMAP §3).
import { halfRoundCulvert } from '../../../js/models/halfRoundCulvert.js';
import { figHalfRound } from '../../../js/figures/culvertsAndGauges.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-HALFROUND-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Half-round shell on the bed of a lake: level force on one side, downward force, resultant on one half',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    R: { min: 1.5, max: 3.5, step: 0.25, unit: 'm' },
    L: { min: 6, max: 24, step: 2, unit: 'm' },
    H: { min: 1.5, max: 6, step: 0.5, unit: 'm' },
  },
  constraints: [
  ],

  stem: 'A concrete shell in the shape of half a cylinder lies on the bed of a lake, with its two long edges on the bed, and forms a dry tunnel. Its outer radius is {R} m and it is {L} m long. The water is {H} m deep above the crown. Use 9.81 kN/m³ for the water and leave out the end walls.',

  figure: figHalfRound,
  model: halfRoundCulvert,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal force of the water on one side of the shell.',
      pick: 'Fh', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDepthAtCrown', value: (v, r) => 9.81 * v.L * v.R * v.H },
        { name: 'usedDepthAtBed', value: (v, r) => 9.81 * v.L * v.R * (v.H + v.R) },
        { name: 'usedWidth', value: (v, r) => 2 * r.Fh },
        { name: 'usedCurvedArea', value: (v, r) => (r.Fh * Math.PI) / 2 },
        { name: 'usedRadiusOnly', value: (v, r) => 4.905 * v.L * v.R * v.R },
        { name: 'halved', value: (v, r) => r.Fh / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fh) >= 0.05 * Math.abs(r.Fh),
    },
    {
      ask: 'Determine the total downward force of the water on the whole shell.',
      pick: 'Fv', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutCorners', value: (v, r) => 9.81 * v.L * 2 * v.R * v.H },
        { name: 'leftOutShell', value: (v, r) => 9.81 * v.L * 2 * v.R * (v.H + v.R) },
        { name: 'gaveHalf', value: (v, r) => r.Fv / 2 },
        { name: 'subtractedWholeCircle', value: (v, r) => 9.81 * v.L * Math.max(2 * v.R * (v.H + v.R) - Math.PI * v.R * v.R, 0.1) },
        { name: 'usedCrownAndHalf', value: (v, r) => 9.81 * v.L * 2 * v.R * (v.H + v.R / 2) },
        { name: 'addedBothSides', value: (v, r) => r.Fv + 2 * r.Fh },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fv) >= 0.04 * r.Fv,
    },
    {
      ask: 'Determine the resultant force of the water on one half of the shell, from the crown to the bed.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'addedForces', value: (v, r) => r.Fh + r.Fv / 2 },
        { name: 'usedWholeDownward', value: (v, r) => Math.hypot(r.Fh, r.Fv) },
        { name: 'gaveHalfDownward', value: (v, r) => r.Fv / 2 },
        { name: 'gaveLevel', value: (v, r) => r.Fh },
        { name: 'bothHalves', value: (v, r) => 2 * r.F },
        { name: 'usedMeanPressure', value: (v, r) => (9.81 * (v.H + v.R / 2) * Math.PI * v.R * v.L) / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.04 * r.F,
    },
  ],

  solution: (v, r) => [
    `Seen from the side, one half is a wall ${v.R} m high and ${v.L} m long, with its middle ${v.H} + ${v.R}/2 = ${g(v.H + v.R / 2)} m deep. F<sub>h</sub> = 9.81(${g(v.H + v.R / 2)})(${v.R})(${v.L}) = ${say(r.Fh)} kN.`,
    `The downward force is the weight of the water above the shell: 9.81(${v.L})[${2 * v.R}(${v.H + v.R}) − π(${v.R})²/2] = ${say(r.Fv)} kN.`,
    `One half carries ${g(r.Fv / 2)} kN down and ${g(r.Fh)} kN level: √(${g(r.Fh)}² + ${g(r.Fv / 2)}²) = ${say(r.F)} kN. Every bit of the pressure points to the axis, so the resultant passes through it.`,
  ],

  refs: ['Hydrostatics: forces on curved surfaces'],

  // Hand-solved: 785; 1346; 1034.
  reference_instance: { vars: { R: 2, L: 10, H: 3 }, answers: ['785', '1350', '1030'] },

  status: 'verified',
  bank_version: null,
};
