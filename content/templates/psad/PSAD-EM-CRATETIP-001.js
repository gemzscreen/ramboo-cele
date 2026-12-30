// PSAD-EM-CRATETIP-001 — crate on a rough floor: push that slides it, highest push without tipping, place of the floor force.
// Situation. Original scenario and wording (ROADMAP §3).
import { crateTip } from '../../../js/models/crateTip.js';
import { figCrateTip } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-CRATETIP-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.friction',
  archetype: 'Crate on a rough floor: push that slides it, highest push without tipping, place of the floor force',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 2, max: 12, step: 0.5, unit: 'kN' },
    b: { min: 0.6, max: 1.2, step: 0.1, unit: 'm' },
    h: { min: 1.4, max: 2.4, step: 0.2, unit: 'm' },
    f: { min: 0.2, max: 0.45, step: 0.05, unit: '' },
    y: { min: 0.4, max: 1.2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a push near the top would tip it, and this push does not', test: (v) => v.b / (2 * v.f) <= 0.9 * v.h && v.y <= 0.75 * (v.b / (2 * v.f)) && v.y >= 0.25 * (v.b / (2 * v.f)) },
  ],

  stem: 'A crate that weighs {W} kN is {b} m wide and {h} m high, and its center of gravity is at its middle. It stands on a floor with a coefficient of friction of {f}, both at rest and in motion. A slowly growing horizontal push acts on its back, midway between the sides.',

  figure: figCrateTip,
  model: crateTip,
  live: null,

  items: [
    {
      ask: 'Determine the push that makes the crate slide, if it does not tip.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveWeight', value: (v, r) => v.W },
        { name: 'subtractedFriction', value: (v, r) => v.W * (1 - v.f) },
        { name: 'usedAngle', value: (v, r) => v.W * Math.sin(Math.atan(v.f)) },
        { name: 'usedTippingAtTop', value: (v, r) => (v.W * v.b) / (2 * v.h) },
        { name: 'tookHalf', value: (v, r) => r.F / 2 },
        { name: 'usedTippingAtMiddle', value: (v, r) => (v.W * v.b) / v.h },
        { name: 'usedPushHeight', value: (v, r) => (v.W * v.b) / (2 * v.y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.05 * r.F,
    },
    {
      ask: 'Up to what height above the floor can the push act so that the crate slides and does not tip?',
      pick: 'top', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedWholeWidth', value: (v, r) => 2 * r.top },
        { name: 'gaveMiddle', value: (v, r) => v.h / 2 },
        { name: 'gaveTop', value: (v, r) => v.h },
        { name: 'multipliedByFriction', value: (v, r) => (v.b * v.f) / 2 },
        { name: 'usedHeight', value: (v, r) => v.h * v.f },
        { name: 'usedQuarterOfWidth', value: (v, r) => r.top / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.top) >= 0.05 * Math.abs(r.top),
    },
    {
      ask: 'The push acts {y} m above the floor and the crate slides at a steady speed. How far behind the front edge does the upward force of the floor act?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveOffset', value: (v, r) => v.f * v.y },
        { name: 'gaveMiddle', value: (v, r) => v.b / 2 },
        { name: 'addedOffset', value: (v, r) => v.b / 2 + v.f * v.y },
        { name: 'usedCenterOfGravity', value: (v, r) => Math.abs(v.b / 2 - (v.f * v.h) / 2) },
        { name: 'leftOutFriction', value: (v, r) => Math.abs(v.b / 2 - v.y) },
        { name: 'tookOneThird', value: (v, r) => v.b / 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.05 * Math.abs(r.x),
    },
  ],

  solution: (v, r) => [
    `Sliding: F = ${v.f}(${v.W}) = ${say(r.F)} kN.`,
    `Just before it tips, the floor pushes up at the front edge. Moments about this edge: F y = W b/2, so y = ${v.b}/[2(${v.f})] = ${say(r.top)} m. The weight does not matter.`,
    `With the push at ${v.y} m: Wx + Fy = W b/2, so x = ${g(v.b / 2)} − ${v.f}(${v.y}) = ${say(r.x)} m.`,
  ],

  refs: ['Engineering mechanics: friction and tipping'],

  // Hand-solved: 0.3(4) = 1.20; 0.9/0.6 = 1.50; 0.45 − 0.18 = 0.270.
  reference_instance: { vars: { W: 4, b: 0.9, h: 1.8, f: 0.3, y: 0.6 }, answers: ['1.20', '1.50', '0.270'] },

  status: 'verified',
  bank_version: null,
};
