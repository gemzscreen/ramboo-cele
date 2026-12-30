// PSAD-EM-TOWERCRANE-001 — tower crane without anchors: moment without a load, moment with a load, load that tips it.
// Situation. Original scenario and wording (ROADMAP §3).
import { towerCrane } from '../../../js/models/towerCrane.js';
import { figTowerCrane } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-EM-TOWERCRANE-001',
  subject: 'PSAD',
  topic: 'Engineering Mechanics',
  topic_id: 'psad.engineering-mechanics',
  subtopic_id: 'psad.engineering-mechanics.force-systems-equilibrium',
  archetype: 'Tower crane without anchors: moment without a load, moment with a load, load that tips it',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 400, max: 900, step: 20, unit: 'kN' },
    C: { min: 100, max: 220, step: 10, unit: 'kN' },
    J: { min: 30, max: 70, step: 5, unit: 'kN' },
    c: { min: 9, max: 13, step: 0.5, unit: 'm' },
    j: { min: 14, max: 20, step: 1, unit: 'm' },
    b: { min: 2.5, max: 3.5, step: 0.25, unit: 'm' },
    r: { min: 24, max: 40, step: 1, unit: 'm' },
    P: { min: 25, max: 80, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'the counterweight is heavier than the arm needs, and the load turns the crane forward', test: (v) => { let r; try { r = towerCrane(v); } catch { return false; } return r.B >= 150 && r.M >= 0.15 * r.B && (v.W + v.C + v.J) * v.b >= 2 * r.B; } },
    { rule: 'the crane does not tip', test: (v) => { let r; try { r = towerCrane(v); } catch { return false; } return v.P <= 0.85 * r.Pt; } },
    { rule: 'the load lies beyond the center of the arm', test: (v) => v.r >= v.j + 6 },
  ],

  stem: 'A tower crane stands freely on a square base. The base, the ballast on it and the mast weigh {W} kN, and their center is on the middle line of the mast. The counterweight and its short arm weigh {C} kN, with their center {c} m behind this line. The long arm weighs {J} kN, with its center {j} m in front of the line. The crane lifts {P} kN at a reach of {r} m from the line. The edge of the base is {b} m from the line on each side. There is no wind.',

  figure: figTowerCrane,
  model: towerCrane,
  live: null,

  items: [
    {
      ask: 'Without a load, what net moment about the middle line turns the crane toward the counterweight?',
      pick: 'B', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'counterweightOnly', value: (v, r) => v.C * v.c },
        { name: 'added', value: (v, r) => v.C * v.c + v.J * v.j },
        { name: 'armOnly', value: (v, r) => v.J * v.j },
        { name: 'meanArms', value: (v, r) => (v.C - v.J) * v.c },
        { name: 'swapped', value: (v, r) => Math.abs(v.C * v.j - v.J * v.c) },
        { name: 'aboutEdge', value: (v, r) => v.C * (v.c - v.b) - v.J * (v.j + v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.B) >= 0.03 * r.B,
    },
    {
      ask: 'With the load, what net moment about the middle line turns the crane toward the load?',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'loadOnly', value: (v, r) => v.P * v.r },
        { name: 'added', value: (v, r) => v.P * v.r + r.B },
        { name: 'leftOutArm', value: (v, r) => v.P * v.r - v.C * v.c },
        { name: 'noCounterweight', value: (v, r) => v.P * v.r + v.J * v.j },
        { name: 'fromEdge', value: (v, r) => v.P * (v.r - v.b) - r.B },
        { name: 'counterweightTwice', value: (v, r) => v.P * v.r - v.J * v.j },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'At this reach, what load would tip the crane over the front edge of its base?',
      pick: 'Pt', unit: 'kN', sig: 3,
      distractors: [
        { name: 'aboutMiddle', value: (v, r) => r.B / v.r },
        { name: 'reachFromMiddle', value: (v, r) => (r.Pt * (v.r - v.b)) / v.r },
        { name: 'leftOutBase', value: (v, r) => (v.C * (v.c + v.b) + v.J * (v.b - v.j)) / (v.r - v.b) },
        { name: 'leftOutArm', value: (v, r) => (v.W * v.b + v.C * (v.c + v.b)) / (v.r - v.b) },
        { name: 'wholeBase', value: (v, r) => (2 * v.W * v.b + v.C * (v.c + 2 * v.b) + v.J * (2 * v.b - v.j)) / (v.r - 2 * v.b) },
        { name: 'baseAndLoadOnly', value: (v, r) => (v.W * v.b) / (v.r - v.b) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pt) >= 0.03 * r.Pt,
    },
  ],

  solution: (v, r) => [
    `${v.C}(${v.c}) − ${v.J}(${v.j}) = ${say(r.B)} kN·m. A crane leans back a little when it is empty.`,
    `${v.P}(${v.r}) − ${g(r.B)} = ${say(r.M)} kN·m. The counterweight cancels a part of the moment of the load. So the mast bends backward when the crane is empty and forward when it is loaded.`,
    `Moments about the front edge, ${v.b} m from the middle: ${v.W}(${v.b}) + ${v.C}(${v.c} + ${v.b}) − ${v.J}(${v.j} − ${v.b}) = P(${v.r} − ${v.b}). P = ${g(r.Pt * (v.r - v.b))}/${g(v.r - v.b)} = ${say(r.Pt)} kN. The allowed load is far smaller, because wind and a sudden stop also turn the crane.`,
  ],

  refs: ['Engineering mechanics: equilibrium, overturning'],

  // Hand-solved: 900; 700; 3360/29.
  reference_instance: { vars: { W: 600, C: 170, J: 50, c: 10, j: 16, b: 3, r: 32, P: 50 }, answers: ['900', '700', '116'] },

  status: 'verified',
  bank_version: null,
};
