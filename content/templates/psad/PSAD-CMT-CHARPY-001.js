// PSAD-CMT-CHARPY-001 — notched bar hit by a pendulum: speed of the hammer, energy taken, swing after another bar.
// Situation. Original scenario and wording (ROADMAP §3).
import { charpyTest } from '../../../js/models/charpyTest.js';
import { figCharpy } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-CHARPY-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.steel-testing',
  archetype: 'Notched bar hit by a pendulum: speed of the hammer, energy taken, swing after another bar',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    m: { min: 18, max: 30, step: 1, unit: 'kg' },
    R: { min: 0.7, max: 0.9, step: 0.05, unit: 'm' },
    a: { min: 130, max: 155, step: 5, unit: '°' },
    b: { min: 40, max: 90, step: 5, unit: '°' },
    E2: { min: 60, max: 240, step: 5, unit: 'J' },
  },
  constraints: [
    { rule: 'the first bar takes 40 to 280 J', test: (v) => { let r; try { r = charpyTest(v); } catch { return false; } return r.E >= 40 && r.E <= 280; } },
    { rule: 'the two bars differ', test: (v) => { let r; try { r = charpyTest(v); } catch { return false; } return Math.abs(r.b2 - v.b) >= 6; } },
  ],

  stem: 'In an impact test, a {m} kg hammer on an arm {R} m long is let go from rest with the arm {a}° from its lowest position. At the bottom it breaks a small notched bar of steel, and then it swings up on the other side until the arm is {b}° from its lowest position. The mass of the hammer acts at the end of the arm. Take g = 9.81 m/s². Neglect the mass of the arm, friction and the resistance of the air. A second bar, tested in the same way, takes {E2} J.',

  figure: figCharpy,
  model: charpyTest,
  live: null,

  items: [
    {
      ask: 'Determine the speed of the hammer just before it hits the bar.',
      pick: 'v', unit: 'm/s', sig: 3,
      distractors: [
        { name: 'usedLengthOfArm', value: (v, r) => Math.sqrt(19.62 * v.R) },
        { name: 'leftOutTwo', value: (v, r) => r.v / Math.SQRT2 },
        { name: 'usedHeightAfter', value: (v, r) => Math.sqrt(19.62 * v.R * (1 - Math.cos((v.b * Math.PI) / 180))) },
        { name: 'usedWholeTurn', value: (v, r) => 2 * Math.sqrt(9.81 * v.R) },
        { name: 'usedSine', value: (v, r) => Math.sqrt(19.62 * v.R * (1 + Math.sin((v.a * Math.PI) / 180))) },
        { name: 'leftOutTwoAndAngle', value: (v, r) => Math.sqrt(9.81 * v.R) },
      ],
    },
    {
      ask: 'Determine the energy that the first bar takes.',
      pick: 'E', unit: 'J', sig: 3,
      distractors: [
        { name: 'gaveEnergyAtBottom', value: (v, r) => r.all },
        { name: 'gaveEnergyLeft', value: (v, r) => r.all - r.E },
        { name: 'addedCosines', value: (v, r) => 9.81 * v.m * v.R * Math.abs(Math.cos((v.b * Math.PI) / 180) + Math.cos((v.a * Math.PI) / 180)) },
        { name: 'usedAngleRatio', value: (v, r) => r.all * (1 - v.b / v.a) },
        { name: 'usedSines', value: (v, r) => 9.81 * v.m * v.R * Math.abs(Math.sin((v.b * Math.PI) / 180) - Math.sin((v.a * Math.PI) / 180)) },
        { name: 'tookHalf', value: (v, r) => r.E / 2 },
      ],
      valid: (x) => x > 10,
    },
    {
      ask: 'How far from its lowest position does the arm swing after it breaks the second bar?',
      pick: 'b2', unit: '°', sig: 3,
      distractors: [
        { name: 'usedEnergyRatio', value: (v, r) => v.a * (1 - v.E2 / r.all) },
        { name: 'usedRatioOfBars', value: (v, r) => (v.b * r.E) / v.E2 },
        { name: 'measuredFromTop', value: (v, r) => 180 - r.b2 },
        { name: 'gaveAngleOfFirstBar', value: (v, r) => v.b },
        { name: 'gaveAngleLost', value: (v, r) => v.a - r.b2 },
        { name: 'usedRootOfRatio', value: (v, r) => v.a * Math.sqrt(1 - v.E2 / r.all) },
      ],
      valid: (x, v) => x > 8 && x < v.a,
    },
  ],

  solution: (v, r) => [
    `Drop of the hammer: ${v.R}(1 − cos ${v.a}°) = ${g(v.R * (1 - Math.cos((v.a * Math.PI) / 180)))} m. Speed: √[2(9.81)(${g(v.R * (1 - Math.cos((v.a * Math.PI) / 180)))})] = ${say(r.v)} m/s.`,
    `It rises again only ${v.R}(1 − cos ${v.b}°) = ${g(v.R * (1 - Math.cos((v.b * Math.PI) / 180)))} m.`,
    `Energy taken: ${v.m}(9.81)(${v.R})(cos ${v.b}° − cos ${v.a}°) = ${say(r.E)} J.`,
    `Second bar: cos β = cos ${v.a}° + ${v.E2}/[${v.m}(9.81)(${v.R})] = ${g(Math.cos((r.b2 * Math.PI) / 180))}, so β = ${say(r.b2)}°. A tougher steel leaves a smaller swing.`,
  ],

  refs: ['Materials testing: Charpy impact test, conservation of energy'],

  // Hand-solved: √[19.62(0.85)(1.76604)] = 5.43; 166.77(0.5 + 0.76604) = 211; cos β = −0.76604 + 0.59963 = −0.16642, 99.6°.
  reference_instance: { vars: { m: 20, R: 0.85, a: 140, b: 60, E2: 100 }, answers: ['5.43', '211', '99.6'] },

  status: 'verified',
  bank_version: null,
};
