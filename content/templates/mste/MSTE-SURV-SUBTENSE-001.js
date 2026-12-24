// MSTE-SURV-SUBTENSE-001 — subtense bar: distance from the angle that the bar takes up.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { subtenseBar } from '../../../js/models/subtenseBar.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-SUBTENSE-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.stadia',
  archetype: 'Subtense bar: distance from the angle that the bar takes up',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    b: { min: 2, max: 2, step: 1, unit: 'm' },
    M: { min: 32, max: 118, step: 1, unit: 'min' },
    S: { min: 4, max: 56, step: 2, unit: 's' },
  },
  constraints: [
  ],

  stem: 'To get the distance across a river, a surveyor sets a bar {b} m long level and square to the line of sight on the far bank. The angle between the two ends of the bar, measured from the near bank, is {M} minutes and {S} seconds.',

  figure: null,
  model: subtenseBar,
  live: null,

  items: [
    {
      ask: 'Determine the horizontal distance to the bar.',
      pick: 'D', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutHalfOfAngle', value: (v, r) => r.D / 2 },
        { name: 'usedWholeBar', value: (v, r) => 2 * r.D },
        { name: 'countedHundredMinutesInDegree', value: (v, r) => (r.D * 100) / 60 },
        { name: 'usedStadiaFactor', value: (v, r) => 100 * v.b },
        { name: 'readSecondsAsMinutes', value: (v, r) => v.b / 2 / Math.tan(((v.M + v.S) * Math.PI) / 21600) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.05 * r.D,
    },
  ],

  solution: (v, r) => [
    `The angle is ${v.M}′ ${v.S}″ = ${g(r.a / 60)}°, and half of it is ${g(r.a / 120)}°.`,
    `Half of the bar and the distance form a right triangle: D = (${v.b}/2)/tan ${g(r.a / 120)}° = ${say(r.D)} m.`,
    `An error of one second in the angle changes this distance by about ${g(r.per)} mm, so the angle must be measured several times.`,
  ],

  refs: ['Surveying: subtense bar'],

  // Hand-solved: half angle 0.5708333°; 1/tan = 100.4, so 100.
  reference_instance: { vars: { b: 2, M: 68, S: 30 }, answers: ['100'] },

  status: 'verified',
  bank_version: null,
};
