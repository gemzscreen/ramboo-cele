// HGE-HYDRO-LOG-001 — round log that holds back water: push across, uplift, force on the floor.
// Situation. Original scenario and wording (ROADMAP §3).
import { logWeir } from '../../../js/models/logWeir.js';
import { figLogWeir } from '../../../js/figures/branchesAndBlocks.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-HYDRO-LOG-001',
  subject: 'HGE',
  topic: 'Hydrostatics',
  topic_id: 'hge.hydrostatics',
  subtopic_id: 'hge.hydrostatics.curved-surface-forces',
  archetype: 'Round log that holds back water: push across, uplift, force on the floor',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 0.6, max: 2, step: 0.1, unit: 'm' },
    L: { min: 3, max: 10, step: 0.5, unit: 'm' },
    s: { min: 0.6, max: 0.95, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the log presses on the floor with 2 kN or more', test: (v) => { let r; try { r = logWeir(v); } catch { return false; } return r.N >= 2; } },
  ],

  stem: 'A round log {D} m in diameter and {L} m long lies across a level flume and holds back water. The water stands just at the top of the log on one side, and the other side is dry. Smooth vertical posts on the dry side stop the log from rolling. The log touches the floor along a tight line, so no water gets under it. Its specific gravity is {s}. Take the unit weight of water as 9.81 kN/m³.',

  figure: figLogWeir,
  model: logWeir,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal force of the water on the log.',
      pick: 'FH', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutHalf', value: (v, r) => 2 * r.FH },
        { name: 'gaveVertical', value: (v, r) => r.FV },
        { name: 'usedCurvedLength', value: (v, r) => (r.FH * Math.PI) / 2 },
        { name: 'usedRadius', value: (v, r) => r.FH / 4 },
        { name: 'gaveResultant', value: (v, r) => r.F },
        { name: 'usedUnitWeightOfLog', value: (v, r) => v.s * r.FH },
      ],
    },
    {
      ask: 'Determine the net upward force of the water on the log.',
      pick: 'FV', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeCircle', value: (v, r) => 2 * r.FV },
        { name: 'usedQuarterCircle', value: (v, r) => r.FV / 2 },
        { name: 'usedSquare', value: (v, r) => r.FH },
        { name: 'usedCornerAboveLog', value: (v, r) => r.FH - r.FV },
        { name: 'usedUnitWeightOfLog', value: (v, r) => v.s * r.FV },
        { name: 'gaveLogWeight', value: (v, r) => r.W },
      ],
    },
    {
      ask: 'With what force does the log press on the floor?',
      pick: 'N', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => r.W },
        { name: 'addedUplift', value: (v, r) => r.W + r.FV },
        { name: 'usedWholeCircle', value: (v, r) => 2 * r.FV - r.W },
        { name: 'usedQuarterCircle', value: (v, r) => r.W - r.FV / 2 },
        { name: 'gaveUplift', value: (v, r) => r.FV },
        { name: 'usedHorizontalForce', value: (v, r) => Math.abs(r.W - r.FH) },
      ],
      valid: (x) => x > 1,
    },
  ],

  solution: (v, r) => [
    `Across: the pressure acts on the vertical projection, ${v.D} m by ${v.L} m. F<sub>H</sub> = 9.81(${v.D}/2)(${v.D})(${v.L}) = ${say(r.FH)} kN.`,
    `Up: the water pushes up on the lower quarter and down on the upper quarter. The difference is the weight of water in half the circle.`,
    `F<sub>V</sub> = 9.81(π/8)(${v.D})²(${v.L}) = ${say(r.FV)} kN, upward.`,
    `Weight of the log: 9.81(${v.s})(π/4)(${v.D})²(${v.L}) = ${g(r.W)} kN.`,
    `Force on the floor: ${g(r.W)} − ${g(r.FV)} = ${say(r.N)} kN. The posts are smooth, so they carry no part of it.`,
  ],

  refs: ['Fluid mechanics: hydrostatic force on curved surfaces'],

  // Hand-solved: 9.81(0.5)(1)(4) = 19.6; 9.81(π/8)(4) = 15.4; 24.655 − 15.410 = 9.25.
  reference_instance: { vars: { D: 1, L: 4, s: 0.8 }, answers: ['19.6', '15.4', '9.25'] },

  status: 'verified',
  bank_version: null,
};
