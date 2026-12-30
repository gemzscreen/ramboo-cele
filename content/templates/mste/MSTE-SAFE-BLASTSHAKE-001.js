// MSTE-SAFE-BLASTSHAKE-001 — rock blasting near a house: largest charge for each delay.
// Single item. Original scenario and wording (ROADMAP §3).
import { blastShake } from '../../../js/models/blastShake.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-SAFE-BLASTSHAKE-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Rock blasting near a house: largest charge for each delay',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    v: { min: 5, max: 25, step: 1, unit: 'mm/s' },
    R: { min: 60, max: 300, step: 10, unit: 'm' },
    K: { min: 600, max: 1200, step: 50, unit: '' },
    b: { min: 1.5, max: 1.7, step: 0.1, unit: '' },
  },
  constraints: [
    { rule: 'a usual charge', test: (v) => { let r; try { r = blastShake(v); } catch { return false; } return r.W >= 4 && r.W <= 150; } },
  ],

  stem: 'Rock is blasted for a road cut {R} m from the nearest house. Test blasts gave the ground vibration v = {K}(R/√W)<sup>−{b}</sup> in mm/s, with the distance R in m and the charge W in kg that explodes in one delay. At the house v must not exceed {v} mm/s.',

  figure: null,
  model: blastShake,
  live: null,

  items: [
    {
      ask: 'What is the largest charge in one delay?',
      pick: 'W', unit: 'kg', sig: 3,
      distractors: [
        { name: 'noSquare', value: (v, r) => v.R / r.s },
        { name: 'exponentAsRoot', value: (v, r) => (v.R / (v.K / v.v) ** (v.b / 2)) ** 2 },
        { name: 'squareRootLaw', value: (v, r) => (v.R * v.R * v.v) / v.K },
        { name: 'half', value: (v, r) => r.W / 2 },
        { name: 'double', value: (v, r) => 2 * r.W },
        { name: 'cubeLaw', value: (v, r) => (v.R / r.s) ** 2.5 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.W) >= 0.05 * r.W,
    },
  ],

  solution: (v, r) => [
    `Scaled distance R/√W for the limit: (${v.K}/${v.v})<sup>1/${v.b}</sup> = ${g(r.s)}.`,
    `√W = ${v.R}/${g(r.s)} = ${g(v.R / r.s)}.`,
    `W = ${say(r.W)} kg. More explosive may be used in the whole blast if it goes off in several delays some milliseconds apart. Half the distance allows only a quarter of the charge.`,
  ],

  refs: ['Construction safety: blasting, ground vibration'],

  // Hand-solved: 10 mm/s, 140 m, 1000, 1.6: 100^0.625 = 17.783; 61.981.
  reference_instance: { vars: { v: 10, R: 140, K: 1000, b: 1.6 }, answers: ['62.0'] },

  status: 'verified',
  bank_version: null,
};
