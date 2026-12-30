// PSAD-SOM-CANTPT-001 — cantilever loaded before its free end: two deflections, push that levels the end.
// Situation. Original scenario and wording (ROADMAP §3).
import { cantileverPoint } from '../../../js/models/cantileverPoint.js';
import { figCantileverPoint } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-CANTPT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-deflection',
  archetype: 'Cantilever loaded before its free end: two deflections, push that levels the end',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 2, max: 4, step: 0.5, unit: 'm' },
    a: { min: 1, max: 3, step: 0.25, unit: 'm' },
    P: { min: 15, max: 80, step: 5, unit: 'kN' },
    I: { min: 40, max: 200, step: 10, unit: '10⁶ mm⁴' },
  },
  constraints: [
    { rule: 'the load is between half and 0.8 of the length', test: (v) => v.a >= 0.5 * v.L && v.a <= 0.8 * v.L },
    { rule: 'the free end moves down 3 mm to one part in 180 of the length', test: (v) => { let r; try { r = cantileverPoint(v); } catch { return false; } return r.yb >= 3 && r.yb <= (1000 * v.L) / 180; } },
  ],

  stem: 'A steel cantilever {L} m long is fixed to a wall at one end and free at the other. A load of {P} kN acts downward {a} m from the wall. The moment of inertia of the beam is {I} × 10⁶ mm⁴ and E = 200 GPa. Neglect the weight of the beam.',

  figure: figCantileverPoint,
  model: cantileverPoint,
  live: null,

  items: [
    {
      ask: 'Determine the deflection of the beam at the load.',
      pick: 'ya', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveFreeEnd', value: (v, r) => r.yb },
        { name: 'usedWholeLength', value: (v, r) => (1000 * v.P * v.L ** 3) / 3 / r.EI },
        { name: 'usedUniformLoadFormula', value: (v, r) => (r.ya * 3) / 8 },
        { name: 'usedMomentFormula', value: (v, r) => 1.5 * r.ya },
      ],
    },
    {
      ask: 'Determine the deflection of the free end.',
      pick: 'yb', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveDeflectionAtLoad', value: (v, r) => r.ya },
        { name: 'movedInProportion', value: (v, r) => (r.ya * v.L) / v.a },
        { name: 'usedWholeLength', value: (v, r) => (1000 * v.P * v.L ** 3) / 3 / r.EI },
        { name: 'addedOnlySlope', value: (v, r) => 1000 * r.slope * (v.L - v.a) },
        { name: 'usedSlopeOverLength', value: (v, r) => r.ya + 1000 * r.slope * v.L },
      ],
    },
    {
      ask: 'What upward force at the free end brings that end back to its original level?',
      pick: 'R', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedLever', value: (v, r) => (v.P * v.a) / v.L },
        { name: 'usedDeflectionAtLoad', value: (v, r) => (3 * r.EI * r.ya) / (1000 * v.L ** 3) },
        { name: 'usedCube', value: (v, r) => (v.P * v.a ** 3) / v.L ** 3 },
        { name: 'usedLoadPoint', value: (v, r) => (3 * r.EI * r.yb) / (1000 * v.a ** 3) },
        { name: 'gaveHalf', value: (v, r) => v.P / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `EI = 200(${v.I}) = ${g(r.EI)} kN·m².`,
    `At the load: y = Pa³/(3EI) = ${v.P}(${v.a})³/[3(${g(r.EI)})] = ${g(r.ya / 1000)} m = ${say(r.ya)} mm.`,
    `Slope at the load: Pa²/(2EI) = ${v.P}(${v.a})²/[2(${g(r.EI)})] = ${g(r.slope)} rad. The beam is straight from there to the free end.`,
    `Free end: ${g(r.ya)} + ${g(r.slope)}(${g(1000 * (v.L - v.a))}) = ${say(r.yb)} mm.`,
    `An upward force R at the free end lifts it by RL³/(3EI). R = 3(${g(r.EI)})(${g(r.yb / 1000)})/${v.L}³ = ${say(r.R)} kN.`,
  ],

  refs: ['Beam deflection: cantilever formulas and superposition'],

  // Hand-solved: EI 16 000; 320/48 = 6.667; slope 0.005, + 5 = 11.67; 48 000(0.011667)/27 = 20.7.
  reference_instance: { vars: { L: 3, a: 2, P: 40, I: 80 }, answers: ['6.67', '11.7', '20.7'] },

  status: 'verified',
  bank_version: null,
};
