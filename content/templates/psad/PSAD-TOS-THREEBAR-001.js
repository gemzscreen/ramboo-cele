// PSAD-TOS-THREEBAR-001 — three-bar truss: force in the tie, movement of the roller, deflection of the top joint.
// Situation. Original scenario and wording (ROADMAP §3).
import { triangleTruss } from '../../../js/models/triangleTruss.js';
import { figTriangleTruss } from '../../../js/figures/hingesAndStuds.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-TOS-THREEBAR-001',
  subject: 'PSAD',
  topic: 'Theory of Structures',
  topic_id: 'psad.theory-of-structures',
  subtopic_id: 'psad.theory-of-structures.energy-deflections',
  archetype: 'Three-bar truss: force in the tie, movement of the roller, deflection of the top joint',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    P: { min: 60, max: 240, step: 10, unit: 'kN' },
    a: { min: 2, max: 5, step: 0.5, unit: 'm' },
    h: { min: 1.5, max: 4, step: 0.5, unit: 'm' },
    A: { min: 800, max: 2400, step: 100, unit: 'mm²' },
  },
  constraints: [
    { rule: 'the stress in the bars stays below 120 MPa', test: (v) => { let r; try { r = triangleTruss(v); } catch { return false; } return (1000 * r.S) / v.A <= 120 && v.h / v.a >= 0.5 && v.h / v.a <= 1.4; } },
  ],

  stem: 'A truss of three steel bars has the shape of a triangle that is the same on both sides. Its lower joints lie {a} m to the left and {a} m to the right of the top joint and {h} m below it. The left one is on a pin and the right one on a roller. The top joint carries a vertical load of {P} kN. Every bar has an area of {A} mm² and E = 200 GPa. The inclined bars do not buckle.',

  figure: figTriangleTruss,
  model: triangleTruss,
  live: null,

  items: [
    {
      ask: 'Determine the force in the level bar.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveInclinedBar', value: (v, r) => r.S },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.T },
        { name: 'invertedSlope', value: (v, r) => (v.P * v.h) / (2 * v.a) },
        { name: 'gaveReaction', value: (v, r) => v.P / 2 },
        { name: 'usedLengthOfBar', value: (v, r) => (v.P * v.a) / (2 * r.L) },
        { name: 'usedWholeSpanAndLoad', value: (v, r) => 4 * r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.05 * Math.abs(r.T),
    },
    {
      ask: 'How far does the roller move?',
      pick: 'roll', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedHalfOfBar', value: (v, r) => r.roll / 2 },
        { name: 'usedInclinedBar', value: (v, r) => (r.roll * r.S * r.L) / (2 * r.T * v.a) },
        { name: 'leftOutHalfOfLoad', value: (v, r) => 2 * r.roll },
        { name: 'usedReaction', value: (v, r) => (r.roll * v.P) / (2 * r.T) },
        { name: 'gaveTopJoint', value: (v, r) => r.down },
        { name: 'usedForceOfInclinedBar', value: (v, r) => (r.roll * r.S) / r.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.roll) >= 0.05 * Math.abs(r.roll),
    },
    {
      ask: 'How far does the top joint move down?',
      pick: 'down', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutTie', value: (v, r) => r.down - (r.T * r.roll) / v.P },
        { name: 'tookInclinedShortening', value: (v, r) => (5 * r.S * r.L) / v.A },
        { name: 'countedOneInclinedBar', value: (v, r) => (5 * (r.S * r.S * r.L + 2 * r.T * r.T * v.a)) / (v.P * v.A) },
        { name: 'gaveRoller', value: (v, r) => r.roll },
        { name: 'leftOutUnitForce', value: (v, r) => 2 * r.down },
        { name: 'tookTieOnly', value: (v, r) => (r.T * r.roll) / v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.down) >= 0.05 * Math.abs(r.down),
    },
  ],

  solution: (v, r) => [
    `Inclined bars: √(${v.a}² + ${v.h}²) = ${g(r.L)} m. Each reaction is ${v.P / 2} kN, so the inclined bars carry ${v.P / 2}(${g(r.L)})/${v.h} = ${g(r.S)} kN in compression and the level bar ${v.P / 2}(${v.a})/${v.h} = ${say(r.T)} kN in tension.`,
    `The roller moves by the stretch of the level bar: ${g(r.T)}(1000)(${2000 * v.a})/[${v.A}(200,000)] = ${say(r.roll)} mm.`,
    `Virtual work with a unit load at the top joint, n = S/${v.P}: δ = Σ nSL/(AE) = [2(${g(r.S)})²(${g(r.L)}) + (${g(r.T)})²(${2 * v.a})](10⁶)/[${v.P}(${v.A})(200,000)] = ${say(r.down)} mm.`,
  ],

  refs: ['Theory of structures: deflection of trusses by virtual work'],

  // Hand-solved: 60(4)/3 = 80.0; 80(8)/300 = 2.13; (100,000 + 51,200)/36,000 = 4.20.
  reference_instance: { vars: { P: 120, a: 4, h: 3, A: 1500 }, answers: ['80.0', '2.13', '4.20'] },

  status: 'verified',
  bank_version: null,
};
