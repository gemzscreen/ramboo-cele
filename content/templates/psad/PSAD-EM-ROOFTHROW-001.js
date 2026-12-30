// PSAD-EM-ROOFTHROW-001 — ball thrown from a roof: greatest height, time in the air, level distance.
// Situation. Original scenario and wording (ROADMAP §3).
import { throwFromRoof } from '../../../js/models/throwFromRoof.js';
import { figRoofThrow } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-ROOFTHROW-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.kinematics',
  archetype: 'Ball thrown from a roof: greatest height, time in the air, level distance',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 12, max: 45, step: 1, unit: 'm' },
    V: { min: 10, max: 24, step: 1, unit: 'm/s' },
    th: { min: 25, max: 60, step: 5, unit: '°' },
  },
  constraints: [
    { rule: 'the ball rises at least 2 m', test: (v) => { let r; try { r = throwFromRoof(v); } catch { return false; } return r.top - v.H >= 2; } },
    { rule: 'the ball lands at most 90 m away', test: (v) => { let r; try { r = throwFromRoof(v); } catch { return false; } return r.R <= 90; } },
  ],

  stem: 'A worker on a flat roof, {H} m above level ground, throws a ball out over the edge. The ball starts at {V} m/s, away from the building, in a direction {th}° above the horizontal. Take the edge of the roof as the point where it leaves, and neglect the resistance of the air.',

  figure: figRoofThrow,
  model: throwFromRoof,
  live: null,

  items: [
    {
      ask: 'Determine the greatest height of the ball above the ground.',
      pick: 'top', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutBuilding', value: (v, r) => r.top - v.H },
        { name: 'usedWholeSpeed', value: (v, r) => v.H + v.V ** 2 / 19.62 },
        { name: 'usedLevelPart', value: (v, r) => v.H + r.vx ** 2 / 19.62 },
        { name: 'leftOutTwo', value: (v, r) => v.H + r.vy ** 2 / 9.81 },
        { name: 'subtractedRise', value: (v, r) => v.H - r.vy ** 2 / 19.62 },
      ],
    },
    {
      ask: 'How long is the ball in the air?',
      pick: 'T', unit: 's', sig: 3,
      distractors: [
        { name: 'leftOutTheThrow', value: (v, r) => Math.sqrt(v.H / 4.905) },
        { name: 'threwDownward', value: (v, r) => r.T - 2 * r.tu },
        { name: 'gaveRiseAndReturn', value: (v, r) => 2 * r.tu },
        { name: 'fellFromTopOnly', value: (v, r) => r.T - r.tu },
        { name: 'usedWholeSpeed', value: (v, r) => (v.V + Math.sqrt(v.V ** 2 + 19.62 * v.H)) / 9.81 },
      ],
    },
    {
      ask: 'How far from the building does the ball land?',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'returnToSameLevel', value: (v, r) => 2 * r.tu * r.vx },
        { name: 'usedWholeSpeed', value: (v, r) => v.V * r.T },
        { name: 'usedUpwardPart', value: (v, r) => r.vy * r.T },
        { name: 'usedFallTime', value: (v, r) => r.vx * Math.sqrt(v.H / 4.905) },
        { name: 'leftOutRise', value: (v, r) => r.vx * (r.T - r.tu) },
      ],
    },
  ],

  solution: (v, r) => [
    `Parts of the speed: ${v.V} cos ${v.th}° = ${g(r.vx)} m/s along the ground and ${v.V} sin ${v.th}° = ${g(r.vy)} m/s upward.`,
    `Rise above the roof: ${g(r.vy)}²/[2(9.81)] = ${g(r.top - v.H)} m. Greatest height: ${v.H} + ${g(r.top - v.H)} = ${say(r.top)} m.`,
    `At the ground: −${v.H} = ${g(r.vy)}T − 4.905T². The positive root is T = [${g(r.vy)} + √(${g(r.vy)}² + 19.62(${v.H}))]/9.81 = ${say(r.T)} s.`,
    `The level part of the speed does not change: ${g(r.vx)}(${g(r.T)}) = ${say(r.R)} m.`,
  ],

  refs: ['Kinematics: projectile motion'],

  // Hand-solved: 20 + 7.5²/19.62 = 22.9; [7.5 + √(56.25 + 392.4)]/9.81 = 2.92; 12.99(2.924) = 38.0.
  reference_instance: { vars: { H: 20, V: 15, th: 30 }, answers: ['22.9', '2.92', '38.0'] },

  status: 'verified',
  bank_version: null,
};
