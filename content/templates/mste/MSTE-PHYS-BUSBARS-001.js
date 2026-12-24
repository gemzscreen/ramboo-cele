// MSTE-PHYS-BUSBARS-001 — copper bars of a switchboard in a short circuit: force between them.
// Single item. Original scenario and wording (ROADMAP §3).
import { busBars } from '../../../js/models/busBars.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-BUSBARS-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Copper bars of a switchboard in a short circuit: force between them',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    I: { min: 10, max: 40, step: 1, unit: 'kA' },
    d: { min: 100, max: 260, step: 10, unit: 'mm' },
    L: { min: 0.5, max: 1.2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the supports are not 1 m apart', test: (v) => v.L !== 1 },
  ],

  stem: 'Two long parallel copper bars in a switchboard are {d} mm apart, center to center. The current goes out through one bar and comes back through the other. In a short circuit it reaches {I} kA. The bars are held by insulators every {L} m. The magnetic constant is μ₀ = 4π × 10⁻⁷ T·m/A.',

  figure: null,
  model: busBars,
  live: null,

  items: [
    {
      ask: 'What force pushes the two bars apart on each length between two insulators?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'perMeter', value: (v, r) => r.F / v.L },
        { name: 'noTwo', value: (v, r) => r.F / 2 },
        { name: 'leftOutPi', value: (v, r) => Math.PI * r.F },
        { name: 'loopField', value: (v, r) => Math.PI * r.F * 2 },
        { name: 'bothBars', value: (v, r) => 2 * r.F },
        { name: 'dividedLength', value: (v, r) => r.F / v.L ** 2 },
        { name: 'noDistance', value: (v, r) => (r.F * v.d) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `The field of one bar at the other one is B = μ₀I/(2πd) = 2 × 10⁻⁷(${1000 * v.I})/${v.d / 1000} = ${g(r.B)} T.`,
    `The force on a bar in this field is F = BIL.`,
    `F = ${g(r.B)}(${1000 * v.I})(${v.L}) = ${say(r.F)} N. It grows with the square of the current, so a short circuit can tear weak supports loose.`,
  ],

  refs: ['Physics: force between parallel currents'],

  // Hand-solved: 25 kA, 150 mm: 0.033333 T; 0.6 m: 500 N.
  reference_instance: { vars: { I: 25, d: 150, L: 0.6 }, answers: ['500'] },

  status: 'verified',
  bank_version: null,
};
