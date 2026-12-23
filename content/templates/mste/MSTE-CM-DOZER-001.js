// MSTE-CM-DOZER-001 — bulldozer output from its cycle time.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { dozerOutput } from '../../../js/models/dozerOutput.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-DOZER-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.equipment-productivity',
  archetype: 'Bulldozer output from its cycle time',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    q: { min: 2.5, max: 8, step: 0.5, unit: 'm³' },
    D: { min: 25, max: 80, step: 5, unit: 'm' },
    vf: { min: 2.5, max: 4.5, step: 0.5, unit: 'km/h' },
    vb: { min: 5, max: 8, step: 0.5, unit: 'km/h' },
    c: { min: 0.05, max: 0.25, step: 0.05, unit: 'min' },
    m: { min: 45, max: 50, step: 5, unit: 'min' },
  },
  constraints: [
  ],

  stem: 'A bulldozer pushes {q} m³ of loose soil at a time over {D} m at {vf} km/h, then backs up empty over the same distance at {vb} km/h. Changing gears takes {c} min in each cycle. The machine works {m} minutes in every hour.',

  figure: null,
  model: dozerOutput,
  live: null,

  items: [
    {
      ask: 'How much loose soil does it move in an hour?',
      pick: 'out', unit: 'm³/h', sig: 3,
      distractors: [
        { name: 'usedFullHour', value: (v, r) => (r.out * 60) / v.m },
        { name: 'leftOutReturn', value: (v, r) => (v.q * v.m) / (r.tf + v.c) },
        { name: 'leftOutFixedTime', value: (v, r) => (v.q * v.m) / (r.tf + r.tb) },
        { name: 'usedPushSpeedForBoth', value: (v, r) => (v.q * v.m) / ((0.12 * v.D) / v.vf + v.c) },
        { name: 'usedReturnSpeedForBoth', value: (v, r) => (v.q * v.m) / ((0.12 * v.D) / v.vb + v.c) },
        { name: 'tookHalf', value: (v, r) => r.out / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `Push: ${v.D}/(${v.vf} × 1000/60) = ${g(r.tf)} min. Return: ${v.D}/(${v.vb} × 1000/60) = ${g(r.tb)} min.`,
    `Cycle: ${g(r.tf)} + ${g(r.tb)} + ${v.c} = ${g(r.cycle)} min.`,
    `Output: ${v.q}(${v.m})/${g(r.cycle)} = ${say(r.out)} m³/h of loose soil.`,
  ],

  refs: ['Construction equipment: production of bulldozers'],

  // Hand-solved: 1 + 0.5 + 0.1 = 1.6 min; 4(50)/1.6 = 125.
  reference_instance: { vars: { q: 4, D: 50, vf: 3, vb: 6, c: 0.1, m: 50 }, answers: ['125'] },

  status: 'verified',
  bank_version: null,
};
