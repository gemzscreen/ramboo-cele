// MSTE-PHYS-HOTWINDING-001 — motor winding measured cold and hot: temperature from the resistance.
// Single item. Original scenario and wording (ROADMAP §3).
import { windingHeat } from '../../../js/models/windingHeat.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-PHYS-HOTWINDING-001',
  subject: 'MSTE',
  topic: 'Physics for Engineers',
  topic_id: 'mste.physics-for-engineers',
  subtopic_id: 'mste.physics-for-engineers.electricity',
  archetype: 'Motor winding measured cold and hot: temperature from the resistance',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    A: { min: 0.8, max: 3, step: 0.05, unit: 'Ω' },
    B: { min: 0.9, max: 4.5, step: 0.05, unit: 'Ω' },
    T: { min: 24, max: 34, step: 1, unit: '°C' },
  },
  constraints: [
    { rule: 'a motor that is hot, but not burnt', test: (v) => { let r; try { r = windingHeat(v); } catch { return false; } return r.H >= 65 && r.H <= 150; } },
  ],

  stem: 'The copper winding of a pump motor has a resistance of {A} Ω in the morning, when the whole motor is at the air temperature of {T} °C. Right after a day of work the resistance is {B} Ω. The resistance of copper grows on a straight line with the temperature, and this line would reach zero at −234.5 °C.',

  figure: null,
  model: windingHeat,
  live: null,

  items: [
    {
      ask: 'How hot is the winding after the work?',
      pick: 'H', unit: '°C', sig: 3,
      distractors: [
        { name: 'riseOnly', value: (v, r) => r.R },
        { name: 'riseFromZero', value: (v, r) => 234.5 * (v.B / v.A - 1) },
        { name: 'riseFromZeroAdded', value: (v, r) => v.T + 234.5 * (v.B / v.A - 1) },
        { name: 'ratio', value: (v, r) => (v.T * v.B) / v.A },
        { name: 'absoluteScale', value: (v, r) => (v.B / v.A) * (273 + v.T) - 273 },
        { name: 'airAddedTwice', value: (v, r) => r.H + v.T },
        { name: 'turned', value: (v, r) => (234.5 + v.T) * (1 - v.A / v.B) + v.T },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
  ],

  solution: (v, r) => [
    `The resistance is in proportion to the temperature above −234.5 °C: ${v.A}/(234.5 + ${v.T}) = ${v.B}/(234.5 + T).`,
    `234.5 + T = (${v.B}/${v.A})(${g(234.5 + v.T)}) = ${g(234.5 + r.H)}.`,
    `T = ${say(r.H)} °C, which is ${g(r.R)} °C above the air. This is the mean of the winding. Its hottest place is some degrees warmer, and too much heat shortens the life of the insulation.`,
  ],

  refs: ['Physics: electricity, resistance and temperature'],

  // Hand-solved: 1.6 and 2 ohm, 30 degrees: 1.25(264.5) - 234.5 = 96.125.
  reference_instance: { vars: { A: 1.6, B: 2, T: 30 }, answers: ['96.1'] },

  status: 'verified',
  bank_version: null,
};
