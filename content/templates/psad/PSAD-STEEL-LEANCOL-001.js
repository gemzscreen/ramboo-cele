// PSAD-STEEL-LEANCOL-001 — column that also holds its neighbors upright: load that sways the frame, safety, effective length factor.
// Situation. Original scenario and wording (ROADMAP §3).
import { leaningFrame } from '../../../js/models/leaningFrame.js';
import { figLeaningFrame } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-LEANCOL-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Column that also holds its neighbors upright: load that sways the frame, safety, effective length factor',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 4, max: 7, step: 0.5, unit: 'm' },
    I: { min: 80, max: 300, step: 10, unit: '×10⁶ mm⁴' },
    P: { min: 200, max: 900, step: 50, unit: 'kN' },
    Q: { min: 200, max: 1500, step: 50, unit: 'kN' },
  },
  constraints: [
    { rule: 'the frame has a safety of 1.6 to 5', test: (v) => { let r; try { r = leaningFrame(v); } catch { return false; } return r.F >= 1.6 && r.F <= 5; } },
    { rule: 'the other columns carry a fair share', test: (v) => v.Q >= 0.5 * v.P && v.Q <= 3 * v.P },
  ],

  stem: 'The columns of a steel shed are {h} m high. Only the first column is fixed at its foot. All the others are pinned at both ends, and light beams pin the tops together. Nothing else stops the roof from moving sideways in the plane of the frame. The fixed column has I = {I} × 10⁶ mm⁴ in this plane and E = 200 GPa. It carries {P} kN, and the others carry {Q} kN in all. Take the whole load as if it stood on the fixed column, and let the columns stay elastic.',

  figure: figLeaningFrame,
  model: leaningFrame,
  live: null,

  items: [
    {
      ask: 'What total load on the frame would make it buckle sideways?',
      pick: 'Pc', unit: 'kN', sig: 3,
      distractors: [
        { name: 'bothEndsPinned', value: (v, r) => 4 * r.Pc },
        { name: 'fixedAndPinned', value: (v, r) => (4 * r.Pc) / 0.49 },
        { name: 'bothEndsFixed', value: (v, r) => 16 * r.Pc },
        { name: 'usedTwo', value: (v, r) => 2 * r.Pc },
        { name: 'leftOutPi', value: (v, r) => r.Pc / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pc) >= 0.03 * r.Pc,
    },
    {
      ask: 'Determine the factor of safety of the frame against buckling sideways.',
      pick: 'F', unit: '', sig: 3,
      distractors: [
        { name: 'ownLoadOnly', value: (v, r) => r.Pc / v.P },
        { name: 'othersOnly', value: (v, r) => r.Pc / v.Q },
        { name: 'bothEndsPinned', value: (v, r) => 4 * r.F },
        { name: 'usedDifference', value: (v, r) => (r.Pc - v.Q) / v.P },
        { name: 'meanLoad', value: (v, r) => (2 * r.Pc) / (v.P + v.Q) },
        { name: 'usedTwo', value: (v, r) => r.F / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'For the check of the fixed column under its own {P} kN alone, what effective length factor K gives the same safety?',
      pick: 'K', unit: '', sig: 3,
      distractors: [
        { name: 'cantilever', value: (v, r) => 2 },
        { name: 'leftOutRoot', value: (v, r) => (2 * (v.P + v.Q)) / v.P },
        { name: 'othersOverOwn', value: (v, r) => 2 * Math.sqrt(v.Q / v.P) },
        { name: 'halfFactor', value: (v, r) => r.K / 2 },
        { name: 'inverted', value: (v, r) => 2 * Math.sqrt(v.P / (v.P + v.Q)) },
        { name: 'added', value: (v, r) => 2 + v.Q / v.P },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.K) >= 0.03 * r.K,
    },
  ],

  solution: (v, r) => [
    `The fixed column stands like a flagpole, so K = 2 when it is alone: P<sub>cr</sub> = π²EI/(2h)² = π²(200)(${v.I})/(2 × ${v.h})² = ${say(r.Pc)} kN. The pinned columns add load but no stiffness. This is a little on the safe side, because a load on the pinned columns bends the fixed one less.`,
    `${g(r.Pc)}/(${v.P} + ${v.Q}) = ${say(r.F)}.`,
    `The same safety for ${v.P} kN alone means that π²EI/(Kh)² = ${v.P}(${g(r.F)}) kN. So K = 2√[(${v.P} + ${v.Q})/${v.P}] = ${say(r.K)}. A designer who uses K = 2 for this column forgets that it props the others.`,
  ],

  refs: ['Steel design: frames with leaning columns'],

  // Hand-solved: 1974; 2.193; 3.
  reference_instance: { vars: { h: 5, I: 100, P: 400, Q: 500 }, answers: ['1970', '2.19', '3.00'] },

  status: 'verified',
  bank_version: null,
};
