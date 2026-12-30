// PSAD-FTG-PLAINFOOTING-001 — footing of plain concrete: factored pressure, moment at the column, least thickness.
// Situation. Original scenario and wording (ROADMAP §3).
import { plainFooting } from '../../../js/models/plainFooting.js';
import { figPlainFooting } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-PLAINFOOTING-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Footing of plain concrete: factored pressure, moment at the column, least thickness',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    PD: { min: 60, max: 320, step: 5, unit: 'kN' },
    PL: { min: 30, max: 200, step: 5, unit: 'kN' },
    B: { min: 0.9, max: 1.8, step: 0.1, unit: 'm' },
    c: { min: 200, max: 400, step: 50, unit: 'mm' },
    fc: { min: 17, max: 28, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a common concrete', test: (v) => [17, 21, 24, 28].includes(v.fc) },
    { rule: 'the live load is smaller', test: (v) => v.PL >= 0.3 * v.PD && v.PL <= 0.8 * v.PD },
    { rule: 'the pressure is 120 to 300 kPa and the footing 250 to 600 mm thick', test: (v) => { let r; try { r = plainFooting(v); } catch { return false; } return r.qu >= 120 && r.qu <= 300 && r.h >= 250 && r.h <= 600 && r.a >= 0.3; } },
  ],

  stem: 'A small house stands on square footings of plain concrete without bars. A footing {B} m wide carries a concrete column {c} mm square with a dead load of {PD} kN and a live load of {PL} kN. f′<sub>c</sub> = {fc} MPa, normal-weight concrete. For plain concrete, M<sub>n</sub> = 0.42√f′<sub>c</sub> S<sub>m</sub> and φ = 0.60. The bottom 50 mm of concrete placed on the soil is not counted in the strength. U = 1.2D + 1.6L.',

  figure: figPlainFooting,
  model: plainFooting,
  live: null,

  items: [
    {
      ask: 'Determine the factored pressure on the soil from these loads.',
      pick: 'qu', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'service', value: (v, r) => (v.PD + v.PL) / v.B ** 2 },
        { name: 'swapped', value: (v, r) => (1.6 * v.PD + 1.2 * v.PL) / v.B ** 2 },
        { name: 'oldFactors', value: (v, r) => (1.4 * v.PD + 1.7 * v.PL) / v.B ** 2 },
        { name: 'columnOut', value: (v, r) => r.Pu / (v.B ** 2 - (v.c / 1000) ** 2) },
        { name: 'widthOnly', value: (v, r) => r.Pu / v.B },
        { name: 'deadOnly', value: (v, r) => (1.4 * v.PD) / v.B ** 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.qu) >= 0.02 * r.qu,
    },
    {
      ask: 'Determine the factored bending moment of the whole footing at the face of the column.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'toCenter', value: (v, r) => (r.qu * v.B * (v.B / 2) ** 2) / 2 },
        { name: 'noHalf', value: (v, r) => r.qu * v.B * r.a ** 2 },
        { name: 'perMeter', value: (v, r) => (r.qu * r.a ** 2) / 2 },
        { name: 'halfToEdge', value: (v, r) => (r.qu * v.B * ((v.B - v.c / 2000) / 2) ** 2) / 2 },
        { name: 'service', value: (v, r) => ((v.PD + v.PL) * r.a ** 2) / (2 * v.B) },
        { name: 'columnWidth', value: (v, r) => (r.qu * v.c * r.a ** 2) / 2000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Mu) >= 0.03 * r.Mu,
    },
    {
      ask: 'What is the least total thickness of the footing for this moment?',
      pick: 'h', unit: 'mm', sig: 3,
      distractors: [
        { name: 'notAdded', value: (v, r) => r.he },
        { name: 'noPhi', value: (v, r) => Math.sqrt(0.6) * r.he + 50 },
        { name: 'reinforcedPhi', value: (v, r) => r.he * Math.sqrt(0.6 / 0.9) + 50 },
        { name: 'ruptureModulus', value: (v, r) => r.he * Math.sqrt(0.42 / 0.62) + 50 },
        { name: 'cover', value: (v, r) => r.he + 75 },
        { name: 'subtracted', value: (v, r) => r.he - 50 },
        { name: 'twiceFifty', value: (v, r) => r.he + 100 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.h) >= 0.03 * r.h,
    },
  ],

  solution: (v, r) => [
    `P<sub>u</sub> = 1.2(${v.PD}) + 1.6(${v.PL}) = ${g(r.Pu)} kN. q<sub>u</sub> = ${g(r.Pu)}/${v.B}² = ${say(r.qu)} kPa. The weight of the footing rests directly on the soil and does not bend it.`,
    `The footing reaches a = (${v.B} − ${v.c / 1000})/2 = ${g(r.a)} m past the column. M<sub>u</sub> = q<sub>u</sub>Ba²/2 = ${g(r.qu)}(${v.B})(${g(r.a)})²/2 = ${say(r.Mu)} kN·m.`,
    `φ(0.42)√f′<sub>c</sub> = 0.60(0.42)√${v.fc} = ${g(r.f)} MPa. S = bh<sub>e</sub>²/6, so h<sub>e</sub> = √[6(${g(r.Mu)} × 10⁶)/(${g(r.f)} × ${g(1000 * v.B)})] = ${g(r.he)} mm. With the 50 mm that is not counted, h = ${say(r.h)} mm. Plain concrete needs this depth because it has only its own tensile strength.`,
  ],

  refs: ['NSCP 2015, Section 414: plain concrete footings'],

  // Hand-solved: 1.2(150) + 1.6(80) = 308; 1.4 m: 157.143; a = 0.55: 33.275; 1.15481 MPa: sqrt(6(33.275 x 10^6)/(1.15481 x 1400)) = 351.41.
  reference_instance: { vars: { PD: 150, PL: 80, B: 1.4, c: 300, fc: 21 }, answers: ['157', '33.3', '401'] },

  status: 'verified',
  bank_version: null,
};
