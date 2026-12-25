// MSTE-SURV-TWOTAPES-001 — post set out with two tapes from two pegs: its distance behind the front line.
// Single item. Original scenario and wording (ROADMAP §3).
import { twoTapes } from '../../../js/models/twoTapes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-TWOTAPES-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.construction-layout',
  archetype: 'Post set out with two tapes from two pegs: its distance behind the front line',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    c: { min: 12, max: 30, step: 0.5, unit: 'm' },
    a: { min: 8, max: 25, step: 0.5, unit: 'm' },
    b: { min: 8, max: 25, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the post stands between the pegs, well behind the line', test: (v) => { let r; try { r = twoTapes(v); } catch { return false; } return r.d >= 0.15 * v.c && r.d <= 0.85 * v.c && r.h >= 0.25 * v.c; } },
    { rule: 'the tapes differ', test: (v) => Math.abs(v.a - v.b) >= 1 },
  ],

  stem: 'Pegs A and B stand {c} m apart on the front line of a level lot. A post is set where two tapes meet: one reads {a} m from peg A, and the other reads {b} m from peg B.',

  figure: null,
  model: twoTapes,
  live: null,

  items: [
    {
      ask: 'How far behind the front line is the post?',
      pick: 'h', unit: 'm', sig: 3,
      distractors: [
        { name: 'alongTheLine', value: (v, r) => r.d },
        { name: 'fromTheOtherPeg', value: (v, r) => v.c - r.d },
        { name: 'middleOfTheLine', value: (v, r) => Math.sqrt(v.a * v.a - (v.c * v.c) / 4) },
        { name: 'rightAngle', value: (v, r) => (v.a * v.b) / v.c },
        { name: 'halfLeftOut', value: (v, r) => 2 * r.h },
        { name: 'halvedTwice', value: (v, r) => r.h / 2 },
        { name: 'meanTape', value: (v, r) => (v.a + v.b) / 2 },
        { name: 'middleFromB', value: (v, r) => Math.sqrt(v.b * v.b - (v.c * v.c) / 4) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `Let d be the distance along the line from A to the foot of the post, and h the distance behind the line. Then d² + h² = ${v.a}² and (${v.c} − d)² + h² = ${v.b}².`,
    `Subtract: d = (${v.c}² + ${v.a}² − ${v.b}²)/(2 × ${v.c}) = ${g(r.d)} m.`,
    `h = √(${v.a}² − ${g(r.d)}²) = ${say(r.h)} m. A third measured distance, for example to another post, would show a mistake.`,
  ],

  refs: ['Surveying: location by two distances'],

  // Hand-solved: d = (196 + 169 - 225)/28 = 5; h = root of (169 - 25) = 12.
  reference_instance: { vars: { c: 14, a: 13, b: 15 }, answers: ['12.0'] },

  status: 'verified',
  bank_version: null,
};
