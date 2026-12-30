// PSAD-FTG-SQUARE-001 — square footing: net soil pressure, least width, factored moment at the column.
// Situation. Original scenario and wording (ROADMAP §3).
import { squareFooting } from '../../../js/models/squareFooting.js';
import { figSquareFooting } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-SQUARE-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.isolated-footings',
  archetype: 'Square footing: net soil pressure, least width, factored moment at the column',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    PD: { min: 400, max: 1000, step: 50, unit: 'kN' },
    PL: { min: 200, max: 700, step: 50, unit: 'kN' },
    qa: { min: 150, max: 250, step: 10, unit: 'kPa' },
    H: { min: 1.2, max: 2, step: 0.1, unit: 'm' },
    t: { min: 0.4, max: 0.8, step: 0.05, unit: 'm' },
    c: { min: 0.3, max: 0.5, step: 0.05, unit: 'm' },
    B: { min: 1.8, max: 3.4, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the width chosen is the next 0.1 or 0.2 m above the least width', test: (v) => { let r; try { r = squareFooting(v); } catch { return false; } return v.B >= r.Breq + 0.01 && v.B <= r.Breq + 0.15; } },
    { rule: 'the footing is thick enough for punching shear with f′c = 28 MPa', test: (v) => { let r; try { r = squareFooting(v); } catch { return false; } return (r.Pu - r.qu * (v.c + v.t - 0.1) ** 2) / (4000 * (v.c + v.t - 0.1) * (v.t - 0.1)) <= 0.75 * 0.33 * Math.sqrt(28); } },
    { rule: 'the live load is less than the dead load', test: (v) => v.PL < v.PD },
  ],

  stem: 'A square footing carries a square column {c} m on a side at its center. The column brings a dead load of {PD} kN and a live load of {PL} kN. The footing is {t} m thick and its base is {H} m below the ground. The allowable gross pressure on the soil at the base is {qa} kPa. Concrete weighs 24 kN/m³ and the soil above the footing 17 kN/m³.',

  figure: figSquareFooting,
  model: squareFooting,
  live: null,

  items: [
    {
      ask: 'Determine the soil pressure that is left for the loads of the column.',
      pick: 'qn', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSoil', value: (v, r) => v.qa - 24 * v.t },
        { name: 'leftOutConcrete', value: (v, r) => v.qa - 17 * (v.H - v.t) },
        { name: 'usedConcreteOverDepth', value: (v, r) => v.qa - 24 * v.H },
        { name: 'usedSoilOverDepth', value: (v, r) => v.qa - 24 * v.t - 17 * v.H },
        { name: 'addedWeights', value: (v, r) => 2 * v.qa - r.qn },
      ],
    },
    {
      ask: 'Determine the least width of the footing.',
      pick: 'Breq', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedGrossPressure', value: (v, r) => Math.sqrt((v.PD + v.PL) / v.qa) },
        { name: 'usedFactoredLoads', value: (v, r) => Math.sqrt(r.Pu / r.qn) },
        { name: 'leftOutLiveLoad', value: (v, r) => Math.sqrt(v.PD / r.qn) },
        { name: 'leftOutRoot', value: (v, r) => (v.PD + v.PL) / r.qn },
      ],
    },
    {
      ask: 'The footing is made {B} m wide. With the loads factored by 1.2 and 1.6, determine the bending moment for its whole width at the face of the column.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedServiceLoads', value: (v, r) => (r.Mu * (v.PD + v.PL)) / r.Pu },
        { name: 'tookMomentAtCenter', value: (v, r) => (r.Pu * v.B) / 8 },
        { name: 'gavePerMeter', value: (v, r) => r.Mu / v.B },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.Mu },
        { name: 'usedAllowablePressure', value: (v, r) => (v.qa * v.B * r.arm ** 2) / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Weight over each square meter of base: footing 24(${v.t}) = ${g(24 * v.t)} kPa and soil 17(${v.H} − ${v.t}) = ${g(17 * (v.H - v.t))} kPa.`,
    `Net pressure: ${v.qa} − ${g(24 * v.t)} − ${g(17 * (v.H - v.t))} = ${say(r.qn)} kPa.`,
    `The size comes from the loads without factors: B² = (${v.PD} + ${v.PL})/${g(r.qn)} = ${g(r.Breq ** 2)} m², so B = ${say(r.Breq)} m.`,
    `P<sub>u</sub> = 1.2(${v.PD}) + 1.6(${v.PL}) = ${g(r.Pu)} kN. The weights of footing and soil press straight on the ground and bend nothing: q<sub>u</sub> = ${g(r.Pu)}/${v.B}² = ${g(r.qu)} kPa.`,
    `The footing sticks out (${v.B} − ${v.c})/2 = ${g(r.arm)} m from the column.`,
    `M<sub>u</sub> = q<sub>u</sub>B(arm)²/2 = ${g(r.qu)}(${v.B})(${g(r.arm)})²/2 = ${say(r.Mu)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 413.3.1.1: footing area from unfactored loads', 'NSCP 2015 Section 413.2.7.1: critical section for moment at the face of a concrete column'],

  // Hand-solved: 200 − 12 − 17 = 171; √5.848 = 2.42; 217.6(2.5)(1.05)²/2 = 299.9.
  reference_instance: { vars: { PD: 600, PL: 400, qa: 200, H: 1.5, t: 0.5, c: 0.4, B: 2.5 }, answers: ['171', '2.42', '300'] },

  status: 'verified',
  bank_version: null,
};
