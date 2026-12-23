// MSTE-TRANS-SAVED-001 — crashes avoided by two improvements at one place.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { crashSavings } from '../../../js/models/crashSavings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-TRANS-SAVED-001',
  subject: 'MSTE',
  topic: 'Transportation Engineering',
  topic_id: 'mste.transportation-engineering',
  subtopic_id: 'mste.transportation-engineering.traffic-studies-safety',
  archetype: 'Crashes avoided by two improvements at one place',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 15, max: 60, step: 1, unit: '' },
    a: { min: 10, max: 30, step: 5, unit: '%' },
    b: { min: 10, max: 40, step: 5, unit: '%' },
    g: { min: 5, max: 40, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the two reductions differ', test: (v) => v.a !== v.b },
  ],

  stem: 'An intersection has {N} crashes a year. Studies show that street lights alone cut the total crashes at such a place by {a}%, and a new traffic signal alone by {b}%. Both are built, and each acts on the crashes that the other one leaves. By then traffic has grown by {g}%, and without these works crashes would grow in the same proportion.',

  figure: null,
  model: crashSavings,
  live: null,

  items: [
    {
      ask: 'How many crashes a year are avoided?',
      pick: 'saved', unit: 'crashes', sig: 3,
      distractors: [
        { name: 'addedReductions', value: (v, r) => (r.grown * (v.a + v.b)) / 100 },
        { name: 'leftOutGrowth', value: (v, r) => (v.N * r.both) / 100 },
        { name: 'multipliedReductions', value: (v, r) => (r.grown * v.a * v.b) / 10000 },
        { name: 'gaveCrashesLeft', value: (v, r) => r.grown - r.saved },
        { name: 'usedLargerOnly', value: (v, r) => (r.grown * Math.max(v.a, v.b)) / 100 },
        { name: 'addedReductionsNoGrowth', value: (v, r) => (v.N * (v.a + v.b)) / 100 },
        { name: 'tookMeanReduction', value: (v, r) => (r.grown * (v.a + v.b)) / 200 },
      ],
      valid: (x) => x > 0.2,
    },
  ],

  solution: (v, r) => [
    `Crashes without the works: ${v.N}(${1 + v.g / 100}) = ${g(r.grown)} a year.`,
    `Part that is left after both: (1 − ${v.a / 100})(1 − ${v.b / 100}) = ${g(1 - r.both / 100)}, so the two together cut ${g(r.both)}%, not ${v.a + v.b}%.`,
    `Avoided: ${g(r.grown)}(${g(r.both / 100)}) = ${say(r.saved)} crashes a year.`,
  ],

  refs: ['Transportation engineering: combined crash reduction factors'],

  // Hand-solved: 25(1.12) = 28; 1 − 0.7(0.8) = 0.44; 28(0.44) = 12.3.
  reference_instance: { vars: { N: 25, a: 30, b: 20, g: 12 }, answers: ['12.3'] },

  status: 'verified',
  bank_version: null,
};
