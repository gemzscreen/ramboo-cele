// PSAD-RC-BALANCED-001 — balanced condition of a tied column: neutral axis, axial load, moment.
// Situation. Original scenario and wording (ROADMAP §3).
import { balancedColumn } from '../../../js/models/balancedColumn.js';
import { figBalancedColumn } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-BALANCED-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.short-columns',
  archetype: 'Balanced condition of a tied column: neutral axis, axial load, moment',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 300, max: 550, step: 50, unit: 'mm' },
    h: { min: 350, max: 650, step: 50, unit: 'mm' },
    dp: { min: 60, max: 75, step: 5, unit: 'mm' },
    As: { min: 900, max: 3000, step: 100, unit: 'mm²' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the depth is from 1 to 1.5 times the width', test: (v) => v.h >= v.b && v.h <= 1.5 * v.b },
    { rule: 'steel ratio from 1 to 3%', test: (v) => (2 * v.As) / (v.b * v.h) >= 0.01 && (2 * v.As) / (v.b * v.h) <= 0.03 },
    { rule: 'less than a quarter of the depth to the bars', test: (v) => v.dp < v.h / 4.5 },
  ],

  stem: 'A tied concrete column is {b} mm wide and {h} mm deep in the direction of bending. It has {As} mm² of bars near the compression face and another {As} mm² near the tension face, each with its centers {dp} mm from that face. The concrete has f\'<sub>c</sub> = {fc} MPa, and the bars have f<sub>y</sub> = 415 MPa and E<sub>s</sub> = 200 GPa. At the balanced condition the concrete reaches a strain of 0.003 just as the tension bars yield. Take the yield strain as f<sub>y</sub>/E<sub>s</sub>. Deduct the concrete that the compression bars displace.',

  figure: figBalancedColumn,
  model: balancedColumn,
  live: null,

  items: [
    {
      ask: 'Determine the depth of the neutral axis at the balanced condition.',
      pick: 'c', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveStressBlock', value: (v, r) => r.a },
        { name: 'usedWholeDepth', value: (v, r) => (600 * v.h) / 1015 },
        { name: 'usedStrain005', value: (v, r) => (3 * r.d) / 8 },
        { name: 'swappedStrains', value: (v, r) => (415 * r.d) / 1015 },
      ],
    },
    {
      ask: 'Determine the nominal axial load at the balanced condition.',
      pick: 'Pn', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutBars', value: (v, r) => r.Cc },
        { name: 'addedTension', value: (v, r) => r.Cc + r.Cs + r.T },
        { name: 'usedNeutralAxisAsBlock', value: (v, r) => (0.85 * v.fc * v.b * r.c) / 1000 + r.Cs - r.T },
        { name: 'usedAxialCapacity', value: (v, r) => (0.85 * v.fc * (v.b * v.h - 2 * v.As) + 2 * v.As * 415) / 1000 },
        { name: 'leftOutCompressionBars', value: (v, r) => r.Cc - r.T },
      ],
    },
    {
      ask: 'Determine the nominal moment about the middle of the column at the balanced condition.',
      pick: 'Mn', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutBars', value: (v, r) => (r.Cc * (v.h - r.a)) / 2000 },
        { name: 'leftOutConcrete', value: (v, r) => ((r.Cs + r.T) * (v.h / 2 - v.dp)) / 1000 },
        { name: 'subtractedTension', value: (v, r) => (r.Cc * (v.h - r.a)) / 2000 + ((r.Cs - r.T) * (v.h / 2 - v.dp)) / 1000 },
        { name: 'tookTensionSteel', value: (v, r) => r.Mn + (r.Pn * (r.d - v.h / 2)) / 1000 },
        { name: 'usedNeutralAxisAsBlock', value: (v, r) => (0.85 * v.fc * v.b * r.c * (v.h - r.c)) / 2e6 + ((r.Cs + r.T) * (v.h / 2 - v.dp)) / 1000 },
      ],
    },
  ],

  solution: (v, r) => [
    `d = ${v.h} − ${v.dp} = ${r.d} mm, and the yield strain is 415/200000 = 0.002075. By similar triangles c = 0.003d/(0.003 + 0.002075) = ${say(r.c)} mm.`,
    `a = 0.85c = ${g(r.a)} mm, so the concrete gives C<sub>c</sub> = 0.85(${v.fc})(${v.b})(${g(r.a)})/1000 = ${g(r.Cc)} kN.`,
    `Compression bars: 600(c − d')/c = ${g((600 * (r.c - v.dp)) / r.c)} MPa${r.fs >= 415 ? ', more than yield, so take 415 MPa' : ', below yield'}. C<sub>s</sub> = ${v.As}(${g(r.fs)} − ${g(0.85 * v.fc)})/1000 = ${g(r.Cs)} kN. Tension bars: T = ${v.As}(415)/1000 = ${g(r.T)} kN.`,
    `P<sub>n</sub> = ${g(r.Cc)} + ${g(r.Cs)} − ${g(r.T)} = ${say(r.Pn)} kN.`,
    `Moments about the middle: ${g(r.Cc)}(${v.h / 2} − ${g(r.a / 2)})/1000 + (${g(r.Cs)} + ${g(r.T)})(${v.h / 2 - v.dp})/1000 = ${say(r.Mn)} kN·m.`,
  ],

  refs: ['NSCP 2015 Section 422.2 — design assumptions for flexural and axial strength', 'Strain compatibility and equilibrium'],

  // Hand-solved: 600(335)/1015 = 198.03; 1602.46 + 455.11 − 498 = 1559.6; [1602.46(115.84) + 953.11(135)]/1000 = 314.3.
  reference_instance: { vars: { b: 400, h: 400, dp: 65, As: 1200, fc: 28 }, answers: ['198', '1560', '314'] },

  status: 'verified',
  bank_version: null,
};
