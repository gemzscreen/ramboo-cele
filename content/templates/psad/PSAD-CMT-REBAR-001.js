// PSAD-CMT-REBAR-001 — tension test of a reinforcing bar: yield strength, tensile strength, elongation.
// Situation. Original scenario and wording (ROADMAP §3).
import { barTension } from '../../../js/models/barTension.js';
import { figBarTension } from '../../../js/figures/frameAndLoads.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CMT-REBAR-001',
  subject: 'PSAD',
  topic: 'Construction Materials Testing',
  topic_id: 'psad.construction-materials-testing',
  subtopic_id: 'psad.construction-materials-testing.steel-testing',
  archetype: 'Tension test of a reinforcing bar: yield strength, tensile strength, elongation',
  format: 'situation',
  board_frequency: '8/12 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    db: { min: 12, max: 28, step: 4, unit: 'mm' },
    Py: { min: 35, max: 320, step: 5, unit: 'kN' },
    Pm: { min: 50, max: 460, step: 5, unit: 'kN' },
    Lf: { min: 216, max: 248, step: 2, unit: 'mm' },
  },
  constraints: [
    { rule: 'a standard bar size', test: (v) => v.db !== 24 },
    { rule: 'yield strength from 290 to 520 MPa', test: (v) => { const s = (4000 * v.Py) / (Math.PI * v.db ** 2); return s >= 290 && s <= 520; } },
    { rule: 'maximum load 1.25 to 1.6 times the yield load', test: (v) => v.Pm >= 1.25 * v.Py && v.Pm <= 1.6 * v.Py },
  ],

  stem: 'A deformed bar with a nominal diameter of {db} mm is pulled in a testing machine until it breaks. It yields at {Py} kN, and the largest load it takes is {Pm} kN. Two marks that were 200 mm apart before the test are {Lf} mm apart when the broken ends are fitted together. Base the stresses on the nominal area.',

  figure: figBarTension,
  model: barTension,
  live: null,

  items: [
    {
      ask: 'Determine the yield strength of the bar.',
      pick: 'fy', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveTensileStrength', value: (v, r) => r.fu },
        { name: 'usedSquareOfDiameter', value: (v, r) => (1000 * v.Py) / v.db ** 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.fy / 4 },
        { name: 'usedAverageLoad', value: (v, r) => (500 * (v.Py + v.Pm)) / r.A },
        { name: 'usedCircumference', value: (v, r) => (1000 * v.Py) / (Math.PI * v.db) },
      ],
    },
    {
      ask: 'Determine the tensile strength of the bar.',
      pick: 'fu', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveYieldStrength', value: (v, r) => r.fy },
        { name: 'usedSquareOfDiameter', value: (v, r) => (1000 * v.Pm) / v.db ** 2 },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.fu / 4 },
        { name: 'usedStretchedArea', value: (v, r) => (r.fu * v.Lf) / 200 },
        { name: 'addedBothLoads', value: (v, r) => r.fy + r.fu },
      ],
    },
    {
      ask: 'Determine the percentage elongation of the bar.',
      pick: 'elongation', unit: '%', sig: 3,
      distractors: [
        { name: 'dividedByFinalLength', value: (v, r) => (100 * (v.Lf - 200)) / v.Lf },
        { name: 'gaveRatioOfLengths', value: (v, r) => v.Lf / 2 },
        { name: 'gaveLengthIncrease', value: (v, r) => v.Lf - 200 },
        { name: 'usedInverseRatio', value: (v, r) => (100 * 200) / v.Lf },
      ],
    },
  ],

  solution: (v, r) => [
    `Nominal area: π(${v.db})²/4 = ${g(r.A)} mm².`,
    `Yield strength: ${v.Py}(10³)/${g(r.A)} = ${say(r.fy)} MPa.`,
    `Tensile strength: ${v.Pm}(10³)/${g(r.A)} = ${say(r.fu)} MPa.`,
    `Elongation: (${v.Lf} − 200)/200 × 100 = ${say(r.elongation)}%.`,
  ],

  refs: ['Tension test of steel bars: stress on the nominal area, elongation on the original gauge length'],

  // Hand-solved: A = 201.06; 85,000/201.06 = 422.8; 125,000/201.06 = 621.7; 32/200 = 16%.
  reference_instance: { vars: { db: 16, Py: 85, Pm: 125, Lf: 232 }, answers: ['423', '622', '16.0'] },

  status: 'verified',
  bank_version: null,
};
