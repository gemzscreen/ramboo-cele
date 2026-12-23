// MSTE-CM-ROLLER-001 — output of a roller that compacts an embankment.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { rollerOutput } from '../../../js/models/rollerOutput.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-ROLLER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Output of a roller that compacts an embankment',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 1.5, max: 2.2, step: 0.1, unit: 'm' },
    S: { min: 3, max: 7, step: 0.5, unit: 'km/h' },
    t: { min: 150, max: 300, step: 25, unit: 'mm' },
    N: { min: 4, max: 10, step: 1, unit: 'passes' },
    E: { min: 70, max: 85, step: 5, unit: '%' },
  },
  constraints: [
    { rule: 'the output is 60 to 500 m³/h', test: (v) => { let r; try { r = rollerOutput(v); } catch { return false; } return r.Q >= 60 && r.Q <= 500; } },
  ],

  stem: 'A vibratory roller compacts an embankment in layers. Its effective width is {W} m in each pass, after the overlap of neighboring strips is taken out. It moves at {S} km/h, and each point needs {N} passes. A layer is {t} mm thick after compaction. Turns and other delays leave an efficiency of {E}%.',

  figure: null,
  model: rollerOutput,
  live: null,

  items: [
    {
      ask: 'Determine the output of the roller in compacted soil.',
      pick: 'Q', unit: 'm³/h', sig: 3,
      distractors: [
        { name: 'leftOutEfficiency', value: (v, r) => (100 * r.Q) / v.E },
        { name: 'dividedByEfficiency', value: (v, r) => (1e4 * r.Q) / v.E ** 2 },
        { name: 'leftOutOnePass', value: (v, r) => (r.Q * v.N) / (v.N - 1) },
        { name: 'countedReturnTrips', value: (v, r) => r.Q / 2 },
        { name: 'addedOnePass', value: (v, r) => (r.Q * v.N) / (v.N + 1) },
        { name: 'squaredEfficiency', value: (v, r) => (r.Q * v.E) / 100 },
      ],
    },
  ],

  solution: (v, r) => [
    `Area rolled once in an hour: ${1000 * v.S}(${v.W})(${v.E / 100}) = ${g(r.A)} m².`,
    `Each point needs ${v.N} passes, so ${g(r.A / v.N)} m² is finished in an hour.`,
    `Output: ${g(r.A / v.N)}(${v.t / 1000}) = ${say(r.Q)} m³/h.`,
  ],

  refs: ['Construction equipment: output of compactors'],

  // Hand-solved: 5000(1.8)(0.8) = 7200; 7200(0.2)/6 = 240.
  reference_instance: { vars: { W: 1.8, S: 5, t: 200, N: 6, E: 80 }, answers: ['240'] },

  status: 'verified',
  bank_version: null,
};
