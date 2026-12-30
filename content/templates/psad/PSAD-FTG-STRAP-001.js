// PSAD-FTG-STRAP-001 — strap footing at a lot line: soil force, length of the outer footing, side of the inner one.
// Situation. Original scenario and wording (ROADMAP §3).
import { strapFooting } from '../../../js/models/strapFooting.js';
import { figStrapFooting } from '../../../js/figures/strapsAndSwings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-FTG-STRAP-001',
  subject: 'PSAD',
  topic: 'Footings',
  topic_id: 'psad.footings',
  subtopic_id: 'psad.footings.combined-footings',
  archetype: 'Strap footing at a lot line: soil force, length of the outer footing, side of the inner one',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    P1: { min: 400, max: 1000, step: 50, unit: 'kN' },
    P2: { min: 700, max: 1500, step: 50, unit: 'kN' },
    S: { min: 5, max: 8, step: 0.5, unit: 'm' },
    c: { min: 0.3, max: 0.5, step: 0.05, unit: 'm' },
    B: { min: 1.4, max: 2.4, step: 0.1, unit: 'm' },
    q: { min: 100, max: 240, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the outer footing is 0.8 to 2.5 times as long as wide', test: (v) => { let r; try { r = strapFooting(v); } catch { return false; } return r.L1 >= 0.8 * v.B && r.L1 <= 2.5 * v.B; } },
    { rule: 'the footings stay apart', test: (v) => { let r; try { r = strapFooting(v); } catch { return false; } return v.S - r.e - v.B / 2 - r.side / 2 >= 0.8; } },
    { rule: 'the shift of load shows', test: (v) => { let r; try { r = strapFooting(v); } catch { return false; } return r.R1 >= 1.08 * v.P1; } },
  ],

  stem: 'An outer column, {c} m wide, stands with its outer face at the lot line and carries {P1:comma} kN. An inner column {S} m away, center to center, carries {P2:comma} kN. Each has its own footing, and a stiff strap beam that does not touch the soil joins the two. The outer footing starts at the lot line and is {B} m wide in the direction of the strap. The inner footing is square and centered under its column. The net allowable soil pressure is {q} kPa. Make the pressure under both footings equal to it, and neglect the weight of the strap.',

  figure: figStrapFooting,
  model: strapFooting,
  live: null,

  items: [
    {
      ask: 'Determine the force of the soil on the outer footing.',
      pick: 'R1', unit: 'kN', sig: 3,
      distractors: [
        { name: 'gaveColumnLoad', value: (v, r) => v.P1 },
        { name: 'subtractedShift', value: (v, r) => 2 * v.P1 - r.R1 },
        { name: 'usedHalfWidthAsArm', value: (v, r) => (v.P1 * v.S) / (v.S - v.B / 2) },
        { name: 'usedWholeWidthAsArm', value: (v, r) => (v.P1 * v.S) / (v.S - (v.B - v.c)) },
        { name: 'sharedEqually', value: (v, r) => (v.P1 + v.P2) / 2 },
        { name: 'addedShiftToArm', value: (v, r) => (v.P1 * v.S) / (v.S + r.e) },
      ],
    },
    {
      ask: 'Determine the length of the outer footing along the lot line.',
      pick: 'L1', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedColumnLoad', value: (v, r) => v.P1 / (v.q * v.B) },
        { name: 'madeItSquare', value: (v, r) => Math.sqrt(r.R1 / v.q) },
        { name: 'usedInnerForce', value: (v, r) => r.R2 / (v.q * v.B) },
        { name: 'subtractedColumn', value: (v, r) => r.R1 / (v.q * (v.B - v.c)) },
        { name: 'subtractedShift', value: (v, r) => (2 * v.P1 - r.R1) / (v.q * v.B) },
        { name: 'gaveArea', value: (v, r) => r.R1 / v.q },
      ],
    },
    {
      ask: 'Determine the side of the inner footing.',
      pick: 'side', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedColumnLoad', value: (v, r) => Math.sqrt(v.P2 / v.q) },
        { name: 'addedShift', value: (v, r) => Math.sqrt((v.P2 + r.R1 - v.P1) / v.q) },
        { name: 'usedOuterForce', value: (v, r) => Math.sqrt(r.R1 / v.q) },
        { name: 'usedMeanLoad', value: (v, r) => Math.sqrt((v.P1 + v.P2) / (2 * v.q)) },
        { name: 'usedWholeLoad', value: (v, r) => Math.sqrt((v.P1 + v.P2) / v.q) },
        { name: 'usedSameWidth', value: (v, r) => r.R2 / (v.q * v.B) },
      ],
    },
  ],

  solution: (v, r) => [
    `The soil force acts at the middle of the outer footing, ${g(v.B / 2)} m from the lot line. The column acts ${g(v.c / 2)} m from it. The gap is e = ${g(r.e)} m.`,
    `Moments about the inner column: R<sub>1</sub>(${v.S} − ${g(r.e)}) = ${v.P1}(${v.S}), so R<sub>1</sub> = ${say(r.R1)} kN.`,
    `Length: ${g(r.R1)}/[${v.q}(${v.B})] = ${say(r.L1)} m.`,
    `The strap lifts the inner column a little: R<sub>2</sub> = ${v.P1} + ${v.P2} − ${g(r.R1)} = ${g(r.R2)} kN.`,
    `Side: √(${g(r.R2)}/${v.q}) = ${say(r.side)} m.`,
  ],

  refs: ['Foundation design: strap (cantilever) footings'],

  // Hand-solved: e = 1: 600(6)/5 = 720; 720/[150(2.4)] = 2.00; √(780/150) = 2.28.
  reference_instance: { vars: { P1: 600, P2: 900, S: 6, c: 0.4, B: 2.4, q: 150 }, answers: ['720', '2.00', '2.28'] },

  status: 'verified',
  bank_version: null,
};
