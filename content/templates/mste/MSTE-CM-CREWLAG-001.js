// MSTE-CM-CREWLAG-001 — fast crew behind a slow crew on a pipeline: earliest start.
// Single item. Original scenario and wording (ROADMAP §3).
import { crewLag } from '../../../js/models/crewLag.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-CREWLAG-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.network-scheduling',
  archetype: 'Fast crew behind a slow crew on a pipeline: earliest start',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 1200, max: 4800, step: 100, unit: 'm' },
    a: { min: 40, max: 90, step: 5, unit: 'm/day' },
    b: { min: 60, max: 160, step: 5, unit: 'm/day' },
    B: { min: 2, max: 5, step: 1, unit: 'days' },
  },
  constraints: [
    { rule: 'the second crew is faster', test: (v) => v.b >= 1.3 * v.a && v.b <= 2 * v.a },
    { rule: 'a clear lag', test: (v) => { let r; try { r = crewLag(v); } catch { return false; } return r.D >= 2 * v.B && r.D >= 8; } },
  ],

  stem: 'A water main {L} m long is built by two crews that work from one end to the other. The first crew digs {a} m of trench a day. The second lays {b} m of pipe a day in the finished trench. At every point there must be at least {B} days between the two crews, for bedding and inspection. The pipe crew must work without a stop once it has started.',

  figure: null,
  model: crewLag,
  live: null,

  items: [
    {
      ask: 'How many days after the trench crew starts may the pipe crew start at the earliest?',
      pick: 'D', unit: 'days', sig: 3,
      distractors: [
        { name: 'bufferOnly', value: (v, r) => v.B },
        { name: 'bufferLeftOut', value: (v, r) => r.ta - r.tb },
        { name: 'bufferSubtracted', value: (v, r) => r.ta - r.tb - v.B },
        { name: 'afterTrench', value: (v, r) => r.T },
        { name: 'pipeTime', value: (v, r) => r.tb },
        { name: 'halfway', value: (v, r) => r.ta / 2 + v.B },
        { name: 'pipeAndBuffer', value: (v, r) => r.tb + v.B },
        { name: 'rateDifference', value: (v, r) => v.L / (v.b - v.a) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.D) >= 0.03 * r.D,
    },
  ],

  solution: (v, r) => [
    `The trench needs ${v.L}/${v.a} = ${g(r.ta)} days, and the pipe ${v.L}/${v.b} = ${g(r.tb)} days. The pipe crew is faster and comes closer to the trench crew every day, so the critical point is the far end. The pipe may end ${v.B} days after the trench, on day ${g(r.T)}. Its start is then ${g(r.T)} − ${g(r.tb)} = ${say(r.D)} days after the first crew. If it starts only ${v.B} days behind the trench crew, the time between the crews falls below ${v.B} days at once, and the pipe crew has to stop and wait.`,
  ],

  refs: ['Construction management: linear scheduling (line of balance)'],

  // Hand-solved: 2400 m, 60 and 80 m/day, 3 days: 40 + 3 - 30 = 13.
  reference_instance: { vars: { L: 2400, a: 60, b: 80, B: 3 }, answers: ['13.0'] },

  status: 'verified',
  bank_version: null,
};
