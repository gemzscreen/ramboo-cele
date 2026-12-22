// MSTE-HWY-RUNOFF-001 — peak runoff to a road culvert by the rational method.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { roadRunoff } from '../../../js/models/roadRunoff.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'MSTE-HWY-RUNOFF-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.highway-drainage',
  archetype: 'Rational method with two land covers: peak runoff to a culvert',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    A1: { min: 0.5, max: 4, step: 0.5, unit: 'ha' },
    c1: { min: 0.8, max: 0.95, step: 0.05, unit: '' },
    A2: { min: 3, max: 12, step: 0.5, unit: 'ha' },
    c2: { min: 0.2, max: 0.4, step: 0.05, unit: '' },
    i: { min: 60, max: 150, step: 5, unit: 'mm/h' },
  },
  constraints: [],

  stem: 'A culvert under a barangay road drains {A1} ha of pavement and roofs with a runoff coefficient of {c1}, and {A2} ha of grassland with a runoff coefficient of {c2}. The design rainfall has an intensity of {i} mm/h and lasts long enough for the whole area to contribute.',

  figure: null,
  model: roadRunoff,
  live: null,

  items: [
    {
      ask: 'Determine the peak runoff at the culvert by the rational method.',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'averagedTheCoefficients', value: (v, r) => ((v.c1 + v.c2) / 2) * (v.A1 + v.A2) * v.i / 360 },
        { name: 'assumedAllRainRunsOff', value: (v, r) => ((v.A1 + v.A2) * v.i) / 360 },
        { name: 'grasslandOnly', value: (v, r) => (v.A2 * v.c2 * v.i) / 360 },
        { name: 'pavementOnly', value: (v, r) => (v.A1 * v.c1 * v.i) / 360 },
        { name: 'swappedTheCoefficients', value: (v, r) => ((v.A1 * v.c2 + v.A2 * v.c1) * v.i) / 360 },
      ],
    },
  ],

  solution: (v, r) => [
    `Weighted area: ΣCA = ${v.c1}(${v.A1}) + ${v.c2}(${v.A2}) = ${g(r.ca)} ha.`,
    'A rainfall of 1 mm/h on 1 ha is 10 m³ per hour, or 1/360 m³/s.',
    `Q = ΣCA · i/360 = ${g(r.ca)}(${v.i})/360 = ${f(r.Q)} m³/s.`,
    `The composite coefficient is ${f(r.c)}. It is weighted by area, not a plain average.`,
  ],

  refs: ['Highway drainage: rational method, Q = CiA/360 with i in mm/h and A in hectares'],

  // Hand-solved: 0.9(2) + 0.3(6) = 3.6 ha; 3.6(80)/360 = 0.800.
  reference_instance: { vars: { A1: 2, c1: 0.9, A2: 6, c2: 0.3, i: 80 }, answers: ['0.800'] },

  status: 'verified',
  bank_version: null,
};
