// MSTE-TRANS-WALKWAY-001 — sidewalk beside a station: width for the busiest 15 minutes.
// Single item. Original scenario and wording (ROADMAP §3).
import { walkwayWidth } from '../../../js/models/walkwayWidth.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-WALKWAY-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.capacity-los',
  archetype: 'Sidewalk beside a station: width for the busiest 15 minutes',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    n: { min: 600, max: 2400, step: 50, unit: 'people' },
    p: { min: 20, max: 40, step: 1, unit: 'people/min/m' },
    a: { min: 0.4, max: 0.8, step: 0.1, unit: 'm' },
    b: { min: 0.2, max: 0.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the sidewalk is 2 to 8 m wide', test: (v) => { const W = v.n / 15 / v.p + v.a + v.b; return W >= 2 && W <= 8; } },
  ],

  stem: 'In the busiest 15 minutes, {n} people walk along a sidewalk beside a train station. For the wanted level of service the flow may be at most {p} people per minute for each meter of useful width. People keep {a} m away from the wall on one side and {b} m away from the curb on the other side.',

  figure: null,
  model: walkwayWidth,
  live: null,

  items: [
    {
      ask: 'What is the least total width of the sidewalk?',
      pick: 'W', unit: 'm', sig: 3,
      distractors: [
        { name: 'usefulOnly', value: (v, r) => r.e },
        { name: 'wallSideOnly', value: (v, r) => r.e + v.a },
        { name: 'subtracted', value: (v, r) => r.e - v.a - v.b },
        { name: 'wallTwice', value: (v, r) => r.e + 2 * v.a + 2 * v.b },
        { name: 'usedHour', value: (v, r) => v.n / 60 / v.p + v.a + v.b },
        { name: 'usedTen', value: (v, r) => v.n / 10 / v.p + v.a + v.b },
        { name: 'curbSideOnly', value: (v, r) => r.e + v.b },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.03 * r.W,
    },
  ],

  solution: (v, r) => [
    `Flow: ${v.n}/15 = ${g(r.q)} people per minute. Useful width: ${g(r.q)}/${v.p} = ${g(r.e)} m.`,
    `Add the edges that nobody uses: ${g(r.e)} + ${v.a} + ${v.b} = ${say(r.W)} m.`,
  ],

  refs: ['Transportation: level of service of walkways'],

  // Hand-solved: 4 + 0.8.
  reference_instance: { vars: { n: 1500, p: 25, a: 0.5, b: 0.3 }, answers: ['4.80'] },

  status: 'verified',
  bank_version: null,
};
