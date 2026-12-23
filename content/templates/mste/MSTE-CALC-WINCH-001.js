// MSTE-CALC-WINCH-001 — work to wind up part of a hanging chain with its load.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { winchWork } from '../../../js/models/winchWork.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CALC-WINCH-001',
  subject: 'MSTE',
  topic: 'Calculus',
  topic_id: 'mste.calculus',
  subtopic_id: 'mste.calculus.integration-applications',
  archetype: 'Work to wind up part of a hanging chain with its load',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 2, max: 12, step: 0.5, unit: 'kN' },
    w: { min: 40, max: 150, step: 5, unit: 'N/m' },
    L: { min: 40, max: 100, step: 5, unit: 'm' },
    x: { min: 20, max: 80, step: 5, unit: 'm' },
  },
  constraints: [
    { rule: 'part of the chain still hangs at the end', test: (v) => v.x <= 0.8 * v.L && v.x >= 0.4 * v.L },
    { rule: 'the chain matters', test: (v) => { let r; try { r = winchWork(v); } catch { return false; } return r.cable >= 0.2 * r.load; } },
  ],

  stem: 'A winch at the top of a deep shaft holds a load of {W} kN on {L} m of heavy steel chain that hangs straight down. The chain weighs {w} N for each meter.',

  figure: null,
  model: winchWork,
  live: null,

  items: [
    {
      ask: 'How much work does the winch do to wind up {x} m of the chain?',
      pick: 'U', unit: 'kJ', sig: 3,
      distractors: [
        { name: 'leftOutCable', value: (v, r) => r.load },
        { name: 'liftedWholeCable', value: (v, r) => r.load + (v.w * v.L * v.x) / 1000 },
        { name: 'woundAllUp', value: (v, r) => v.W * v.L + (v.w * v.L * v.L) / 2000 },
        { name: 'usedWoundCableOnly', value: (v, r) => r.load + (v.w * v.x * v.x) / 2000 },
        { name: 'tookHalfOfHangingCable', value: (v, r) => r.load + (v.w * v.L * v.x) / 2000 },
        { name: 'usedCableLeft', value: (v, r) => r.load + (v.w * (v.L - v.x) * v.x) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `When s meters are wound up, ${v.L} − s meters still hang. The force is ${v.W} + ${v.w / 1000}(${v.L} − s) kN.`,
    `Work: ∫ F ds from 0 to ${v.x} = ${v.W}(${v.x}) + ${v.w / 1000}[${v.L}(${v.x}) − ${v.x}²/2].`,
    `= ${g(r.load)} + ${g(r.cable)} = ${say(r.U)} kJ.`,
  ],

  refs: ['Integral calculus: work of a variable force'],

  // Hand-solved: 5(40) + 0.05(2400 − 800) = 200 + 80 = 280.
  reference_instance: { vars: { W: 5, w: 50, L: 60, x: 40 }, answers: ['280'] },

  status: 'verified',
  bank_version: null,
};
