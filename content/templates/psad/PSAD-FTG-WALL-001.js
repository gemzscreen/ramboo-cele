// PSAD-FTG-WALL-001 — strip footing below a concrete wall: width, factored moment at the wall, factored shear at d.
// Situation. Original scenario and wording (ROADMAP §3).
import { wallFooting } from '../../../js/models/wallFooting.js';
import { figWallFooting } from '../../../js/figures/designSections.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-FTG-WALL-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.wall-footings',
  archetype: 'Strip footing below a concrete wall: width, factored moment at the wall, factored shear at d',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 120, max: 240, step: 10, unit: 'kN/m' },
    Lv: { min: 50, max: 130, step: 10, unit: 'kN/m' },
    q: { min: 120, max: 200, step: 10, unit: 'kPa' },
    B: { min: 1.2, max: 2.8, step: 0.1, unit: 'm' },
    t: { min: 0.2, max: 0.3, step: 0.05, unit: 'm' },
    d: { min: 0.2, max: 0.35, step: 0.05, unit: 'm' },
  },
  constraints: [
    { rule: 'the width provided is the needed width rounded up to 0.1 m', test: (v) => { const need = (v.D + v.Lv) / v.q; return v.B - need >= 0.01 && v.B - need <= 0.1; } },
    { rule: 'the critical section for shear is well inside the footing', test: (v) => (v.B - v.t) / 2 >= v.d + 0.2 },
  ],

  stem: 'A reinforced concrete wall {t} m thick brings a dead load of {D} kN/m and a live load of {Lv} kN/m to a strip footing at its center. The net allowable soil pressure is {q} kPa. The footing is made {B} m wide, with an effective depth of {d} m. For strength, use the NSCP 2015 combination 1.2D + 1.6L. Work on a strip 1 m long.',

  figure: figWallFooting,
  model: wallFooting,
  live: null,

  items: [
    {
      ask: 'What is the least width of footing for the soil pressure?',
      pick: 'need', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedFactoredLoads', value: (v, r) => r.wu / v.q },
        { name: 'usedDeadLoadOnly', value: (v, r) => v.D / v.q },
        { name: 'madeItSquare', value: (v, r) => Math.sqrt((v.D + v.Lv) / v.q) },
        { name: 'addedTheWall', value: (v, r) => (v.D + v.Lv) / v.q + v.t },
      ],
    },
    {
      ask: 'Determine the factored moment at the face of the wall.',
      pick: 'Mu', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'tookMomentAtCenter', value: (v, r) => (r.qu * (v.B / 2) ** 2) / 2 },
        { name: 'usedServiceLoads', value: (v, r) => (((v.D + v.Lv) / v.B) * r.arm ** 2) / 2 },
        { name: 'usedMasonryWallSection', value: (v, r) => (r.qu * (r.arm + v.t / 4) ** 2) / 2 },
        { name: 'leftOutHalf', value: (v, r) => r.qu * r.arm ** 2 },
        { name: 'usedAllowablePressure', value: (v, r) => (v.q * r.arm ** 2) / 2 },
      ],
    },
    {
      ask: 'Determine the factored shear at the critical section for one-way shear.',
      pick: 'Vu', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookShearAtTheFace', value: (v, r) => r.qu * r.arm },
        { name: 'usedHalfOfDepth', value: (v, r) => r.qu * (r.arm - v.d / 2) },
        { name: 'usedServiceLoads', value: (v, r) => ((v.D + v.Lv) / v.B) * (r.arm - v.d) },
        { name: 'measuredFromCenter', value: (v, r) => r.qu * (v.B / 2 - v.d) },
        { name: 'addedBothSides', value: (v, r) => 2 * r.Vu },
      ],
    },
  ],

  solution: (v, r) => [
    `The soil pressure is checked with service loads: B = (${v.D} + ${v.Lv})/${v.q} = ${f(r.need)} m. The ${v.B} m provided is enough.`,
    `Factored pressure: q<sub>u</sub> = [1.2(${v.D}) + 1.6(${v.Lv})]/${v.B} = ${g(r.wu)}/${v.B} = ${g(r.qu)} kPa.`,
    `The footing projects (${v.B} − ${v.t})/2 = ${g(r.arm)} m from the face of the wall. Moment at the face: ${g(r.qu)}(${g(r.arm)})²/2 = ${f(r.Mu)} kN·m per meter.`,
    `One-way shear is taken at d from the face: ${g(r.qu)}(${g(r.arm)} − ${v.d}) = ${f(r.Vu)} kN per meter.`,
  ],

  refs: ['NSCP 2015 Sections 413.2.7 and 407.4.3.2 — critical sections for moment and one-way shear', 'NSCP 2015 Section 203.3.1 — combination 1.2D + 1.6L'],

  // Hand-solved: B = 280/180 = 1.556; qu = 376/1.6 = 235; arm 0.65; Mu = 235(0.4225)/2 = 49.64; Vu = 235(0.40) = 94.0.
  reference_instance: { vars: { D: 180, Lv: 100, q: 180, B: 1.6, t: 0.3, d: 0.25 }, answers: ['1.56', '49.6', '94.0'] },

  status: 'verified',
  bank_version: null,
};
