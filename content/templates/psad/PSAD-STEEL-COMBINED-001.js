// PSAD-STEEL-COMBINED-001 — steel beam-column, interaction equation.
// Situation. Original scenario and wording (ROADMAP §3).
import { beamColumn } from '../../../js/models/beamColumn.js';
import { formatSig, say } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'PSAD-STEEL-COMBINED-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.beam-columns',
  archetype: 'Beam-column by the interaction equation: ratio, largest moment, largest load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Pu: { min: 200, max: 1200, step: 50, unit: 'kN' },
    Pc: { min: 1000, max: 2500, step: 100, unit: 'kN' },
    Mu: { min: 50, max: 300, step: 10, unit: 'kN·m' },
    Mc: { min: 200, max: 500, step: 20, unit: 'kN·m' },
  },
  constraints: [
    { rule: 'axial ratio between 0.25 and 0.65', test: (v) => v.Pu / v.Pc >= 0.25 && v.Pu / v.Pc <= 0.65 },
    { rule: 'interaction value between 0.6 and 0.95', test: (v) => { const r = beamColumn(v); return r.ratio >= 0.6 && r.ratio <= 0.95; } },
    { rule: 'moment ratio between 0.2 and 0.6', test: (v) => v.Mu / v.Mc >= 0.2 && v.Mu / v.Mc <= 0.6 },
  ],

  stem: 'A steel column in the frame of an evacuation centre carries a factored axial compression of {Pu} kN together with a factored moment of {Mu} kN·m about its strong axis. The moment already includes second-order effects. '
    + 'By LRFD the design strengths of the column are φ<sub>c</sub>P<sub>n</sub> = {Pc} kN in compression and φ<sub>b</sub>M<sub>n</sub> = {Mc} kN·m in bending about the strong axis. There is no moment about the weak axis. Use the interaction equations of NSCP 2015 for doubly symmetric members.',

  figure: null,
  model: beamColumn,
  live: null,

  items: [
    {
      ask: 'Determine the value of the interaction equation for this column.',
      pick: 'ratio', unit: '', sig: 3,
      distractors: [
        { name: 'addedTheTwoRatios', value: (v, r) => r.rp + r.rm },
        { name: 'usedEquationForSmallAxialLoad', value: (v, r) => r.rp / 2 + r.rm },
        { name: 'appliedEightNinthsToTheLoad', value: (v, r) => (8 * r.rp) / 9 + r.rm },
        { name: 'gaveTheAxialRatio', value: (v, r) => r.rp },
        { name: 'halvedTheMoment', value: (v, r) => r.rp + r.rm / 2 },
      ],
    },
    {
      ask: 'With the same axial load, determine the largest factored moment about the strong axis that the column can carry.',
      pick: 'Mmax', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'usedStraightAddition', value: (v, r) => (1 - r.rp) * v.Mc },
        { name: 'usedEquationForSmallAxialLoad', value: (v, r) => (1 - r.rp / 2) * v.Mc },
        { name: 'invertedTheFactor', value: (v, r) => (8 / 9) * (1 - r.rp) * v.Mc },
        { name: 'scaledTheMoment', value: (v, r) => v.Mu / r.ratio },
        { name: 'gaveTheFullStrength', value: (v, r) => v.Mc },
      ],
    },
    {
      ask: 'With the same moment, determine the largest factored axial load that the column can carry.',
      pick: 'Pmax', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedStraightAddition', value: (v, r) => (1 - r.rm) * v.Pc },
        { name: 'usedEquationForSmallAxialLoad', value: (v, r) => 2 * (1 - r.rm) * v.Pc },
        { name: 'scaledTheLoad', value: (v, r) => v.Pu / r.ratio },
        { name: 'invertedTheFactor', value: (v, r) => (1 - (9 * r.rm) / 8) * v.Pc },
        { name: 'gaveTheFullStrength', value: (v, r) => v.Pc },
      ],
    },
  ],

  solution: (v, r) => [
    `Axial ratio: P<sub>u</sub>/(φ<sub>c</sub>P<sub>n</sub>) = ${v.Pu}/${v.Pc} = ${g(r.rp)}. It is at least 0.2, so the equation is P<sub>u</sub>/(φP<sub>n</sub>) + (8/9)[M<sub>u</sub>/(φM<sub>n</sub>)] ≤ 1.0.`,
    `Moment ratio: ${v.Mu}/${v.Mc} = ${g(r.rm)}. Interaction value: ${g(r.rp)} + (8/9)(${g(r.rm)}) = ${f(r.ratio)}, less than 1, so the column is adequate.`,
    `Same axial load: (8/9)(M<sub>u</sub>/${v.Mc}) = 1 − ${g(r.rp)}, so M<sub>u</sub> = (9/8)(${g(1 - r.rp)})(${v.Mc}) = ${say(r.Mmax)} kN·m.`,
    `Same moment: P<sub>u</sub> = ${v.Pc}[1 − (8/9)(${g(r.rm)})] = ${say(r.Pmax)} kN. This is ${g(r.Pmax / v.Pc)} of the compressive strength, still at least 0.2, so the same equation applies.`,
  ],

  refs: ['NSCP 2015 Section 508.1: P_r/P_c + (8/9)(M_r/M_c) ≤ 1.0 when P_r/P_c ≥ 0.2'],

  // Hand-solved: 0.4 + (8/9)(0.35) = 0.7111; M = 1.125(0.6)(400) = 270; P = 1500(1 - 0.31111) = 1033.3.
  reference_instance: { vars: { Pu: 600, Pc: 1500, Mu: 140, Mc: 400 }, answers: ['0.711', '270', '1030'] },

  status: 'verified',
  bank_version: null,
};
