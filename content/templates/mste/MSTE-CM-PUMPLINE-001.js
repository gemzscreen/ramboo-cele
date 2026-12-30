// MSTE-CM-PUMPLINE-001 — concrete pumped to a high floor: pressure at the pump.
// Single item. Original scenario and wording (ROADMAP §3).
import { pumpLine } from '../../../js/models/pumpLine.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-PUMPLINE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Concrete pumped to a high floor: pressure at the pump',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    L: { min: 30, max: 120, step: 5, unit: 'm' },
    H: { min: 20, max: 90, step: 5, unit: 'm' },
    f: { min: 6, max: 14, step: 1, unit: 'kPa/m' },
  },
  constraints: [
    { rule: 'the two parts of the line differ', test: (v) => Math.abs(v.L - v.H) >= 10 },
  ],

  stem: 'Concrete is pumped through a steel line that runs {L} m level from the pump to the building and then {H} m straight up. Friction takes {f} kPa for each meter of line. Fresh concrete weighs 24 kN/m³. Neglect the bends and the pressure at the outlet.',

  figure: null,
  model: pumpLine,
  live: null,

  items: [
    {
      ask: 'Which pressure must the pump give while the concrete flows?',
      pick: 'P', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'weightOnly', value: (v, r) => r.a / 1000 },
        { name: 'frictionOnly', value: (v, r) => r.b / 1000 },
        { name: 'frictionLevelOnly', value: (v, r) => (24 * v.H + v.f * v.L) / 1000 },
        { name: 'water', value: (v, r) => (9.81 * v.H + r.b) / 1000 },
        { name: 'weightWholeLine', value: (v, r) => ((24 + v.f) * (v.L + v.H)) / 1000 },
        { name: 'hardenedMass', value: (v, r) => (2.4 * v.H + r.b) / 1000 },
        { name: 'weightLevel', value: (v, r) => (24 * v.L + r.b) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
  ],

  solution: (v, r) => [
    `Weight of the upright column: 24(${v.H}) = ${g(r.a)} kPa.`,
    `Friction acts along the whole line: ${v.f}(${v.L} + ${v.H}) = ${g(r.b)} kPa.`,
    `Together ${g(r.a + r.b)} kPa = ${say(r.P)} MPa. When the pump stops, only the part from the weight stays, and a valve must keep the concrete from running back.`,
  ],

  refs: ['Construction methods: pumping of concrete'],

  // Hand-solved: 60 m, 45 m, 10 kPa/m: 1080 + 1050 = 2.13.
  reference_instance: { vars: { L: 60, H: 45, f: 10 }, answers: ['2.13'] },

  status: 'verified',
  bank_version: null,
};
