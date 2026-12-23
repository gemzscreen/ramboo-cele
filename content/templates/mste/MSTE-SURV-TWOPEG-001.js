// MSTE-SURV-TWOPEG-001 — two-peg test: reading that a true level would give.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { twoPegTest } from '../../../js/models/twoPegTest.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SURV-TWOPEG-001',
  subject: 'MSTE',
  topic: 'Construction Surveying and Layout',
  topic_id: 'mste.construction-surveying-and-layout',
  subtopic_id: 'mste.construction-surveying-and-layout.leveling',
  archetype: 'Two-peg test: reading that a true level would give',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    a1: { min: 1.2, max: 1.9, step: 0.005, unit: 'm' },
    b1: { min: 0.9, max: 2.2, step: 0.005, unit: 'm' },
    a2: { min: 1.3, max: 1.7, step: 0.005, unit: 'm' },
    b2: { min: 0.8, max: 2.3, step: 0.005, unit: 'm' },
  },
  constraints: [
    { rule: 'the ground rises or falls 0.15 to 0.5 m', test: (v) => Math.abs(v.a1 - v.b1) >= 0.15 && Math.abs(v.a1 - v.b1) <= 0.5 },
    { rule: 'the line of sight is off by 20 to 90 mm', test: (v) => { let r; try { r = twoPegTest(v); } catch { return false; } return Math.abs(r.e) >= 0.02 && Math.abs(r.e) <= 0.09; } },
    { rule: 'the two sets of readings differ', test: (v) => Math.abs(v.a1 - v.a2) >= 0.08 },
  ],

  stem: 'To test a level, it is set up exactly midway between pegs A and B, and the rod reads {a1:mm} m on A and {b1:mm} m on B. Then it is set up very close to A. The rod now reads {a2:mm} m on A and {b2:mm} m on B. The error of the short sight to A may be neglected.',

  figure: null,
  model: twoPegTest,
  live: null,

  items: [
    {
      ask: 'What should the rod on B read from the second position if the line of sight were level?',
      pick: 'c', unit: 'm', sig: 3, decimals: 3,
      distractors: [
        { name: 'changedSign', value: (v, r) => v.a2 + r.d },
        { name: 'gaveReading', value: (v, r) => v.b2 },
        { name: 'correctedTwice', value: (v, r) => r.c - r.e },
        { name: 'tookHalfOfError', value: (v, r) => r.c + r.e / 2 },
        { name: 'usedFirstReading', value: (v, r) => v.b1 },
        { name: 'addedErrorToReading', value: (v, r) => v.b2 + r.e },
        { name: 'usedReadingOnA', value: (v, r) => v.a2 },
      ],
      valid: (x) => x > 0.3,
    },
  ],

  solution: (v, r) => [
    `From midway the two sights are equally long, so an error of the instrument drops out. True difference: ${v.a1} − ${v.b1} = ${g(r.d)} m, so B is ${r.d > 0 ? 'higher' : 'lower'} than A.`,
    `From the second position a level line of sight would give ${v.a2.toFixed(3)} − (${g(r.d)}) = ${r.c.toFixed(3)} m on B.`,
    `The rod really reads ${v.b2} m, so the line of sight is ${g(1000 * Math.abs(r.e))} mm too ${r.e > 0 ? 'high' : 'low'} at B and the instrument needs adjustment.`,
  ],

  refs: ['Surveying: two-peg test of a level'],

  // Hand-solved: 1.5 − 1.2 = 0.3; 1.42 − 0.3 = 1.12.
  reference_instance: { vars: { a1: 1.5, b1: 1.2, a2: 1.42, b2: 1.18 }, answers: ['1.120'] },

  status: 'verified',
  bank_version: null,
};
