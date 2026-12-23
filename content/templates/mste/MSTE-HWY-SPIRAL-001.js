// MSTE-HWY-SPIRAL-001 — length of a spiral curve from design speed and radius.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { spiralLength } from '../../../js/models/spiralLength.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-SPIRAL-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Length of a spiral curve from design speed and radius',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    V: { min: 50, max: 100, step: 5, unit: 'km/h' },
    R: { min: 120, max: 600, step: 10, unit: 'm' },
  },
  constraints: [
    { rule: 'length between 30 and 120 m', test: (v) => { const L = (0.036 * v.V ** 3) / v.R; return L >= 30 && L <= 120; } },
    { rule: 'the speed suits the radius', test: (v) => v.V * v.V / (127 * v.R) <= 0.24 },
  ],

  stem: 'A spiral is to lead from a straight road into a circular curve with a radius of {R} m. The design speed is {V} km/h. For comfort, the centripetal acceleration should grow at about 0.6 m/s³ along the spiral. For this rate use L<sub>s</sub> = 0.036V³/R, with V in km/h and R in m.',

  figure: null,
  model: spiralLength,
  live: null,

  items: [
    {
      ask: 'Determine the length of the spiral.',
      pick: 'Ls', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutRateOfAcceleration', value: (v, r) => (v.V / 3.6) ** 3 / v.R },
        { name: 'usedHalfRadius', value: (v, r) => 2 * r.Ls },
        { name: 'usedTwiceRadius', value: (v, r) => r.Ls / 2 },
        { name: 'gaveRateOfOne', value: (v, r) => r.Ls * r.rate },
        { name: 'dividedByTheRate', value: (v, r) => r.Ls / r.rate },
      ],
    },
  ],

  solution: (v, r) => [
    `L<sub>s</sub> = 0.036V³/R = 0.036(${v.V})³/${v.R} = ${f(r.Ls)} m.`,
    `Check: the acceleration at the end is (${v.V}/3.6)²/${v.R} = ${g((v.V / 3.6) ** 2 / v.R)} m/s². The trip along the spiral takes ${g(r.Ls / (v.V / 3.6))} s, so the rate is ${g(r.rate)} m/s³.`,
  ],

  refs: ['Highway geometric design: spiral length by the comfort criterion, Ls = 0.036V³/R'],

  // Hand-solved: 0.036(512 000)/250 = 73.73.
  reference_instance: { vars: { V: 80, R: 250 }, answers: ['73.7'] },

  status: 'verified',
  bank_version: null,
};
