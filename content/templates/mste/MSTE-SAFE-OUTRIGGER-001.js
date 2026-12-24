// MSTE-SAFE-OUTRIGGER-001 — mobile crane: side of the square mat under an outrigger.
// Single item. Original scenario and wording (ROADMAP §3).
import { outriggerMat } from '../../../js/models/outriggerMat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-OUTRIGGER-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Mobile crane: side of the square mat under an outrigger',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    W: { min: 240, max: 600, step: 20, unit: 'kN' },
    P: { min: 30, max: 150, step: 10, unit: 'kN' },
    s: { min: 60, max: 80, step: 5, unit: '%' },
    qa: { min: 100, max: 200, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the load is less than a third of the crane', test: (v) => v.P <= v.W / 3 },
  ],

  stem: 'A mobile crane weighs {W} kN with its counterweight. It will lift {P} kN, slings and hook included. In the worst position of the boom, one outrigger carries {s}% of the total weight. The ground may take a pressure of {qa} kPa. A stiff square mat goes under each outrigger. Neglect the weight of the mat.',

  figure: null,
  model: outriggerMat,
  live: null,

  items: [
    {
      ask: 'Determine the least side of the mat.',
      pick: 'b', unit: 'm', sig: 3,
      distractors: [
        { name: 'leftOutLoad', value: (v, r) => Math.sqrt((v.W * v.s) / 100 / v.qa) },
        { name: 'leftOutCrane', value: (v, r) => Math.sqrt((v.P * v.s) / 100 / v.qa) },
        { name: 'sharedByFour', value: (v, r) => Math.sqrt((v.W + v.P) / 4 / v.qa) },
        { name: 'usedWholeWeight', value: (v, r) => Math.sqrt((v.W + v.P) / v.qa) },
        { name: 'usedRoundMat', value: (v, r) => Math.sqrt((4 * r.A) / Math.PI) },
        { name: 'gaveArea', value: (v, r) => r.A },
        { name: 'usedTwoOutriggers', value: (v, r) => Math.sqrt((v.W + v.P) / 2 / v.qa) },
        { name: 'gaveHalfSide', value: (v, r) => r.b / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.b) >= 0.05 * Math.abs(r.b),
    },
  ],

  solution: (v, r) => [
    `Total weight: ${v.W} + ${v.P} = ${v.W + v.P} kN. The worst outrigger carries ${v.s / 100}(${v.W + v.P}) = ${g(r.R)} kN.`,
    `Area of the mat: ${g(r.R)}/${v.qa} = ${g(r.A)} m².`,
    `Side: √${g(r.A)} = ${say(r.b)} m.`,
  ],

  refs: ['Occupational safety: setting up mobile cranes'],

  // Hand-solved: √(315/150) = 1.45.
  reference_instance: { vars: { W: 360, P: 90, s: 70, qa: 150 }, answers: ['1.45'] },

  status: 'verified',
  bank_version: null,
};
